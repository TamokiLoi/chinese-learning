import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi,
  pinyin,
  meaning,
  kind: "usage",
  sourceKind: "app-authored",
});

// Each entry brings the lesson word to two usage examples in total.
export const standardHskCourseLevel5Lessons32to33Examples: Record<string, VocabularyExample[]> = {
  "消失|xiāo shī": [usage("大雾散去后，远处的山峰又出现了，仿佛刚才消失了一样。", "Dàwù sànqù hòu, yuǎnchù de shānfēng yòu chūxiàn le, fǎngfú gāngcái xiāoshī le yíyàng.", "Sau khi sương mù tan, những đỉnh núi phía xa lại hiện ra, như thể vừa biến mất lúc nãy.")],
  "洪水|hóng shuǐ": [
    usage("连续下了几天大雨，河水暴涨，洪水淹没了附近的村庄。", "Liánxù xià le jǐ tiān dàyǔ, héshuǐ bàozhǎng, hóngshuǐ yānmò le fùjìn de cūnzhuāng.", "Mưa lớn liên tục mấy ngày khiến nước sông dâng cao, lũ nhấn chìm ngôi làng gần đó."),
    usage("救援人员及时赶到，帮助居民安全地离开洪水区。", "Jiùyuán rényuán jíshí gǎndào, bāngzhù jūmín ānquán de líkāi hóngshuǐ qū.", "Nhân viên cứu hộ kịp thời đến nơi, giúp cư dân rời khỏi vùng lũ an toàn.")
  ],
  "地震|dì zhèn": [usage("地震发生后，大家按照平时学过的方法有序地撤离了大楼。", "Dìzhèn fāshēng hòu, dàjiā ànzhào píngshí xué guò de fāngfǎ yǒuxù de chèlí le dàlóu.", "Sau khi động đất xảy ra, mọi người tuần tự sơ tán khỏi tòa nhà theo cách đã học.")],
  "破坏|pò huài": [usage("乱扔垃圾会破坏海边的环境，也会伤害海洋动物。", "Luàn rēng lājī huì pòhuài hǎibiān de huánjìng, yě huì shānghài hǎiyáng dòngwù.", "Vứt rác bừa bãi sẽ phá hoại môi trường ven biển và làm hại động vật biển.")],
  "砍|kǎn": [usage("为了保护森林，这片山坡上的树不能随便砍。", "Wèile bǎohù sēnlín, zhè piàn shānpō shàng de shù bù néng suíbiàn kǎn.", "Để bảo vệ rừng, không được tùy tiện chặt cây trên sườn đồi này.")],
  "生存|shēngcún": [
    usage("在沙漠里生存，水和遮阳的地方都很重要。", "Zài shāmò lǐ shēngcún, shuǐ hé zhēyáng de dìfang dōu hěn zhòngyào.", "Để sinh tồn trong sa mạc, nước và chỗ che nắng đều rất quan trọng."),
    usage("许多动物依靠彼此合作来生存。", "Xǔduō dòngwù yīkào bǐcǐ hézuò lái shēngcún.", "Nhiều loài động vật dựa vào sự hợp tác với nhau để sinh tồn.")
  ],
  "沙漠|shā mò": [usage("骆驼能适应沙漠里的高温和缺水环境。", "Luòtuo néng shìyìng shāmò lǐ de gāowēn hé quēshuǐ huánjìng.", "Lạc đà có thể thích nghi với môi trường nóng và thiếu nước trong sa mạc.")],
  "公布|gōng bù": [usage("学校将在下周公布比赛的最后结果。", "Xuéxiào jiāng zài xià zhōu gōngbù bǐsài de zuìhòu jiéguǒ.", "Nhà trường sẽ công bố kết quả cuối cùng của cuộc thi vào tuần sau.")],
  "数据|shù jù": [usage("研究人员收集了三年的数据，才得出了这个结论。", "Yánjiū rényuán shōují le sān nián de shùjù, cái déchū le zhège jiélùn.", "Các nhà nghiên cứu thu thập dữ liệu trong ba năm rồi mới đưa ra kết luận này.")],
  "真实|zhēn shí": [usage("记者先核实消息是否真实，再把它写进报道里。", "Jìzhě xiān héshí xiāoxi shìfǒu zhēnshí, zài bǎ tā xiě jìn bàodào lǐ.", "Phóng viên xác minh tin tức có thật hay không rồi mới viết vào bản tin.")],
  "夸张|kuā zhāng": [usage("他说得有些夸张，不过这次旅行确实很特别。", "Tā shuō de yǒuxiē kuāzhāng, búguò zhè cì lǚxíng quèshí hěn tèbié.", "Anh ấy nói hơi phóng đại, nhưng chuyến đi lần này quả thật rất đặc biệt.")],
  "资源|zī yuán": [usage("水是宝贵的资源，我们应该节约使用。", "Shuǐ shì bǎoguì de zīyuán, wǒmen yīnggāi jiéyuē shǐyòng.", "Nước là tài nguyên quý giá, chúng ta nên sử dụng tiết kiệm.")],
  "不安|bú ān": [usage("孩子第一次独自坐飞机，父母心里有些不安。", "Háizi dì yī cì dúzì zuò fēijī, fùmǔ xīnli yǒuxiē bú'ān.", "Đây là lần đầu đứa trẻ tự đi máy bay nên bố mẹ cảm thấy hơi lo lắng.")],
  "工业|gōng yè": [usage("这座城市的工业发展很快，同时也重视环境保护。", "Zhè zuò chéngshì de gōngyè fāzhǎn hěn kuài, tóngshí yě zhòngshì huánjìng bǎohù.", "Công nghiệp của thành phố này phát triển nhanh, đồng thời cũng chú trọng bảo vệ môi trường.")],
  "农业|nóng yè": [usage("科技进步让农业生产变得更加高效。", "Kējì jìnbù ràng nóngyè shēngchǎn biàn de gèngjiā gāoxiào.", "Tiến bộ khoa học công nghệ giúp sản xuất nông nghiệp hiệu quả hơn.")],
  "生产|shēng chǎn": [usage("这家工厂采用新设备生产节能灯。", "Zhè jiā gōngchǎng cǎiyòng xīn shèbèi shēngchǎn jiénéngdēng.", "Nhà máy này dùng thiết bị mới để sản xuất đèn tiết kiệm năng lượng.")],
  "大型|dà xíng": [usage("市政府计划在郊区建设一座大型污水处理厂。", "Shì zhèngfǔ jìhuà zài jiāoqū jiànshè yí zuò dàxíng wūshuǐ chǔlǐchǎng.", "Chính quyền thành phố dự định xây một nhà máy xử lý nước thải quy mô lớn ở ngoại ô.")],
  "工厂|gōng chǎng": [usage("工厂安装了新的过滤设备，以减少废气排放。", "Gōngchǎng ānzhuāng le xīn de guòlǜ shèbèi, yǐ jiǎnshǎo fèiqì páifàng.", "Nhà máy lắp thiết bị lọc mới để giảm khí thải.")],
  "燃烧|rán shāo": [usage("树叶不能在小区里燃烧，否则会污染空气。", "Shùyè bù néng zài xiǎoqū lǐ ránshāo, fǒuzé huì wūrǎn kōngqì.", "Không được đốt lá trong khu dân cư, nếu không sẽ làm ô nhiễm không khí.")],
  "煤炭|méi tàn": [usage("过去这座城市主要依靠煤炭供暖。", "Guòqù zhè zuò chéngshì zhǔyào yīkào méitàn gōngnuǎn.", "Trước đây thành phố này chủ yếu dựa vào than để sưởi ấm.")],
  "密切|mì qiè": [usage("保护野生动物需要政府、学校和居民密切合作。", "Bǎohù yěshēng dòngwù xūyào zhèngfǔ, xuéxiào hé jūmín mìqiè hézuò.", "Bảo vệ động vật hoang dã đòi hỏi chính phủ, trường học và cư dân hợp tác chặt chẽ.")],
  "幸运|xìng yùn": [usage("我们很幸运，出发前雨就停了。", "Wǒmen hěn xìngyùn, chūfā qián yǔ jiù tíng le.", "Chúng tôi thật may mắn, mưa đã tạnh trước khi khởi hành.")],
  "自觉|zì jué": [usage("请大家自觉把垃圾分类后再扔进桶里。", "Qǐng dàjiā zìjué bǎ lājī fēnlèi hòu zài rēng jìn tǒng lǐ.", "Mong mọi người tự giác phân loại rác rồi mới bỏ vào thùng.")],
  "设施|shè shī": [usage("公园里的运动设施每天都有人检查。", "Gōngyuán lǐ de yùndòng shèshī měitiān dōu yǒu rén jiǎnchá.", "Thiết bị thể thao trong công viên được kiểm tra hằng ngày.")],
  "能源|néng yuán": [usage("太阳能是一种清洁能源，可以减少污染。", "Tàiyángnéng shì yì zhǒng qīngjié néngyuán, kěyǐ jiǎnshǎo wūrǎn.", "Năng lượng mặt trời là một loại năng lượng sạch, có thể giảm ô nhiễm.")],
  "逐步|zhú bù": [usage("我们可以逐步减少一次性塑料的使用。", "Wǒmen kěyǐ zhúbù jiǎnshǎo yícìxìng sùliào de shǐyòng.", "Chúng ta có thể từng bước giảm sử dụng nhựa dùng một lần.")],
  "尊敬|zūn jìng": [usage("学生们都很尊敬那位认真负责的老师。", "Xuéshengmen dōu hěn zūnjìng nà wèi rènzhēn fùzé de lǎoshī.", "Học sinh đều kính trọng vị giáo viên tận tâm và có trách nhiệm ấy.")],
  "鼓舞|gǔ wǔ": [usage("志愿者的行动鼓舞了更多居民参加环保活动。", "Zhìyuànzhě de xíngdòng gǔwǔ le gèng duō jūmín cānjiā huánbǎo huódòng.", "Hành động của các tình nguyện viên đã cổ vũ thêm nhiều cư dân tham gia hoạt động bảo vệ môi trường.")],
  "幻想|huàn xiǎng": [usage("小时候，她常幻想自己能和海豚一起游泳。", "Xiǎoshíhou, tā cháng huànxiǎng zìjǐ néng hé hǎitún yìqǐ yóuyǒng.", "Hồi nhỏ, cô thường mơ tưởng mình có thể bơi cùng cá heo.")],
  "贡献|gòng xiàn": [usage("每个人都可以为保护环境贡献一份力量。", "Měi ge rén dōu kěyǐ wèi bǎohù huánjìng gòngxiàn yí fèn lìliàng.", "Mỗi người đều có thể góp một phần sức mình để bảo vệ môi trường.")],
  "命运|mìng yùn": [usage("一次意外改变了这座小镇的命运。", "Yí cì yìwài gǎibiàn le zhè zuò xiǎozhèn de mìngyùn.", "Một sự cố bất ngờ đã thay đổi số phận của thị trấn nhỏ này.")],
  "掌握|zhǎng wò": [usage("掌握垃圾分类的方法以后，做起来就很简单了。", "Zhǎngwò lājī fēnlèi de fāngfǎ yǐhòu, zuò qǐlái jiù hěn jiǎndān le.", "Sau khi nắm được cách phân loại rác, thực hiện sẽ rất đơn giản.")],
  "私人|sīrén": [usage("未经允许，不要查看别人的私人信件。", "Wèijīng yǔnxǔ, bú yào chákàn biérén de sīrén xìnjiàn.", "Đừng xem thư riêng của người khác khi chưa được cho phép.")],
  "车祸|chēhuò": [
    usage("路口发生了车祸，交警很快赶来疏导交通。", "Lùkǒu fāshēng le chēhuò, jiāojǐng hěn kuài gǎnlái shūdǎo jiāotōng.", "Một vụ tai nạn giao thông xảy ra ở ngã tư, cảnh sát giao thông nhanh chóng đến điều tiết."),
    usage("为了避免车祸，开车时一定要集中注意力。", "Wèile bìmiǎn chēhuò, kāichē shí yídìng yào jízhōng zhùyìlì.", "Để tránh tai nạn giao thông, khi lái xe nhất định phải tập trung.")
  ],
  "废|fèi": [
    usage("废纸可以回收利用，不必直接扔掉。", "Fèizhǐ kěyǐ huíshōu lìyòng, bú bì zhíjiē rēngdiào.", "Giấy bỏ đi có thể được tái chế, không cần vứt thẳng đi."),
    usage("这台机器太旧了，已经成了一堆废铁。", "Zhè tái jīqì tài jiù le, yǐjīng chéng le yì duī fèitiě.", "Cỗ máy này quá cũ, đã thành một đống sắt vụn.")
  ],
  "尾气|wěiqì": [
    usage("汽车尾气会影响空气质量，骑自行车出行更环保。", "Qìchē wěiqì huì yǐngxiǎng kōngqì zhìliàng, qí zìxíngchē chūxíng gèng huánbǎo.", "Khí thải xe hơi ảnh hưởng đến chất lượng không khí; đi xe đạp thân thiện môi trường hơn."),
    usage("这辆旧车排出的尾气太多，需要检修。", "Zhè liàng jiù chē páichū de wěiqì tài duō, xūyào jiǎnxiū.", "Chiếc xe cũ này thải ra quá nhiều khí xả, cần được kiểm tra sửa chữa.")
  ],
  "大象|dà xiàng": [usage("大象用长鼻子把树枝卷起来，送进嘴里。", "Dàxiàng yòng cháng bízi bǎ shùzhī juǎn qǐlái, sòng jìn zuǐ lǐ.", "Voi dùng chiếc vòi dài cuốn cành cây rồi đưa vào miệng.")],
  "否定|fǒu dìng": [usage("我们要承认问题，不能否定已经得到的证据。", "Wǒmen yào chéngrèn wèntí, bù néng fǒudìng yǐjīng dédào de zhèngjù.", "Chúng ta phải thừa nhận vấn đề, không thể phủ nhận những bằng chứng đã có.")],
  "卡车|kǎ chē": [usage("一辆卡车停在仓库门口，工人正在卸货。", "Yí liàng kǎchē tíng zài cāngkù ménkǒu, gōngrén zhèngzài xiè huò.", "Một chiếc xe tải đỗ trước cửa kho, công nhân đang dỡ hàng.")],
  "浏览|liú lǎn": [usage("出发前，我先浏览了一下地图上的路线。", "Chūfā qián, wǒ xiān liúlǎn le yíxià dìtú shàng de lùxiàn.", "Trước khi khởi hành, tôi xem lướt tuyến đường trên bản đồ.")],
  "搜索|sōu suǒ": [usage("消防员正在搜索大楼里有没有被困的人。", "Xiāofángyuán zhèngzài sōusuǒ dàlóu lǐ yǒu méiyǒu bèikùn de rén.", "Lính cứu hỏa đang tìm xem có ai bị mắc kẹt trong tòa nhà không.")],
  "雾|wù": [usage("早晨雾很大，司机们都放慢了车速。", "Zǎochén wù hěn dà, sījīmen dōu fàngmàn le chēsù.", "Sáng sớm sương mù dày, các tài xế đều giảm tốc độ.")],
  "缓解|huǎn jiě": [usage("多种公共交通方式可以缓解市中心的拥堵。", "Duō zhǒng gōnggòng jiāotōng fāngshì kěyǐ huǎnjiě shì zhōngxīn de yōngdǔ.", "Nhiều phương tiện giao thông công cộng có thể giảm ùn tắc ở trung tâm thành phố.")],
  "招|zhāo": [
    usage("遇到麻烦时，他总能想出一招解决问题。", "Yùdào máfan shí, tā zǒng néng xiǎng chū yì zhāo jiějué wèntí.", "Khi gặp rắc rối, anh ấy luôn nghĩ ra một cách để giải quyết vấn đề."),
    usage("这招既省时间，又不会影响附近居民。", "Zhè zhāo jì shěng shíjiān, yòu bú huì yǐngxiǎng fùjìn jūmín.", "Cách này vừa tiết kiệm thời gian, vừa không ảnh hưởng đến cư dân gần đó.")
  ],
  "繁荣|fán róng": [usage("便利的交通促进了当地经济的繁荣。", "Biànlì de jiāotōng cùjìn le dāngdì jīngjì de fánróng.", "Giao thông thuận tiện thúc đẩy sự phồn vinh của kinh tế địa phương.")],
  "体现|tǐ xiàn": [usage("这条新规定体现了对行人安全的重视。", "Zhè tiáo xīn guīdìng tǐxiàn le duì xíngrén ānquán de zhòngshì.", "Quy định mới này thể hiện sự coi trọng an toàn của người đi bộ.")],
  "家常|jiā cháng": [
    usage("晚饭很简单，都是些家常菜。", "Wǎnfàn hěn jiǎndān, dōu shì xiē jiācháng cài.", "Bữa tối rất giản dị, toàn là những món ăn thường ngày."),
    usage("一家人围在桌边，聊着家常。", "Yì jiā rén wéi zài zhuō biān, liáozhe jiācháng.", "Cả nhà quây quần bên bàn, trò chuyện chuyện thường ngày.")
  ],
  "面积|miàn jī": [usage("新建的广场面积很大，能容纳上千人。", "Xīnjiàn de guǎngchǎng miànjī hěn dà, néng róngnà shàng qiān rén.", "Quảng trường mới xây có diện tích rất lớn, có thể chứa hơn một nghìn người.")],
  "主观|zhǔ guān": [usage("判断一座城市是否宜居，不能只凭主观感受。", "Pànduàn yí zuò chéngshì shìfǒu yíjū, bù néng zhǐ píng zhǔguān gǎnshòu.", "Đánh giá một thành phố có đáng sống hay không thì không thể chỉ dựa vào cảm nhận chủ quan.")],
  "不妨|bù fáng": [
    usage("如果不确定怎么走，不妨先问一下路边的工作人员。", "Rúguǒ bù quèdìng zěnme zǒu, bùfáng xiān wèn yíxià lùbiān de gōngzuò rényuán.", "Nếu chưa chắc đi thế nào, bạn có thể hỏi nhân viên bên đường trước."),
    usage("周末不妨坐地铁去市中心，既方便又省油。", "Zhōumò bùfáng zuò dìtiě qù shì zhōngxīn, jì fāngbiàn yòu shěng yóu.", "Cuối tuần bạn có thể đi tàu điện ngầm vào trung tâm, vừa tiện vừa tiết kiệm xăng.")
  ],
  "展开|zhǎn kāi": [usage("居民和专家展开了讨论，寻找改善交通的办法。", "Jūmín hé zhuānjiā zhǎnkāi le tǎolùn, xúnzhǎo gǎishàn jiāotōng de bànfǎ.", "Cư dân và chuyên gia đã tiến hành thảo luận để tìm cách cải thiện giao thông.")],
  "虚心|xū xīn": [usage("他虚心听取乘客的意见，决定调整公交路线。", "Tā xūxīn tīngqǔ chéngkè de yìjiàn, juédìng tiáozhěng gōngjiāo lùxiàn.", "Anh ấy khiêm tốn lắng nghe ý kiến hành khách và quyết định điều chỉnh tuyến xe buýt.")],
  "咨询|zī xún": [usage("买票以前，游客可以先向服务台咨询换乘信息。", "Mǎi piào yǐqián, yóukè kěyǐ xiān xiàng fúwùtái zīxún huànchéng xìnxī.", "Trước khi mua vé, du khách có thể hỏi quầy dịch vụ về thông tin chuyển tuyến.")],
  "中旬|zhōng xún": [usage("道路施工预计在六月中旬开始。", "Dàolù shīgōng yùjì zài liù yuè zhōngxún kāishǐ.", "Công trình đường sá dự kiến bắt đầu vào trung tuần tháng Sáu.")],
  "照常|zhào cháng": [usage("虽然下着小雨，公交车还是照常运行。", "Suīrán xiàzhe xiǎoyǔ, gōngjiāochē háishi zhàocháng yùnxíng.", "Dù trời đang mưa nhỏ, xe buýt vẫn hoạt động như thường lệ.")],
  "健身|jiàn shēn": [usage("他每天步行去公园健身，顺便减少开车的次数。", "Tā měitiān bùxíng qù gōngyuán jiànshēn, shùnbiàn jiǎnshǎo kāichē de cìshu.", "Anh ấy đi bộ đến công viên tập thể dục mỗi ngày, tiện thể giảm số lần lái xe.")],
  "保险|bǎo xiǎn": [usage("买汽车保险以前，最好先比较不同公司的服务。", "Mǎi qìchē bǎoxiǎn yǐqián, zuìhǎo xiān bǐjiào bùtóng gōngsī de fúwù.", "Trước khi mua bảo hiểm ô tô, tốt nhất nên so sánh dịch vụ của các công ty khác nhau.")],
  "赔偿|péi cháng": [usage("如果施工造成房屋损坏，相关单位应该依法赔偿。", "Rúguǒ shīgōng zàochéng fángwū sǔnhuài, xiāngguān dānwèi yīnggāi yīfǎ péicháng.", "Nếu thi công làm hư hại nhà cửa, đơn vị liên quan nên bồi thường theo pháp luật.")],
  "政府|zhèng fǔ": [usage("政府正在征求居民意见，准备调整这条公交线路。", "Zhèngfǔ zhèngzài zhēngqiú jūmín yìjiàn, zhǔnbèi tiáozhěng zhè tiáo gōngjiāo xiànlù.", "Chính phủ đang lấy ý kiến cư dân và chuẩn bị điều chỉnh tuyến xe buýt này.")],
  "批准|pī zhǔn": [usage("新的地铁线路已经得到批准，预计明年开工。", "Xīn de dìtiě xiànlù yǐjīng dédào pīzhǔn, yùjì míngnián kāigōng.", "Tuyến tàu điện ngầm mới đã được phê duyệt, dự kiến khởi công năm sau.")],
  "改革|gǎi gé": [usage("城市交通改革需要考虑不同居民的出行习惯。", "Chéngshì jiāotōng gǎigé xūyào kǎolǜ bùtóng jūmín de chūxíng xíguàn.", "Cải cách giao thông đô thị cần cân nhắc thói quen đi lại của các cư dân khác nhau.")],
  "取消|qǔ xiāo": [usage("为了让消防车通过，路边的临时停车位被取消了。", "Wèile ràng xiāofángchē tōngguò, lùbiān de línshí tíngchēwèi bèi qǔxiāo le.", "Để xe cứu hỏa đi qua, các chỗ đỗ xe tạm bên đường đã bị hủy bỏ.")],
  "广场|guǎng chǎng": [usage("傍晚时，很多居民在广场上散步和跳舞。", "Bàngwǎn shí, hěn duō jūmín zài guǎngchǎng shàng sànbù hé tiàowǔ.", "Buổi chiều tối, nhiều cư dân đi dạo và nhảy múa ở quảng trường.")],
  "商务|shāng wù": [usage("这家酒店靠近机场，常接待商务旅客。", "Zhè jiā jiǔdiàn kàojìn jīchǎng, cháng jiēdài shāngwù lǚkè.", "Khách sạn này gần sân bay, thường đón khách đi công tác.")],
  "自愿|zì yuàn": [usage("十几位居民自愿参加了周末的交通调查。", "Shí jǐ wèi jūmín zìyuàn cānjiā le zhōumò de jiāotōng diàochá.", "Hơn mười cư dân tình nguyện tham gia cuộc khảo sát giao thông cuối tuần.")],
  "汽油|qì yóu": [usage("油价上涨以后，更多人开始乘坐公交车，少买汽油。", "Yóujià shàngzhǎng yǐhòu, gèng duō rén kāishǐ chéngzuò gōngjiāochē, shǎo mǎi qìyóu.", "Sau khi giá xăng tăng, nhiều người bắt đầu đi xe buýt và mua ít xăng hơn.")],
  "明确|míng què": [usage("市政府明确表示，今年会优先改善学校附近的道路。", "Shì zhèngfǔ míngquè biǎoshì, jīnnián huì yōuxiān gǎishàn xuéxiào fùjìn de dàolù.", "Chính quyền thành phố nói rõ rằng năm nay sẽ ưu tiên cải thiện đường sá gần trường học.")],
  "期待|qī dài": [usage("居民期待新的地铁站能让上下班更方便。", "Jūmín qīdài xīn de dìtiězhàn néng ràng shàngxiàbān gèng fāngbiàn.", "Cư dân mong ga tàu điện ngầm mới sẽ giúp việc đi làm thuận tiện hơn.")],
  "解放|jiěfàng": [
    usage("地铁开通后，居民从拥挤的道路中解放出来，不必每天开车。", "Dìtiě kāitōng hòu, jūmín cóng yōngjǐ de dàolù zhōng jiěfàng chūlái, bú bì měitiān kāichē.", "Sau khi tàu điện ngầm hoạt động, cư dân được giải phóng khỏi những con đường đông đúc, không cần lái xe mỗi ngày."),
    usage("机器承担了重复的工作，解放了工人的双手。", "Jīqì chéngdān le chóngfù de gōngzuò, jiěfàng le gōngrén de shuāngshǒu.", "Máy móc đảm nhận công việc lặp đi lặp lại, giải phóng đôi tay của công nhân.")
  ],
  "扩大|kuòdà": [usage("政府决定扩大地铁服务范围，让更多郊区居民受益。", "Zhèngfǔ juédìng kuòdà dìtiě fúwù fànwéi, ràng gèng duō jiāoqū jūmín shòuyì.", "Chính phủ quyết định mở rộng phạm vi phục vụ của tàu điện ngầm để nhiều cư dân ngoại ô được hưởng lợi hơn.")],
  "根治|gēnzhì": [
    usage("要根治早高峰的拥堵，光拓宽道路是不够的。", "Yào gēnzhì zǎo gāofēng de yōngdǔ, guāng tuòkuān dàolù shì bú gòu de.", "Muốn trị tận gốc ùn tắc giờ cao điểm buổi sáng thì chỉ mở rộng đường là chưa đủ."),
    usage("医生说，按时休息和治疗才能根治这个问题。", "Yīshēng shuō, ànshí xiūxi hé zhìliáo cái néng gēnzhì zhège wèntí.", "Bác sĩ nói nghỉ ngơi và điều trị đúng giờ mới có thể chữa khỏi vấn đề này tận gốc.")
  ],
  "戒指|jiè zhǐ": [usage("她把戒指收好，免得搬家时不小心弄丢。", "Tā bǎ jièzhi shōu hǎo, miǎnde bānjiā shí bù xiǎoxīn nòng diū.", "Cô cất chiếc nhẫn cẩn thận để tránh vô tình làm mất khi chuyển nhà.")],
  "破产|pò chǎn": [usage("这家公司经营不善，最后不得不宣布破产。", "Zhè jiā gōngsī jīngyíng bù shàn, zuìhòu bùdébù xuānbù pòchǎn.", "Công ty này kinh doanh kém, cuối cùng đành phải tuyên bố phá sản.")],
  "试卷|shì juàn": [usage("考试结束前，老师提醒大家检查试卷上的姓名。", "Kǎoshì jiéshù qián, lǎoshī tíxǐng dàjiā jiǎnchá shìjuàn shàng de xìngmíng.", "Trước khi kết thúc kỳ thi, giáo viên nhắc mọi người kiểm tra tên trên bài thi.")],
  "宿舍|sù shè": [usage("学校离宿舍很近，学生步行几分钟就能到教室。", "Xuéxiào lí sùshè hěn jìn, xuésheng bùxíng jǐ fēnzhōng jiù néng dào jiàoshì.", "Trường học cách ký túc xá rất gần, học sinh đi bộ vài phút là đến lớp.")],
  "学术|xué shù": [usage("这次学术会议讨论了城市交通和环境保护。", "Zhè cì xuéshù huìyì tǎolùn le chéngshì jiāotōng hé huánjìng bǎohù.", "Hội nghị học thuật lần này thảo luận giao thông đô thị và bảo vệ môi trường.")],
  "预报|yù bào": [usage("天气预报说今晚有大雨，大家最好早点回家。", "Tiānqì yùbào shuō jīnwǎn yǒu dàyǔ, dàjiā zuìhǎo zǎodiǎn huí jiā.", "Dự báo thời tiết nói tối nay có mưa lớn, mọi người tốt nhất nên về nhà sớm.")],
};

