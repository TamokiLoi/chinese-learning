import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons16to17Examples: Record<number, Record<string, VocabularyExample[]>> = {
  16: {
    "野生|yě shēng": [
      usage("保护区里生活着许多野生动物，游客只能远远观察。", "Bǎohùqū lǐ shēnghuó zhe xǔduō yěshēng dòngwù, yóukè zhǐ néng yuǎnyuǎn guānchá.", "Trong khu bảo tồn có nhiều động vật hoang dã sinh sống, du khách chỉ được quan sát từ xa."),
      usage("这只猫原来是野生的，救助人员照顾了它几个月。", "Zhè zhī māo yuánlái shì yěshēng de, jiùzhù rényuán zhàogù le tā jǐ ge yuè.", "Con mèo này vốn sống hoang dã, nhân viên cứu hộ đã chăm sóc nó vài tháng."),
    ],
    "压抑|yāyì": [
      usage("房间没有窗户，待久了让人觉得很压抑。", "Fángjiān méiyǒu chuānghu, dāi jiǔ le ràng rén juéde hěn yāyì.", "Căn phòng không có cửa sổ, ở lâu khiến người ta thấy ngột ngạt."),
      usage("她把压抑已久的想法说出来，心里轻松了许多。", "Tā bǎ yāyì yǐ jiǔ de xiǎngfǎ shuō chūlai, xīnli qīngsōng le xǔduō.", "Cô ấy nói ra những suy nghĩ bị dồn nén lâu nay, lòng nhẹ nhõm hơn nhiều."),
    ],
    "完毕|wánbì": [
      usage("设备检查完毕以后，工作人员才打开大门。", "Shèbèi jiǎnchá wánbì yǐhòu, gōngzuò rényuán cái dǎkāi dàmén.", "Sau khi kiểm tra thiết bị xong, nhân viên mới mở cửa lớn."),
      usage("会议已经完毕，大家可以去食堂吃午饭了。", "Huìyì yǐjīng wánbì, dàjiā kěyǐ qù shítáng chī wǔfàn le.", "Cuộc họp đã kết thúc, mọi người có thể đến nhà ăn dùng bữa trưa."),
    ],
    "瞪|dèng": [
      usage("小狗偷吃了桌上的肉，主人瞪了它一眼。", "Xiǎogǒu tōu chī le zhuō shàng de ròu, zhǔrén dèng le tā yì yǎn.", "Chú chó lén ăn thịt trên bàn, chủ nhân trừng mắt nhìn nó."),
      usage("他听见有人质疑自己，立刻瞪大眼睛看着对方。", "Tā tīngjiàn yǒu rén zhìyí zìjǐ, lìkè dèng dà yǎnjing kàn zhe duìfāng.", "Nghe có người chất vấn mình, anh ấy lập tức trợn mắt nhìn đối phương."),
    ],
    "注视|zhùshì": [
      usage("孩子注视着鱼缸里的金鱼，连妈妈叫他都没听见。", "Háizi zhùshì zhe yúgāng lǐ de jīnyú, lián māma jiào tā dōu méi tīngjiàn.", "Đứa trẻ chăm chú nhìn cá vàng trong bể, đến nỗi không nghe mẹ gọi."),
      usage("全场观众注视着舞台，等待演员出场。", "Quánchǎng guānzhòng zhùshì zhe wǔtái, děngdài yǎnyuán chūchǎng.", "Khán giả trong khán phòng chăm chú nhìn sân khấu, chờ diễn viên xuất hiện."),
    ],
    "斑|bān": [
      usage("这只奶牛身上有黑白相间的斑。", "Zhè zhī nǎiniú shēnshang yǒu hēibái xiāngjiàn de bān.", "Trên mình con bò sữa này có những đốm đen trắng xen kẽ."),
      usage("墙面受潮后出现了一小块斑，房东答应重新粉刷。", "Qiángmiàn shòucháo hòu chūxiàn le yì xiǎo kuài bān, fángdōng dāying chóngxīn fěnshuā.", "Tường bị ẩm rồi xuất hiện một vết loang nhỏ, chủ nhà đồng ý sơn lại."),
    ],
    "濒临|bīn lín": [
      usage("连续几个月没有下雨，水库已经濒临干涸。", "Liánxù jǐ ge yuè méiyǒu xiàyǔ, shuǐkù yǐjīng bīnlín gānhé.", "Mấy tháng liền không mưa khiến hồ chứa gần như cạn khô."),
      usage("公司濒临破产时，老员工主动提出一起寻找新客户。", "Gōngsī bīnlín pòchǎn shí, lǎo yuángōng zhǔdòng tíchū yìqǐ xúnzhǎo xīn kèhù.", "Khi công ty đứng bên bờ phá sản, nhân viên lâu năm chủ động đề nghị cùng tìm khách hàng mới."),
    ],
    "致力|zhì lì": [
      usage("这家研究所致力于保护濒危鸟类的栖息地。", "Zhè jiā yánjiūsuǒ zhìlì yú bǎohù bīnwēi niǎolèi de qīxīdì.", "Viện nghiên cứu này dốc sức bảo vệ môi trường sống của các loài chim nguy cấp."),
      usage("她多年来致力于改善偏远地区的教育条件。", "Tā duō nián lái zhìlì yú gǎishàn piānyuǎn dìqū de jiàoyù tiáojiàn.", "Suốt nhiều năm, cô ấy nỗ lực cải thiện điều kiện giáo dục ở vùng xa."),
    ],
    "领袖|lǐngxiù": [
      usage("这位领袖鼓励年轻人参与社区事务。", "Zhè wèi lǐngxiù gǔlì niánqīngrén cānyù shèqū shìwù.", "Vị lãnh đạo này khuyến khích người trẻ tham gia công việc cộng đồng."),
      usage("危机发生时，真正的领袖会先承担责任。", "Wēijī fāshēng shí, zhēnzhèng de lǐngxiù huì xiān chéngdān zérèn.", "Khi khủng hoảng xảy ra, một nhà lãnh đạo thực thụ sẽ nhận trách nhiệm trước."),
    ],
    "辨认|biàn rèn": [
      usage("天黑以后很难辨认路边的门牌号码。", "Tiān hēi yǐhòu hěn nán biànrèn lùbiān de ménpái hàomǎ.", "Sau khi trời tối, rất khó nhận ra số nhà ven đường."),
      usage("她听了几段录音，终于辨认出失主的声音。", "Tā tīng le jǐ duàn lùyīn, zhōngyú biànrèn chū shīzhǔ de shēngyīn.", "Cô ấy nghe vài đoạn ghi âm rồi cuối cùng nhận ra giọng của người mất đồ."),
    ],
    "现状|xiànzhuàng": [
      usage("报告先说明当地交通的现状，再提出改进办法。", "Bàogào xiān shuōmíng dāngdì jiāotōng de xiànzhuàng, zài tíchū gǎijìn bànfǎ.", "Báo cáo trước trình bày tình hình giao thông địa phương, rồi đề xuất cách cải thiện."),
      usage("了解家庭的经济现状以后，学校为孩子申请了补助。", "Liǎojiě jiātíng de jīngjì xiànzhuàng yǐhòu, xuéxiào wèi háizi shēnqǐng le bǔzhù.", "Sau khi hiểu hoàn cảnh kinh tế hiện tại của gia đình, trường xin trợ cấp cho em nhỏ."),
    ],
    "识别|shíbié": [
      usage("新软件可以识别照片里的文字，省去了手动输入的时间。", "Xīn ruǎnjiàn kěyǐ shíbié zhàopiàn lǐ de wénzì, shěngqù le shǒudòng shūrù de shíjiān.", "Phần mềm mới có thể nhận dạng chữ trong ảnh, tiết kiệm thời gian nhập thủ công."),
      usage("学会识别有毒蘑菇，进山采摘时才更安全。", "Xuéhuì shíbié yǒudú mógu, jìnshān cǎizhāi shí cái gèng ānquán.", "Học cách nhận biết nấm độc sẽ giúp an toàn hơn khi vào núi hái nấm."),
    ],
    "来历|lái lì": [
      usage("这只旧钟的来历很特别，是祖父年轻时买下的。", "Zhè zhī jiù zhōng de láilì hěn tèbié, shì zǔfù niánqīng shí mǎixià de.", "Nguồn gốc chiếc đồng hồ cũ này rất đặc biệt: ông mua nó khi còn trẻ."),
      usage("警方正在调查这批文物的来历，暂时不能对外展出。", "Jǐngfāng zhèngzài diàochá zhè pī wénwù de láilì, zànshí bù néng duìwài zhǎnchū.", "Cảnh sát đang điều tra xuất xứ số cổ vật này nên tạm thời chưa thể trưng bày."),
    ],
    "苦涩|kǔ sè": [
      usage("药的味道有些苦涩，护士提醒我喝完再吃一块糖。", "Yào de wèidào yǒuxiē kǔsè, hùshi tíxǐng wǒ hē wán zài chī yí kuài táng.", "Thuốc có vị hơi đắng chát, y tá nhắc tôi uống xong rồi ăn một viên kẹo."),
      usage("回想那段失败的经历，他的笑容里带着一点苦涩。", "Huíxiǎng nà duàn shībài de jīnglì, tā de xiàoróng lǐ dàizhe yìdiǎn kǔsè.", "Nhớ lại quãng thời gian thất bại ấy, nụ cười anh phảng phất chút cay đắng."),
    ],
    "指望|zhǐwàng": [
      usage("别指望一天就学会这门手艺，每一步都需要耐心。", "Bié zhǐwàng yì tiān jiù xuéhuì zhè mén shǒuyì, měi yí bù dōu xūyào nàixīn.", "Đừng mong học được nghề này chỉ trong một ngày; mỗi bước đều cần kiên nhẫn."),
      usage("父母不指望孩子拿第一，只希望他尽力而为。", "Fùmǔ bù zhǐwàng háizi ná dì-yī, zhǐ xīwàng tā jìnlì ér wéi.", "Cha mẹ không trông mong con đứng nhất, chỉ mong con cố gắng hết sức."),
    ],
    "严峻|yánjùn": [
      usage("连续发生的火灾让当地面临严峻的考验。", "Liánxù fāshēng de huǒzāi ràng dāngdì miànlín yánjùn de kǎoyàn.", "Các vụ cháy liên tiếp khiến địa phương đối mặt với thử thách nghiêm trọng."),
      usage("就业形势虽然严峻，她还是每天认真准备面试。", "Jiùyè xíngshì suīrán yánjùn, tā háishi měitiān rènzhēn zhǔnbèi miànshì.", "Dù tình hình việc làm khắc nghiệt, cô ấy vẫn chăm chỉ chuẩn bị phỏng vấn mỗi ngày."),
    ],
    "空白|kòng bái": [
      usage("请在表格的空白处写上紧急联系人的电话。", "Qǐng zài biǎogé de kòngbái chù xiě shàng jǐnjí liánxìrén de diànhuà.", "Hãy ghi số điện thoại liên hệ khẩn cấp vào chỗ trống trên biểu mẫu."),
      usage("这段空白的记忆让他很困惑，医生建议继续检查。", "Zhè duàn kòngbái de jìyì ràng tā hěn kùnhuò, yīshēng jiànyì jìxù jiǎnchá.", "Khoảng ký ức trống này khiến anh ấy bối rối, bác sĩ đề nghị tiếp tục kiểm tra."),
    ],
    "拜年|bài nián": [
      usage("除夕吃过晚饭后，我们一家人去邻居家拜年。", "Chúxī chī guo wǎnfàn hòu, wǒmen yì jiā rén qù línjū jiā bàinián.", "Sau bữa tối đêm giao thừa, cả nhà tôi sang chúc Tết hàng xóm."),
      usage("孩子们穿上新衣服，跟着爷爷奶奶挨家挨户拜年。", "Háizimen chuān shàng xīn yīfu, gēnzhe yéye nǎinai āijiā āihù bàinián.", "Bọn trẻ mặc quần áo mới, theo ông bà đi chúc Tết từng nhà."),
    ],
    "本身|běn shēn": [
      usage("这个办法本身没有问题，关键是大家要按步骤执行。", "Zhège bànfǎ běnshēn méiyǒu wèntí, guānjiàn shì dàjiā yào àn bùzhòu zhíxíng.", "Bản thân cách làm này không có vấn đề; điều quan trọng là mọi người thực hiện đúng bước."),
      usage("山路本身不算远，可是雨后变得很难走。", "Shānlù běnshēn bú suàn yuǎn, kěshì yǔ hòu biàn de hěn nán zǒu.", "Bản thân con đường núi không xa, nhưng sau mưa trở nên rất khó đi."),
    ],
    "波涛汹涌|bō tāo xiōng yǒng": [
      usage("台风靠近海岸时，海面波涛汹涌，船只都回港避风。", "Táifēng kàojìn hǎi'àn shí, hǎimiàn bōtāo xiōngyǒng, chuánzhī dōu huí gǎng bìfēng.", "Khi bão tiến gần bờ, biển nổi sóng cuồn cuộn, tàu thuyền đều về cảng tránh gió."),
      usage("远处波涛汹涌，岸边的观景台暂时关闭了。", "Yuǎnchù bōtāo xiōngyǒng, ànbiān de guānjǐngtái zànshí guānbì le.", "Sóng ngoài xa cuộn lên dữ dội, đài ngắm cảnh ven bờ tạm thời đóng cửa."),
    ],
    "舱|cāng": [
      usage("乘客进入机舱后，请把行李放进头顶的柜子里。", "Chéngkè jìnrù jīcāng hòu, qǐng bǎ xíngli fàng jìn tóudǐng de guìzi lǐ.", "Sau khi vào khoang máy bay, hành khách hãy để hành lý vào ngăn phía trên."),
      usage("船舱进水以后，水手马上启动了备用水泵。", "Chuáncāng jìn shuǐ yǐhòu, shuǐshǒu mǎshàng qǐdòng le bèiyòng shuǐbèng.", "Sau khi khoang tàu bị nước tràn vào, thủy thủ lập tức khởi động máy bơm dự phòng."),
    ],
    "称心如意|chèn xīn rú yì": [
      usage("她终于找到一份称心如意的工作，离家也很近。", "Tā zhōngyú zhǎodào yí fèn chènxīn rúyì de gōngzuò, lí jiā yě hěn jìn.", "Cuối cùng cô ấy cũng tìm được công việc vừa ý, lại gần nhà."),
      usage("挑家具时很难样样称心如意，先选质量好的更实际。", "Tiāo jiājù shí hěn nán yàngyàng chènxīn rúyì, xiān xuǎn zhìliàng hǎo de gèng shíjì.", "Khi chọn đồ nội thất khó lòng vừa ý mọi mặt; ưu tiên chất lượng sẽ thiết thực hơn."),
    ],
    "传授|chuán shòu": [
      usage("老工匠把修复木船的经验传授给了年轻学徒。", "Lǎo gōngjiàng bǎ xiūfù mùchuán de jīngyàn chuánshòu gěi le niánqīng xuétú.", "Người thợ cả truyền kinh nghiệm sửa thuyền gỗ cho học trò trẻ."),
      usage("教练不只传授技术，也教队员如何互相配合。", "Jiàoliàn bù zhǐ chuánshòu jìshù, yě jiāo duìyuán rúhé hùxiāng pèihé.", "Huấn luyện viên không chỉ truyền kỹ thuật mà còn dạy các thành viên phối hợp với nhau."),
    ],
    "当事人|dāng shì rén": [
      usage("记者采访了事故的当事人，核实事情发生的经过。", "Jìzhě cǎifǎng le shìgù de dāngshìrén, héshí shìqing fāshēng de jīngguò.", "Phóng viên phỏng vấn người liên quan đến vụ tai nạn để xác minh diễn biến."),
      usage("双方当事人都到齐以后，调解员才开始说明规则。", "Shuāngfāng dāngshìrén dōu dào qí yǐhòu, tiáojiěyuán cái kāishǐ shuōmíng guīzé.", "Sau khi các bên liên quan có mặt đầy đủ, hòa giải viên mới bắt đầu giải thích quy tắc."),
    ],
    "丢人|diū rén": [
      usage("忘了朋友的生日不算丢人，记得补上一句祝福就好。", "Wàng le péngyou de shēngrì bú suàn diūrén, jìde bǔ shàng yí jù zhùfú jiù hǎo.", "Quên sinh nhật bạn không đến nỗi mất mặt, chỉ cần nhớ gửi lời chúc bù."),
      usage("他在公共场合插队，大家都觉得这种行为很丢人。", "Tā zài gōnggòng chǎnghé chāduì, dàjiā dōu juéde zhè zhǒng xíngwéi hěn diūrén.", "Anh ta chen hàng nơi công cộng, mọi người đều thấy hành động ấy thật đáng xấu hổ."),
    ],
    "恶化|è huà": [
      usage("如果不及时修理，屋顶漏水的情况可能继续恶化。", "Rúguǒ bù jíshí xiūlǐ, wūdǐng lòushuǐ de qíngkuàng kěnéng jìxù èhuà.", "Nếu không sửa kịp thời, tình trạng mái nhà dột có thể tiếp tục xấu đi."),
      usage("两国关系恶化以后，原定的访问也被取消了。", "Liǎng guó guānxì èhuà yǐhòu, yuándìng de fǎngwèn yě bèi qǔxiāo le.", "Sau khi quan hệ hai nước xấu đi, chuyến thăm dự kiến cũng bị hủy."),
    ],
    "放大|fàng dà": [
      usage("把地图放大以后，我们终于看清了山路的入口。", "Bǎ dìtú fàngdà yǐhòu, wǒmen zhōngyú kànqīng le shānlù de rùkǒu.", "Phóng to bản đồ xong, chúng tôi cuối cùng cũng nhìn rõ lối vào đường núi."),
      usage("别把一次小失误放大成严重的问题，先想办法补救。", "Bié bǎ yí cì xiǎo shīwù fàngdà chéng yánzhòng de wèntí, xiān xiǎng bànfǎ bǔjiù.", "Đừng phóng đại một sai sót nhỏ thành vấn đề nghiêm trọng; hãy nghĩ cách khắc phục trước."),
    ],
    "幅度|fú dù": [
      usage("这次降价幅度不大，但老顾客还是觉得很实惠。", "Zhè cì jiàngjià fúdù bú dà, dàn lǎo gùkè háishi juéde hěn shíhuì.", "Mức giảm giá lần này không lớn, nhưng khách quen vẫn thấy khá hời."),
      usage("气温变化幅度太大，出门时最好多带一件外套。", "Qìwēn biànhuà fúdù tài dà, chūmén shí zuìhǎo duō dài yí jiàn wàitào.", "Biên độ thay đổi nhiệt độ quá lớn, ra ngoài tốt nhất nên mang thêm áo khoác."),
    ],
    "告辞|gào cí": [
      usage("天色已经很晚，我们向主人告辞后就坐车回家。", "Tiānsè yǐjīng hěn wǎn, wǒmen xiàng zhǔrén gàocí hòu jiù zuò chē huí jiā.", "Trời đã khuya, chúng tôi chào chủ nhà rồi lên xe về."),
      usage("客人起身告辞时，奶奶还把刚摘的橘子装进袋子里。", "Kèrén qǐshēn gàocí shí, nǎinai hái bǎ gāng zhāi de júzi zhuāng jìn dàizi lǐ.", "Khi khách đứng dậy cáo từ, bà còn cho quýt mới hái vào túi."),
    ],
    "股东|gǔ dōng": [
      usage("股东们听取了年度报告，随后讨论明年的投资计划。", "Gǔdōngmen tīngqǔ le niándù bàogào, suíhòu tǎolùn míngnián de tóuzī jìhuà.", "Các cổ đông nghe báo cáo thường niên rồi thảo luận kế hoạch đầu tư năm tới."),
      usage("小公司的股东不多，重要决定通常要大家一起商量。", "Xiǎo gōngsī de gǔdōng bù duō, zhòngyào juédìng tōngcháng yào dàjiā yìqǐ shāngliang.", "Công ty nhỏ có ít cổ đông, các quyết định quan trọng thường cần mọi người bàn bạc."),
    ],
    "行列|háng liè": [
      usage("经过多年训练，她终于进入了职业运动员的行列。", "Jīngguò duō nián xùnliàn, tā zhōngyú jìnrù le zhíyè yùndòngyuán de hángliè.", "Sau nhiều năm luyện tập, cuối cùng cô ấy gia nhập hàng ngũ vận động viên chuyên nghiệp."),
      usage("这所学校把阅读推广者的行列扩大到了家长和社区志愿者。", "Zhè suǒ xuéxiào bǎ yuèdú tuīguǎngzhě de hángliè kuòdà dào le jiāzhǎng hé shèqū zhìyuànzhě.", "Trường mở rộng hàng ngũ người cổ vũ việc đọc sang phụ huynh và tình nguyện viên cộng đồng."),
    ],
    "欢乐|huān lè": [
      usage("院子里传来孩子们的笑声，屋里也充满了欢乐。", "Yuànzi lǐ chuánlái háizimen de xiàoshēng, wū lǐ yě chōngmǎn le huānlè.", "Tiếng cười trẻ nhỏ vang từ sân vào, trong nhà cũng ngập tràn niềm vui."),
      usage("节日的欢乐气氛一直持续到深夜，街上仍然很热闹。", "Jiérì de huānlè qìfēn yìzhí chíxù dào shēnyè, jiē shàng réngrán hěn rènao.", "Không khí vui tươi ngày lễ kéo dài đến khuya, phố xá vẫn rất náo nhiệt."),
    ],
    "剪彩|jiǎn cǎi": [
      usage("社区新图书馆今天举行开馆仪式，由老教师为它剪彩。", "Shèqū xīn túshūguǎn jīntiān jǔxíng kāiguǎn yíshì, yóu lǎo jiàoshī wèi tā jiǎncǎi.", "Thư viện mới của khu dân cư làm lễ khai trương hôm nay, một giáo viên kỳ cựu cắt băng."),
      usage("商场开业剪彩结束后，顾客排队进入大厅。", "Shāngchǎng kāiyè jiǎncǎi jiéshù hòu, gùkè páiduì jìnrù dàtīng.", "Sau lễ cắt băng khai trương trung tâm thương mại, khách xếp hàng vào sảnh."),
    ],
    "酒精|jiǔ jīng": [
      usage("这瓶消毒液含有酒精，使用后要把盖子拧紧。", "Zhè píng xiāodúyè hányǒu jiǔjīng, shǐyòng hòu yào bǎ gàizi nǐngjǐn.", "Chai dung dịch sát khuẩn này có cồn, dùng xong cần vặn chặt nắp."),
      usage("开车以前不要喝含酒精的饮料，以免影响判断。", "Kāichē yǐqián bú yào hē hán jiǔjīng de yǐnliào, yǐmiǎn yǐngxiǎng pànduàn.", "Đừng uống đồ có cồn trước khi lái xe để tránh ảnh hưởng khả năng phán đoán."),
    ],
    "靠拢|kào lǒng": [
      usage("听到导游的提醒，大家马上向队伍中间靠拢。", "Tīngdào dǎoyóu de tíxǐng, dàjiā mǎshàng xiàng duìwu zhōngjiān kàolǒng.", "Nghe hướng dẫn viên nhắc, mọi người lập tức tụ lại gần giữa đoàn."),
      usage("两家公司的经营理念越来越靠拢，合作也就顺利多了。", "Liǎng jiā gōngsī de jīngyíng lǐniàn yuèláiyuè kàolǒng, hézuò yě jiù shùnlì duō le.", "Triết lý kinh doanh của hai công ty ngày càng gần nhau nên việc hợp tác thuận lợi hơn."),
    ],
    "栏目|lán mù": [
      usage("报纸新开了一个介绍本地历史的栏目，每周刊登一篇文章。", "Bàozhǐ xīn kāi le yí ge jièshào běndì lìshǐ de lánmù, měi zhōu kāndēng yì piān wénzhāng.", "Tờ báo mở chuyên mục mới giới thiệu lịch sử địa phương, mỗi tuần đăng một bài."),
      usage("她负责电视台的天气栏目，常常提前去现场采访。", "Tā fùzé diànshìtái de tiānqì lánmù, chángcháng tíqián qù xiànchǎng cǎifǎng.", "Cô phụ trách chuyên mục thời tiết của đài truyền hình, thường đến hiện trường phỏng vấn trước."),
    ],
    "零星|língxīng": [
      usage("雨停以后，天空还飘着零星的小雨。", "Yǔ tíng yǐhòu, tiānkōng hái piāozhe língxīng de xiǎoyǔ.", "Mưa tạnh rồi mà trên trời vẫn lất phất vài hạt mưa."),
      usage("山路两旁散落着零星的野花，颜色都很鲜艳。", "Shānlù liǎngpáng sànluò zhe língxīng de yěhuā, yánsè dōu hěn xiānyàn.", "Dọc hai bên đường núi lác đác hoa dại với màu sắc rất tươi."),
    ],
    "茫然|mángrán": [
      usage("听完复杂的说明，他还是一脸茫然，不知道该先做什么。", "Tīng wán fùzá de shuōmíng, tā háishi yì liǎn mángrán, bù zhīdào gāi xiān zuò shénme.", "Nghe xong lời giải thích phức tạp, anh vẫn ngơ ngác, không biết nên làm gì trước."),
      usage("站在陌生的车站里，她茫然地看着四周，找不到出口。", "Zhàn zài mòshēng de chēzhàn lǐ, tā mángrán de kànzhe sìzhōu, zhǎo bú dào chūkǒu.", "Đứng trong nhà ga xa lạ, cô bối rối nhìn quanh mà không tìm thấy lối ra."),
    ],
    "目睹|mùdǔ": [
      usage("几位居民目睹了事故发生的经过，愿意向警方作证。", "Jǐ wèi jūmín mùdǔ le shìgù fāshēng de jīngguò, yuànyì xiàng jǐngfāng zuòzhèng.", "Một vài cư dân tận mắt chứng kiến vụ tai nạn và sẵn lòng làm chứng với cảnh sát."),
      usage("她在海边目睹日出，第一次看见太阳从海面升起。", "Tā zài hǎibiān mùdǔ rìchū, dì-yī cì kànjiàn tàiyáng cóng hǎimiàn shēngqǐ.", "Cô tận mắt ngắm bình minh bên biển, lần đầu thấy mặt trời lên từ mặt nước."),
    ],
    "批判|pīpàn": [
      usage("这篇文章批判了只看成绩、不关心学生健康的做法。", "Zhè piān wénzhāng pīpàn le zhǐ kàn chéngjì, bù guānxīn xuésheng jiànkāng de zuòfǎ.", "Bài viết phê phán cách làm chỉ chú trọng điểm số mà không quan tâm sức khỏe học sinh."),
      usage("讨论历史问题时，我们应该依据证据批判错误的观点。", "Tǎolùn lìshǐ wèntí shí, wǒmen yīnggāi yījù zhèngjù pīpàn cuòwù de guāndiǎn.", "Khi thảo luận vấn đề lịch sử, ta nên dựa trên chứng cứ để phê bình quan điểm sai."),
    ],
    "起义|qǐyì": [
      usage("博物馆用地图和信件介绍了那次起义的背景。", "Bówùguǎn yòng dìtú hé xìnjiàn jièshào le nà cì qǐyì de bèijǐng.", "Bảo tàng dùng bản đồ và thư từ giới thiệu bối cảnh cuộc khởi nghĩa ấy."),
      usage("这本历史书详细记录了起义军如何穿过山谷。", "Zhè běn lìshǐshū xiángxì jìlù le qǐyìjūn rúhé chuānguò shāngǔ.", "Cuốn sử này ghi chi tiết cách quân khởi nghĩa vượt qua thung lũng."),
    ],
    "倾斜|qīngxié": [
      usage("地面向排水沟微微倾斜，雨水不会积在门口。", "Dìmiàn xiàng páishuǐgōu wēiwēi qīngxié, yǔshuǐ bú huì jī zài ménkǒu.", "Mặt đất hơi nghiêng về phía rãnh thoát nước nên mưa không đọng trước cửa."),
      usage("这张桌子倾斜得很厉害，放杯子时得小心一些。", "Zhè zhāng zhuōzi qīngxié de hěn lìhai, fàng bēizi shí děi xiǎoxīn yìxiē.", "Chiếc bàn này nghiêng nhiều, đặt cốc xuống phải cẩn thận."),
    ],
    "人士|rénshì": [
      usage("几位环保人士来到学校，和学生讨论减少塑料垃圾的办法。", "Jǐ wèi huánbǎo rénshì láidào xuéxiào, hé xuésheng tǎolùn jiǎnshǎo sùliào lājī de bànfǎ.", "Một số nhà hoạt động môi trường đến trường bàn với học sinh cách giảm rác nhựa."),
      usage("这次座谈会邀请了教育界人士和家长代表参加。", "Zhè cì zuòtánhuì yāoqǐng le jiàoyùjiè rénshì hé jiāzhǎng dàibiǎo cānjiā.", "Buổi tọa đàm lần này mời những người trong ngành giáo dục và đại diện phụ huynh tham dự."),
    ],
    "深奥|shēn'ào": [
      usage("这本书讲得不算深奥，初学者也能看懂主要内容。", "Zhè běn shū jiǎng de bú suàn shēn'ào, chūxuézhě yě néng kàndǒng zhǔyào nèiróng.", "Cuốn sách này không quá sâu xa, người mới học cũng hiểu được nội dung chính."),
      usage("教授用简单的例子解释了一个深奥的哲学问题。", "Jiàoshòu yòng jiǎndān de lìzi jiěshì le yí ge shēn'ào de zhéxué wèntí.", "Giáo sư dùng ví dụ đơn giản giải thích một vấn đề triết học khó hiểu."),
    ],
    "时机|shíjī": [
      usage("现在不是谈条件的时机，先把眼前的困难解决吧。", "Xiànzài bú shì tán tiáojiàn de shíjī, xiān bǎ yǎnqián de kùnnan jiějué ba.", "Bây giờ chưa phải lúc bàn điều kiện; hãy giải quyết khó khăn trước mắt trước."),
      usage("她抓住了转行的好时机，报名参加了晚上的培训。", "Tā zhuāzhù le zhuǎnháng de hǎo shíjī, bàomíng cānjiā le wǎnshang de péixùn.", "Cô nắm bắt thời cơ tốt để đổi nghề và đăng ký khóa đào tạo buổi tối."),
    ],
    "束缚|shùfù": [
      usage("旧观念束缚了年轻人的选择，家长需要多听听他们的想法。", "Jiù guānniàn shùfù le niánqīngrén de xuǎnzé, jiāzhǎng xūyào duō tīngting tāmen de xiǎngfǎ.", "Quan niệm cũ bó buộc lựa chọn của người trẻ; phụ huynh nên lắng nghe họ nhiều hơn."),
      usage("登山时不要让过长的绳子束缚住双腿。", "Dēngshān shí bú yào ràng guò cháng de shéngzi shùfù zhù shuāngtuǐ.", "Khi leo núi đừng để sợi dây quá dài vướng trói hai chân."),
    ],
    "太空|tàikōng": [
      usage("宇航员在太空生活时，要每天记录身体状况。", "Yǔhángyuán zài tàikōng shēnghuó shí, yào měitiān jìlù shēntǐ zhuàngkuàng.", "Khi sống ngoài không gian, phi hành gia phải ghi lại tình trạng cơ thể mỗi ngày."),
      usage("孩子把纸箱当成飞船，说自己要去太空旅行。", "Háizi bǎ zhǐxiāng dàngchéng fēichuán, shuō zìjǐ yào qù tàikōng lǚxíng.", "Đứa trẻ coi thùng giấy là tàu vũ trụ và nói mình sắp đi du hành không gian."),
    ],
    "通货膨胀|tōnghuò péngzhàng": [
      usage("通货膨胀使日常用品变贵，许多家庭开始仔细安排开支。", "Tōnghuò péngzhàng shǐ rìcháng yòngpǐn biàn guì, xǔduō jiātíng kāishǐ zǐxì ānpái kāizhī.", "Lạm phát làm đồ dùng hằng ngày đắt lên, nhiều gia đình bắt đầu tính toán chi tiêu kỹ hơn."),
      usage("经济学家正在研究如何减缓通货膨胀带来的影响。", "Jīngjìxuéjiā zhèngzài yánjiū rúhé jiǎnhuǎn tōnghuò péngzhàng dàilái de yǐngxiǎng.", "Các nhà kinh tế đang nghiên cứu cách giảm nhẹ tác động của lạm phát."),
    ],
    "侮辱|wǔrǔ": [
      usage("即使意见不同，也不应该用难听的话侮辱别人。", "Jíshǐ yìjiàn bù tóng, yě bù yīnggāi yòng nántīng de huà wǔrǔ biérén.", "Dù ý kiến khác nhau, cũng không nên dùng lời khó nghe để xúc phạm người khác."),
      usage("他觉得公开嘲笑同事是在侮辱对方，于是马上制止了玩笑。", "Tā juéde gōngkāi cháoxiào tóngshì shì zài wǔrǔ duìfāng, yúshì mǎshàng zhìzhǐ le wánxiào.", "Anh cho rằng chế giễu đồng nghiệp trước mặt mọi người là xúc phạm họ nên lập tức ngăn trò đùa."),
    ],
    "响亮|xiǎngliàng": [
      usage("操场上传来响亮的口号声，正在训练的队伍立刻整齐起来。", "Cāochǎng shàng chuánlái xiǎngliàng de kǒuhàoshēng, zhèngzài xùnliàn de duìwu lìkè zhěngqí qǐlai.", "Tiếng khẩu hiệu vang dội từ sân thể thao khiến đội đang tập lập tức chỉnh hàng."),
      usage("他用响亮的声音报出自己的名字，评委都听清了。", "Tā yòng xiǎngliàng de shēngyīn bào chū zìjǐ de míngzi, píngwěi dōu tīngqīng le.", "Anh nói tên mình bằng giọng to rõ, ban giám khảo đều nghe thấy."),
    ],
    "行政|xíngzhèng": [
      usage("行政部门更新了办事流程，员工可以在线提交申请。", "Xíngzhèng bùmén gēngxīn le bànshì liúchéng, yuángōng kěyǐ zàixiàn tíjiāo shēnqǐng.", "Bộ phận hành chính cập nhật quy trình, nhân viên có thể nộp đơn trực tuyến."),
      usage("这栋楼的行政办公室负责安排会议室和访客登记。", "Zhè dòng lóu de xíngzhèng bàngōngshì fùzé ānpái huìyìshì hé fǎngkè dēngjì.", "Văn phòng hành chính của tòa nhà phụ trách sắp xếp phòng họp và đăng ký khách."),
    ],
    "压制|yāzhì": [
      usage("这座山挡住了海风，压制了附近农田的盐雾。", "Zhè zuò shān dǎngzhù le hǎifēng, yāzhì le fùjìn nóngtián de yánwù.", "Ngọn núi chắn gió biển, hạn chế sương muối tràn vào ruộng gần đó."),
      usage("遇到分歧时，与其压制不同意见，不如耐心听完理由。", "Yùdào fēnqí shí, yǔqí yāzhì bù tóng yìjiàn, bùrú nàixīn tīng wán lǐyóu.", "Khi bất đồng, thay vì đè nén ý kiến khác biệt, hãy kiên nhẫn nghe hết lý do."),
    ],
    "一律|yīlǜ": [
      usage("这家博物馆周一一律闭馆，游客别白跑一趟。", "Zhè jiā bówùguǎn zhōuyī yílǜ bìguǎn, yóukè bié bái pǎo yí tàng.", "Bảo tàng này đóng cửa vào thứ Hai, du khách đừng đến mất công."),
      usage("申请材料请一律用黑色笔填写，方便工作人员扫描。", "Shēnqǐng cáiliào qǐng yílǜ yòng hēisè bǐ tiánxiě, fāngbiàn gōngzuò rényuán sǎomiáo.", "Hồ sơ đăng ký vui lòng điền bằng bút đen thống nhất để nhân viên dễ quét."),
    ],
    "踊跃|yǒngyuè": [
      usage("社区发出招募通知后，居民踊跃报名做志愿者。", "Shèqū fāchū zhāomù tōngzhī hòu, jūmín yǒngyuè bàomíng zuò zhìyuànzhě.", "Sau khi khu dân cư phát thông báo tuyển, cư dân hăng hái đăng ký làm tình nguyện viên."),
      usage("讨论结束时，同学们踊跃提出问题，老师逐一作了回答。", "Tǎolùn jiéshù shí, tóngxuémen yǒngyuè tíchū wèntí, lǎoshī zhúyī zuò le huídá.", "Cuối buổi thảo luận, các bạn nhiệt tình nêu câu hỏi và giáo viên lần lượt trả lời."),
    ],
    "运行|yùnxíng": [
      usage("新系统运行得很稳定，查找资料比以前快多了。", "Xīn xìtǒng yùnxíng de hěn wěndìng, cházhǎo zīliào bǐ yǐqián kuài duō le.", "Hệ thống mới vận hành ổn định, việc tìm tài liệu nhanh hơn trước nhiều."),
      usage("地铁延长运行时间后，晚班工人回家方便了不少。", "Dìtiě yáncháng yùnxíng shíjiān hòu, wǎnbān gōngrén huí jiā fāngbiàn le bù shǎo.", "Sau khi tàu điện kéo dài giờ hoạt động, công nhân ca tối về nhà thuận tiện hơn."),
    ],
    "战役|zhànyì": [
      usage("纪念馆用老照片讲述了那场战役的经过。", "Jìniànguǎn yòng lǎo zhàopiàn jiǎngshù le nà chǎng zhànyì de jīngguò.", "Nhà tưởng niệm kể lại diễn biến trận chiến ấy bằng những bức ảnh cũ."),
      usage("这场战役结束后，双方开始商谈停火和重建。", "Zhè chǎng zhànyì jiéshù hòu, shuāngfāng kāishǐ shāngtán tínghuǒ hé chóngjiàn.", "Sau khi chiến dịch quân sự kết thúc, hai bên bắt đầu bàn về ngừng bắn và tái thiết."),
    ],
    "正气|zhèngqì": [
      usage("他为受欺负的同学说话，大家都佩服他的正气。", "Tā wèi shòu qīfu de tóngxué shuōhuà, dàjiā dōu pèifú tā de zhèngqì.", "Anh lên tiếng bênh vực bạn bị bắt nạt, mọi người đều khâm phục khí chất chính trực của anh."),
      usage("这部电影表现了普通人在困难面前坚持正气的故事。", "Zhè bù diànyǐng biǎoxiàn le pǔtōng rén zài kùnnan miànqián jiānchí zhèngqì de gùshi.", "Bộ phim khắc họa câu chuyện người bình thường vẫn giữ chính khí trước khó khăn."),
    ],
    "种族|zhǒngzú": [
      usage("学校的课程介绍了不同种族的历史与文化。", "Xuéxiào de kèchéng jièshào le bù tóng zhǒngzú de lìshǐ yǔ wénhuà.", "Chương trình học của trường giới thiệu lịch sử và văn hóa của các sắc tộc khác nhau."),
      usage("任何人都不应该因为种族不同而受到不公平的对待。", "Rènhé rén dōu bù yīnggāi yīnwèi zhǒngzú bù tóng ér shòudào bù gōngpíng de duìdài.", "Không ai nên bị đối xử bất công vì khác chủng tộc."),
    ],
    "追悼|zhuīdào": [
      usage("同事们举行了简短的仪式，追悼这位受人尊敬的医生。", "Tóngshìmen jǔxíng le jiǎnduǎn de yíshì, zhuīdào zhè wèi shòu rén zūnjìng de yīshēng.", "Đồng nghiệp tổ chức lễ tưởng niệm ngắn để tưởng nhớ vị bác sĩ được kính trọng."),
      usage("人们来到纪念碑前献花，追悼在救援中牺牲的消防员。", "Rénmen láidào jìniànbēi qián xiànhuā, zhuīdào zài jiùyuán zhōng xīshēng de xiāofángyuán.", "Mọi người đến đặt hoa trước đài tưởng niệm, tưởng niệm người lính cứu hỏa hy sinh khi cứu hộ."),
    ],
  },
  17: {
    "场面|chǎng miàn": [
      usage("演出结束时，观众起立鼓掌，场面十分感人。", "Yǎnchū jiéshù shí, guānzhòng qǐlì gǔzhǎng, chǎngmiàn shífēn gǎnrén.", "Khi buổi diễn kết thúc, khán giả đứng dậy vỗ tay, cảnh tượng vô cùng xúc động."),
      usage("消防员赶到后控制住火势，混乱的场面很快平静下来。", "Xiāofángyuán gǎndào hòu kòngzhì zhù huǒshì, hùnluàn de chǎngmiàn hěn kuài píngjìng xiàlai.", "Lính cứu hỏa đến khống chế đám cháy, cảnh hỗn loạn nhanh chóng lắng xuống."),
    ],
    "端|duān": [
      usage("桌子一端放着茶壶，另一端摆着几只干净的杯子。", "Zhuōzi yì duān fàngzhe cháhú, lìng yì duān bǎizhe jǐ zhī gānjìng de bēizi.", "Một đầu bàn đặt ấm trà, đầu kia bày vài chiếc cốc sạch."),
      usage("桥的两端各有一盏路灯，晚上走路看得很清楚。", "Qiáo de liǎng duān gè yǒu yì zhǎn lùdēng, wǎnshang zǒulù kàn de hěn qīngchu.", "Hai đầu cầu đều có đèn đường nên buổi tối đi lại nhìn rất rõ."),
    ],
    "盛|chéng": [
      usage("请用大碗盛汤，免得端到桌边时洒出来。", "Qǐng yòng dà wǎn chéng tāng, miǎnde duān dào zhuōbiān shí sǎ chūlai.", "Hãy múc canh vào bát lớn để khỏi đổ khi bưng ra bàn."),
      usage("篮子里盛着刚摘下来的苹果，个个都很新鲜。", "Lánzi lǐ chéngzhe gāng zhāi xiàlai de píngguǒ, gège dōu hěn xīnxiān.", "Trong giỏ đựng đầy táo vừa hái, quả nào cũng tươi."),
    ],
    "东张西望|dōng zhāng xī wàng": [
      usage("小朋友第一次进动物园，兴奋得一路东张西望。", "Xiǎopéngyou dì-yī cì jìn dòngwùyuán, xīngfèn de yílù dōngzhāng xīwàng.", "Lần đầu vào sở thú, cậu bé hào hứng nhìn đông ngó tây suốt đường đi."),
      usage("考试时别东张西望，先把自己会做的题目答完。", "Kǎoshì shí bié dōngzhāng xīwàng, xiān bǎ zìjǐ huì zuò de tímù dá wán.", "Khi thi đừng nhìn ngang ngó dọc; hãy làm hết câu mình biết trước."),
    ],
    "企图|qǐtú": [
      usage("有人企图冒用他的账号，系统及时发出了警告。", "Yǒu rén qǐtú màoyòng tā de zhànghào, xìtǒng jíshí fāchū le jǐnggào.", "Có người định mạo danh tài khoản của anh, hệ thống kịp thời phát cảnh báo."),
      usage("他企图用几句话掩盖错误，反而让大家更加不信任他。", "Tā qǐtú yòng jǐ jù huà yǎngài cuòwù, fǎn'ér ràng dàjiā gèngjiā bù xìnrèn tā.", "Anh ta định dùng vài câu che đậy lỗi lầm, nhưng lại khiến mọi người càng mất lòng tin."),
    ],
    "动手|dòng shǒu": [
      usage("看完说明书以后，我们就动手组装书架。", "Kàn wán shuōmíngshū yǐhòu, wǒmen jiù dòngshǒu zǔzhuāng shūjià.", "Đọc xong hướng dẫn, chúng tôi bắt tay lắp giá sách."),
      usage("两个人只是争了几句，谁也没有动手打人。", "Liǎng ge rén zhǐshì zhēng le jǐ jù, shéi yě méiyǒu dòngshǒu dǎ rén.", "Hai người chỉ cãi nhau vài câu, không ai ra tay đánh người."),
    ],
    "纳闷儿|nàmènr": [
      usage("门口明明挂着营业的牌子，里面却没人，我觉得很纳闷儿。", "Ménkǒu míngmíng guàzhe yíngyè de páizi, lǐmiàn què méi rén, wǒ juéde hěn nàmènr.", "Rõ ràng cửa treo biển đang mở mà bên trong không có ai, tôi thấy rất khó hiểu."),
      usage("他纳闷儿为什么邮件一直没有回复，就打电话确认了一下。", "Tā nàmènr wèishénme yóujiàn yìzhí méiyǒu huífù, jiù dǎ diànhuà quèrèn le yíxià.", "Anh thắc mắc sao email mãi chưa được trả lời nên gọi điện xác nhận."),
    ],
    "跳跃|tiàoyuè": [
      usage("小鹿在草地上轻快地跳跃，惊动了树下的鸟。", "Xiǎolù zài cǎodì shàng qīngkuài de tiàoyuè, jīngdòng le shù xià de niǎo.", "Chú nai con nhảy tung tăng trên bãi cỏ, làm đàn chim dưới cây giật mình."),
      usage("文章的思路跳跃得太快，读者很难跟上作者的意思。", "Wénzhāng de sīlù tiàoyuè de tài kuài, dúzhě hěn nán gēn shàng zuòzhě de yìsi.", "Mạch suy nghĩ trong bài nhảy quá nhanh, độc giả khó theo kịp ý tác giả."),
    ],
    "瞄准|miáo zhǔn": [
      usage("射箭前她先瞄准靶心，等风停了才松开弓弦。", "Shèjiàn qián tā xiān miáozhǔn bǎxīn, děng fēng tíng le cái sōngkāi gōngxián.", "Trước khi bắn cung, cô ngắm vào hồng tâm và đợi gió lặng mới buông dây."),
      usage("新店把目标瞄准附近的上班族，午餐推出了快捷套餐。", "Xīn diàn bǎ mùbiāo miáozhǔn fùjìn de shàngbānzú, wǔcān tuīchū le kuàijié tàocān.", "Cửa hàng mới nhắm đến dân văn phòng quanh đó và ra mắt suất ăn trưa nhanh."),
    ],
    "鸽子|gē zi": [
      usage("广场上的鸽子不怕人，常常走到长椅旁找面包屑。", "Guǎngchǎng shàng de gēzi bú pà rén, chángcháng zǒu dào chángyǐ páng zhǎo miànbāoxiè.", "Bồ câu ở quảng trường không sợ người, thường đến cạnh ghế tìm vụn bánh mì."),
      usage("爷爷在屋顶搭了一个鸽子窝，每天清晨都去添水。", "Yéye zài wūdǐng dā le yí ge gēzi wō, měitiān qīngchén dōu qù tiān shuǐ.", "Ông dựng một chuồng bồ câu trên mái, sáng nào cũng đi thay nước."),
    ],
    "视线|shìxiàn": [
      usage("大树挡住了我的视线，我只好换到路的另一边。", "Dàshù dǎngzhù le wǒ de shìxiàn, wǒ zhǐhǎo huàn dào lù de lìng yì biān.", "Cây lớn che mất tầm nhìn, tôi đành chuyển sang bên kia đường."),
      usage("她的视线一直停留在窗外那座熟悉的山上。", "Tā de shìxiàn yìzhí tíngliú zài chuāngwài nà zuò shúxī de shān shàng.", "Ánh mắt cô vẫn dõi theo ngọn núi quen thuộc ngoài cửa sổ."),
    ],
    "周边|zhōubiān": [
      usage("新地铁站周边开了不少小店，居民买东西方便多了。", "Xīn dìtiězhàn zhōubiān kāi le bù shǎo xiǎodiàn, jūmín mǎi dōngxi fāngbiàn duō le.", "Quanh ga tàu điện mới mở nhiều cửa hàng nhỏ, cư dân mua sắm tiện hơn hẳn."),
      usage("施工人员检查了桥梁周边的地面，确认没有裂缝。", "Shīgōng rényuán jiǎnchá le qiáoliáng zhōubiān de dìmiàn, quèrèn méiyǒu lièfèng.", "Công nhân kiểm tra mặt đất quanh cây cầu và xác nhận không có vết nứt."),
    ],
    "颤抖|chàn dǒu": [
      usage("她的手有些颤抖，信上的字也写得不太整齐。", "Tā de shǒu yǒuxiē chàndǒu, xìn shàng de zì yě xiě de bú tài zhěngqí.", "Tay cô hơi run, chữ viết trong thư cũng không được ngay ngắn lắm."),
      usage("寒风吹进屋里，他冷得肩膀不停颤抖。", "Hánfēng chuī jìn wū lǐ, tā lěng de jiānbǎng bù tíng chàndǒu.", "Gió lạnh lùa vào nhà khiến anh rét đến mức vai run liên tục."),
    ],
    "确切|quèqiè": [
      usage("我还不知道确切的出发时间，订票前会再问一次。", "Wǒ hái bù zhīdào quèqiè de chūfā shíjiān, dìngpiào qián huì zài wèn yí cì.", "Tôi chưa biết chính xác giờ khởi hành, trước khi đặt vé sẽ hỏi lại."),
      usage("请提供确切地址，快递员才能把包裹送到家门口。", "Qǐng tígōng quèqiè dìzhǐ, kuàidìyuán cái néng bǎ bāoguǒ sòng dào jiāménkǒu.", "Vui lòng cung cấp địa chỉ chính xác để nhân viên giao hàng đưa bưu kiện đến tận nhà."),
    ],
    "迟钝|chí dùn": [
      usage("这只老狗听力有些迟钝，主人走近时它才抬起头。", "Zhè zhī lǎo gǒu tīnglì yǒuxiē chídùn, zhǔrén zǒu jìn shí tā cái tái qǐ tóu.", "Chú chó già nghe hơi kém nhạy, chỉ ngẩng đầu khi chủ đến gần."),
      usage("他反应并不迟钝，只是想清楚以后才开口回答。", "Tā fǎnyìng bìng bú chídùn, zhǐshì xiǎng qīngchu yǐhòu cái kāikǒu huídá.", "Anh ấy không hề chậm hiểu, chỉ muốn suy nghĩ kỹ rồi mới trả lời."),
    ],
    "迟缓|chí huǎn": [
      usage("受伤以后，他的动作变得迟缓，走路也需要拐杖。", "Shòushāng yǐhòu, tā de dòngzuò biàn de chíhuǎn, zǒulù yě xūyào guǎizhàng.", "Sau khi bị thương, động tác anh chậm chạp, đi lại cũng cần gậy."),
      usage("由于设备老旧，网络响应明显迟缓。", "Yóuyú shèbèi lǎojiù, wǎngluò xiǎngyìng míngxiǎn chíhuǎn.", "Do thiết bị cũ, mạng phản hồi chậm thấy rõ."),
    ],
    "庞大|pángdà": [
      usage("这家医院每天要处理庞大的病历资料，档案室一直很忙。", "Zhè jiā yīyuàn měitiān yào chǔlǐ pángdà de bìnglì zīliào, dàng'ànshì yìzhí hěn máng.", "Bệnh viện này mỗi ngày xử lý lượng hồ sơ bệnh án khổng lồ, phòng lưu trữ luôn bận rộn."),
      usage("大象虽然体形庞大，走过草地时却很安静。", "Dàxiàng suīrán tǐxíng pángdà, zǒu guò cǎodì shí què hěn ānjìng.", "Dù thân hình to lớn, voi đi qua bãi cỏ lại rất nhẹ nhàng."),
    ],
    "笨拙|bèn zhuō": [
      usage("刚学滑冰时我动作很笨拙，扶着栏杆练了好几天。", "Gāng xué huábīng shí wǒ dòngzuò hěn bènzhuō, fúzhe lángān liàn le hǎo jǐ tiān.", "Mới học trượt băng, động tác tôi rất vụng về nên phải vịn lan can tập nhiều ngày."),
      usage("他笨拙地把礼物包好，虽然不漂亮，朋友还是很喜欢。", "Tā bènzhuō de bǎ lǐwù bāo hǎo, suīrán bú piàoliang, péngyou háishi hěn xǐhuan.", "Anh vụng về gói quà; dù không đẹp, bạn anh vẫn rất thích."),
    ],
    "比方|bǐ fāng": [
      usage("我打个比方，学习像爬山，停下来休息后还得继续往上走。", "Wǒ dǎ ge bǐfang, xuéxí xiàng páshān, tíng xiàlai xiūxi hòu hái děi jìxù wǎng shàng zǒu.", "Tôi lấy ví dụ nhé: việc học như leo núi, nghỉ xong vẫn phải tiếp tục đi lên."),
      usage("老师打了个比方，说明保存数据就像给文件上锁。", "Lǎoshī dǎ le ge bǐfang, shuōmíng bǎocún shùjù jiù xiàng gěi wénjiàn shàng suǒ.", "Giáo viên lấy ví dụ so sánh: lưu dữ liệu giống như khóa tệp lại."),
    ],
    "间隔|jiàn gé": [
      usage("两班火车的间隔只有十分钟，错过这一班也不用等太久。", "Liǎng bān huǒchē de jiàngé zhǐyǒu shí fēnzhōng, cuòguò zhè yì bān yě bú yòng děng tài jiǔ.", "Khoảng cách giữa hai chuyến tàu chỉ mười phút, lỡ chuyến này cũng không phải đợi lâu."),
      usage("种树时要留出适当的间隔，树长大后才不会挤在一起。", "Zhòng shù shí yào liú chū shìdàng de jiàngé, shù zhǎng dà hòu cái bú huì jǐ zài yìqǐ.", "Khi trồng cây cần chừa khoảng cách thích hợp để cây lớn lên không chen chúc."),
    ],
    "闪烁|shǎnshuò": [
      usage("夜空中星星不停闪烁，孩子趴在窗边数了很久。", "Yèkōng zhōng xīngxing bù tíng shǎnshuò, háizi pā zài chuāngbiān shǔ le hěn jiǔ.", "Các ngôi sao nhấp nháy trên trời đêm, đứa trẻ nằm bên cửa sổ đếm rất lâu."),
      usage("路口的信号灯闪烁了几下，维修人员马上赶来检查。", "Lùkǒu de xìnhàodēng shǎnshuò le jǐ xià, wéixiū rényuán mǎshàng gǎnlái jiǎnchá.", "Đèn tín hiệu ở ngã tư chớp vài lần, nhân viên bảo trì lập tức đến kiểm tra."),
    ],
    "视力|shìlì": [
      usage("长时间看手机会让眼睛疲劳，定期检查视力很有必要。", "Cháng shíjiān kàn shǒujī huì ràng yǎnjing píláo, dìngqī jiǎnchá shìlì hěn yǒu bìyào.", "Nhìn điện thoại lâu khiến mắt mỏi, kiểm tra thị lực định kỳ là cần thiết."),
      usage("她视力很好，坐在教室最后一排也看得清黑板。", "Tā shìlì hěn hǎo, zuò zài jiàoshì zuìhòu yì pái yě kàn de qīng hēibǎn.", "Thị lực cô rất tốt, ngồi hàng cuối lớp vẫn nhìn rõ bảng."),
    ],
    "颁发|bān fā": [
      usage("校长在毕业典礼上为优秀学生颁发了奖状。", "Xiàozhǎng zài bìyè diǎnlǐ shàng wèi yōuxiù xuésheng bānfā le jiǎngzhuàng.", "Hiệu trưởng trao giấy khen cho học sinh xuất sắc trong lễ tốt nghiệp."),
      usage("主办方将在闭幕式上颁发证书和纪念品。", "Zhǔbànfāng jiàng zài bìmùshì shàng bānfā zhèngshū hé jìniànpǐn.", "Ban tổ chức sẽ trao chứng nhận và quà lưu niệm trong lễ bế mạc."),
    ],
    "本事|běn shì": [
      usage("她有本事把普通的食材做成一桌好菜。", "Tā yǒu běnshi bǎ pǔtōng de shícái zuò chéng yì zhuō hǎo cài.", "Cô ấy có tài biến nguyên liệu bình thường thành một bàn món ngon."),
      usage("别光说自己有本事，先把答应的事情做好。", "Bié guāng shuō zìjǐ yǒu běnshi, xiān bǎ dāying de shìqing zuò hǎo.", "Đừng chỉ nói mình có năng lực; hãy làm tốt việc đã hứa trước."),
    ],
    "剥削|bō xuē": [
      usage("工人要求公司停止剥削劳动力，并按时支付工资。", "Gōngrén yāoqiú gōngsī tíngzhǐ bōxuē láodònglì, bìng ànshí zhīfù gōngzī.", "Công nhân yêu cầu công ty chấm dứt bóc lột sức lao động và trả lương đúng hạn."),
      usage("这本书写出了旧社会里穷人受剥削的生活。", "Zhè běn shū xiě chū le jiù shèhuì lǐ qióngrén shòu bōxuē de shēnghuó.", "Cuốn sách khắc họa cuộc sống người nghèo bị bóc lột trong xã hội cũ."),
    ],
    "苍白|cāng bái": [
      usage("病人脸色苍白，医生让他先躺下休息。", "Bìngrén liǎnsè cāngbái, yīshēng ràng tā xiān tǎng xià xiūxi.", "Sắc mặt bệnh nhân tái nhợt, bác sĩ bảo anh nằm nghỉ trước."),
      usage("没有数据支持的解释显得很苍白，说服不了大家。", "Méiyǒu shùjù zhīchí de jiěshì xiǎnde hěn cāngbái, shuōfú bù liǎo dàjiā.", "Lời giải thích không có dữ liệu hỗ trợ trở nên yếu ớt, không thuyết phục được mọi người."),
    ],
    "称号|chēng hào": [
      usage("凭着长期的志愿服务，她获得了社区热心人的称号。", "Píngzhe chángqī de zhìyuàn fúwù, tā huòdé le shèqū rèxīnrén de chēnghào.", "Nhờ hoạt động tình nguyện lâu năm, cô được trao danh hiệu người nhiệt tình của khu phố."),
      usage("这支球队连续获胜，赢得了联赛冠军的称号。", "Zhè zhī qiúduì liánxù huòshèng, yíngdé le liánsài guànjūn de chēnghào.", "Đội bóng liên tiếp chiến thắng và giành danh hiệu vô địch giải đấu."),
    ],
    "串|chuàn": [
      usage("奶奶把刚摘的葡萄洗干净，串成一串串小果串。", "Nǎinai bǎ gāng zhāi de pútao xǐ gānjìng, chuàn chéng yí chuàn chuàn xiǎo guǒchuàn.", "Bà rửa nho mới hái rồi xiên thành từng xiên nhỏ."),
      usage("钥匙上串着几枚不同颜色的塑料牌，方便全家辨认。", "Yàoshi shàng chuànzhe jǐ méi bù tóng yánsè de sùliào pái, fāngbiàn quánjiā biànrèn.", "Chùm chìa khóa xâu vài thẻ nhựa màu khác nhau để cả nhà dễ nhận biết."),
    ],
    "当心|dāng xīn": [
      usage("地上刚拖过，走进厨房时要当心滑倒。", "Dìshang gāng tuō guo, zǒu jìn chúfáng shí yào dāngxīn huádǎo.", "Sàn vừa lau xong, vào bếp phải cẩn thận kẻo trượt."),
      usage("过马路时当心来车，别只顾着看手机。", "Guò mǎlù shí dāngxīn láichē, bié zhǐ gùzhe kàn shǒujī.", "Khi qua đường hãy chú ý xe đang tới, đừng chỉ mải nhìn điện thoại."),
    ],
    "丢三落四|diū sān là sì": [
      usage("他总是丢三落四，出门前得把钥匙和钱包逐一检查。", "Tā zǒngshì diūsānlàsì, chūmén qián děi bǎ yàoshi hé qiánbāo zhúyī jiǎnchá.", "Anh ấy hay quên trước quên sau, trước khi ra ngoài phải kiểm tra chìa khóa và ví từng thứ."),
      usage("妈妈担心我丢三落四，特意把旅行清单贴在行李箱上。", "Māma dānxīn wǒ diūsānlàsì, tèyì bǎ lǚxíng qīngdān tiē zài xínglixiāng shàng.", "Mẹ sợ tôi quên trước quên sau nên dán riêng danh sách đồ đi du lịch lên vali."),
    ],
    "遏制|è zhì": [
      usage("有关部门加强巡查，遏制河边乱倒垃圾的现象。", "Yǒuguān bùmén jiāqiáng xúnchá, èzhì hébiān luàn dào lājī de xiànxiàng.", "Cơ quan chức năng tăng kiểm tra để ngăn tình trạng đổ rác bừa bãi bên sông."),
      usage("及时沟通有助于遏制误会继续扩大。", "Jíshí gōutōng yǒuzhù yú èzhì wùhuì jìxù kuòdà.", "Trao đổi kịp thời giúp ngăn hiểu lầm tiếp tục lan rộng."),
    ],
    "放射|fàng shè": [
      usage("太阳向地球放射热量，海水白天吸收后晚上慢慢散热。", "Tàiyáng xiàng dìqiú fàngshè rèliàng, hǎishuǐ báitiān xīshōu hòu wǎnshang mànmàn sànrè.", "Mặt trời phát nhiệt về phía Trái Đất; nước biển hấp thụ ban ngày rồi tỏa dần vào ban đêm."),
      usage("检查室里有放射设备，进入前必须听从工作人员的安排。", "Jiǎncháshì lǐ yǒu fàngshè shèbèi, jìnrù qián bìxū tīngcóng gōngzuò rényuán de ānpái.", "Trong phòng kiểm tra có thiết bị phóng xạ, trước khi vào phải làm theo hướng dẫn của nhân viên."),
    ],
    "福利|fú lì": [
      usage("公司提供午餐和交通补助，是员工福利的一部分。", "Gōngsī tígōng wǔcān hé jiāotōng bǔzhù, shì yuángōng fúlì de yí bùfen.", "Công ty cung cấp bữa trưa và trợ cấp đi lại, đó là một phần phúc lợi nhân viên."),
      usage("社区为独居老人安排送餐服务，让他们也能享受基本福利。", "Shèqū wèi dújū lǎorén ānpái sòngcān fúwù, ràng tāmen yě néng xiǎngshòu jīběn fúlì.", "Khu dân cư sắp xếp giao thức ăn cho người cao tuổi sống một mình để họ cũng được hưởng phúc lợi cơ bản."),
    ],
    "告诫|gào jiè": [
      usage("父亲告诫我，骑车经过路口时一定要减速。", "Fùqīn gàojiè wǒ, qíchē jīngguò lùkǒu shí yídìng yào jiǎnsù.", "Cha dặn dò tôi nhất định phải giảm tốc khi đi xe qua ngã tư."),
      usage("医生告诫他少吃甜食，并按时复查血糖。", "Yīshēng gàojiè tā shǎo chī tiánshí, bìng ànshí fùchá xuètáng.", "Bác sĩ cảnh báo anh hạn chế đồ ngọt và tái khám đường huyết đúng hẹn."),
    ],
    "古董|gǔ dǒng": [
      usage("这件古董瓷器年代久远，展出时必须放进玻璃柜。", "Zhè jiàn gǔdǒng cíqì niándài jiǔyuǎn, zhǎnchū shí bìxū fàng jìn bōliguì.", "Món đồ sứ cổ này có niên đại lâu đời, khi trưng bày phải đặt trong tủ kính."),
      usage("爷爷喜欢收藏古董家具，却从不把它们拿来日常使用。", "Yéye xǐhuan shōucáng gǔdǒng jiājù, què cóng bù bǎ tāmen ná lái rìcháng shǐyòng.", "Ông thích sưu tầm đồ nội thất cổ nhưng không bao giờ dùng chúng hằng ngày."),
    ],
    "航天|háng tiān": [
      usage("航天工程需要许多科学家合作，任何一个环节都不能马虎。", "Hángtiān gōngchéng xūyào xǔduō kēxuéjiā hézuò, rènhé yí ge huánjié dōu bù néng mǎhu.", "Dự án hàng không vũ trụ cần nhiều nhà khoa học hợp tác, không khâu nào được sơ suất."),
      usage("她从小对航天感兴趣，常常去图书馆借天文学的书。", "Tā cóngxiǎo duì hángtiān gǎn xìngqù, chángcháng qù túshūguǎn jiè tiānwénxué de shū.", "Từ nhỏ cô đã quan tâm đến ngành vũ trụ, thường đến thư viện mượn sách thiên văn."),
    ],
    "环节|huán jié": [
      usage("打包是出货前最后一个环节，员工要仔细核对订单。", "Dǎbāo shì chūhuò qián zuìhòu yí ge huánjié, yuángōng yào zǐxì héduì dìngdān.", "Đóng gói là khâu cuối trước khi xuất hàng, nhân viên phải kiểm tra kỹ đơn đặt."),
      usage("每个环节都有人负责，项目进度因此比较顺利。", "Měi ge huánjié dōu yǒu rén fùzé, xiàngmù jìndù yīncǐ bǐjiào shùnlì.", "Mỗi mắt xích đều có người phụ trách nên tiến độ dự án khá suôn sẻ."),
    ],
    "级别|jí bié": [
      usage("这项比赛按年龄和级别分组，初学者也能找到合适的对手。", "Zhè xiàng bǐsài àn niánlíng hé jíbié fēnzǔ, chūxuézhě yě néng zhǎodào héshì de duìshǒu.", "Cuộc thi chia nhóm theo tuổi và cấp độ, người mới cũng tìm được đối thủ phù hợp."),
      usage("系统要求经理级别以上的用户重新设置密码。", "Xìtǒng yāoqiú jīnglǐ jíbié yǐshàng de yònghù chóngxīn shèzhì mìmǎ.", "Hệ thống yêu cầu người dùng từ cấp quản lý trở lên đặt lại mật khẩu."),
    ],
    "简化|jiǎn huà": [
      usage("学校简化了借书手续，学生刷卡后就能把书带走。", "Xuéxiào jiǎnhuà le jièshū shǒuxù, xuésheng shuākǎ hòu jiù néng bǎ shū dài zǒu.", "Trường đơn giản hóa thủ tục mượn sách; học sinh quẹt thẻ là có thể mang sách đi."),
      usage("为了让顾客容易操作，设计师简化了手机应用的菜单。", "Wèile ràng gùkè róngyì cāozuò, shèjìshī jiǎnhuà le shǒujī yìngyòng de càidān.", "Để khách dễ thao tác, nhà thiết kế đã đơn giản hóa menu ứng dụng điện thoại."),
    ],
    "解雇|jiě gù": [
      usage("公司没有证据就解雇员工，可能会引起劳动纠纷。", "Gōngsī méiyǒu zhèngjù jiù jiěgù yuángōng, kěnéng huì yǐnqǐ láodòng jiūfēn.", "Công ty sa thải nhân viên khi chưa có bằng chứng có thể gây tranh chấp lao động."),
      usage("经理因多次违反安全规定被解雇，职位暂时空了下来。", "Jīnglǐ yīn duō cì wéifǎn ānquán guīdìng bèi jiěgù, zhíwèi zànshí kōng le xiàlai.", "Quản lý bị sa thải vì nhiều lần vi phạm quy định an toàn, chức vụ tạm thời bỏ trống."),
    ],
    "救济|jiù jì": [
      usage("暴雨过后，志愿者为受灾家庭送去食品和生活救济。", "Bàoyǔ guò hòu, zhìyuànzhě wèi shòuzāi jiātíng sòng qù shípǐn hé shēnghuó jiùjì.", "Sau mưa lớn, tình nguyện viên mang thực phẩm và cứu trợ sinh hoạt đến các gia đình bị nạn."),
      usage("遇到不公平的处罚，员工可以通过法律途径寻求救济。", "Yùdào bù gōngpíng de chǔfá, yuángōng kěyǐ tōngguò fǎlǜ tújìng xúnqiú jiùjì.", "Khi gặp hình phạt bất công, nhân viên có thể tìm cách bảo vệ quyền lợi qua pháp luật."),
    ],
    "磕|kē": [
      usage("搬箱子时他没看见台阶，膝盖轻轻磕在门槛上。", "Bān xiāngzi shí tā méi kànjiàn táijiē, xīgài qīngqīng kē zài ménkǎn shàng.", "Khi chuyển thùng, anh không thấy bậc nên đầu gối va nhẹ vào ngưỡng cửa."),
      usage("核桃壳很硬，奶奶用小锤子把它磕开。", "Hétáo ké hěn yìng, nǎinai yòng xiǎo chuízi bǎ tā kē kāi.", "Vỏ óc chó rất cứng, bà dùng chiếc búa nhỏ đập cho nứt ra."),
    ],
    "狼狈|láng bèi": [
      usage("突然下起大雨，他没带伞，跑到车站时浑身狼狈。", "Tūrán xià qǐ dà yǔ, tā méi dài sǎn, pǎo dào chēzhàn shí húnshēn lángbèi.", "Mưa lớn đột ngột, anh không mang ô, chạy đến ga thì người ướt lướt thướt."),
      usage("计划被临时取消后，负责人一时有些狼狈，不知该怎么向大家解释。", "Jìhuà bèi línshí qǔxiāo hòu, fùzérén yìshí yǒuxiē lángbèi, bù zhī gāi zěnme xiàng dàjiā jiěshì.", "Kế hoạch bị hủy đột xuất khiến người phụ trách lúng túng, không biết giải thích với mọi người thế nào."),
    ],
    "领事馆|lǐngshìguǎn": [
      usage("护照丢失后，她联系了本国领事馆询问补办手续。", "Hùzhào diūshī hòu, tā liánxì le běnguó lǐngshìguǎn xúnwèn bǔbàn shǒuxù.", "Sau khi mất hộ chiếu, cô liên hệ lãnh sự quán nước mình để hỏi thủ tục cấp lại."),
      usage("领事馆发布了假期通知，提醒旅客提前安排证件办理。", "Lǐngshìguǎn fābù le jiàqī tōngzhī, tíxǐng lǚkè tíqián ānpái zhèngjiàn bànlǐ.", "Lãnh sự quán đăng thông báo nghỉ lễ, nhắc khách sắp xếp làm giấy tờ trước."),
    ],
    "冒充|màochōng": [
      usage("骗子冒充银行职员打电话，想骗走老人的密码。", "Piànzi màochōng yínháng zhíyuán dǎ diànhuà, xiǎng piàn zǒu lǎorén de mìmǎ.", "Kẻ lừa đảo giả làm nhân viên ngân hàng gọi điện định lấy cắp mật khẩu của người già."),
      usage("那个人冒充记者进入会场，很快就被工作人员发现了。", "Nà ge rén màochōng jìzhě jìnrù huìchǎng, hěn kuài jiù bèi gōngzuò rényuán fāxiàn le.", "Người đó giả làm phóng viên vào hội trường và nhanh chóng bị nhân viên phát hiện."),
    ],
    "沐浴|mùyù": [
      usage("孩子们在海边沐浴阳光，玩到傍晚才肯回家。", "Háizimen zài hǎibiān mùyù yángguāng, wán dào bàngwǎn cái kěn huí jiā.", "Bọn trẻ tắm mình trong nắng bên biển, chơi đến tối mới chịu về."),
      usage("清晨的山村沐浴在薄雾中，远处的屋顶若隐若现。", "Qīngchén de shāncūn mùyù zài báowù zhōng, yuǎnchù de wūdǐng ruòyǐnruòxiàn.", "Ngôi làng miền núi buổi sớm chìm trong màn sương mỏng, mái nhà xa xa thấp thoáng."),
    ],
    "皮革|pígé": [
      usage("这家工厂把皮革加工成耐用的鞋面和皮带。", "Zhè jiā gōngchǎng bǎ pígé jiāgōng chéng nàiyòng de xiémiàn hé pídài.", "Nhà máy này gia công da thuộc thành phần giày và thắt lưng bền."),
      usage("买皮革沙发前要问清楚保养方法，避免阳光直晒。", "Mǎi pígé shāfā qián yào wèn qīngchu bǎoyǎng fāngfǎ, bìmiǎn yángguāng zhí shài.", "Trước khi mua sofa da, cần hỏi rõ cách bảo dưỡng và tránh nắng chiếu trực tiếp."),
    ],
    "器材|qìcái": [
      usage("摄影师把器材装进防水箱，准备乘船去海岛拍摄。", "Shèyǐngshī bǎ qìcái zhuāng jìn fángshuǐxiāng, zhǔnbèi chéngchuán qù hǎidǎo pāishè.", "Nhiếp ảnh gia xếp thiết bị vào hộp chống nước, chuẩn bị đi thuyền ra đảo chụp ảnh."),
      usage("学校新添了体育器材，学生下课后可以练习打球。", "Xuéxiào xīn tiān le tǐyù qìcái, xuésheng xiàkè hòu kěyǐ liànxí dǎqiú.", "Trường mới bổ sung dụng cụ thể thao, học sinh có thể luyện bóng sau giờ học."),
    ],
    "清醒|qīngxǐng": [
      usage("睡了一觉以后，他头脑清醒多了，开始整理会议记录。", "Shuì le yí jiào yǐhòu, tā tóunǎo qīngxǐng duō le, kāishǐ zhěnglǐ huìyì jìlù.", "Ngủ một giấc xong, đầu óc anh tỉnh táo hơn nhiều và bắt đầu sắp xếp biên bản họp."),
      usage("面对热闹的宣传，消费者仍要保持清醒，仔细比较价格。", "Miànduì rènào de xuānchuán, xiāofèizhě réng yào bǎochí qīngxǐng, zǐxì bǐjiào jiàgé.", "Trước quảng cáo sôi nổi, người tiêu dùng vẫn cần tỉnh táo và so sánh giá kỹ."),
    ],
    "人为|rénwéi": [
      usage("调查发现，河水污染并非自然现象，而是人为造成的。", "Diàochá fāxiàn, héshuǐ wūrǎn bìng fēi zìrán xiànxiàng, ér shì rénwéi zàochéng de.", "Điều tra cho thấy nước sông ô nhiễm không phải hiện tượng tự nhiên mà do con người gây ra."),
      usage("这次停电是人为操作失误造成的，维修人员正在检查线路。", "Zhè cì tíngdiàn shì rénwéi cāozuò shīwù zàochéng de, wéixiū rényuán zhèngzài jiǎnchá xiànlù.", "Lần mất điện này do sai sót thao tác của con người, nhân viên đang kiểm tra đường dây."),
    ],
    "申报|shēnbào": [
      usage("出差回来后，请在一周内申报交通和住宿费用。", "Chūchāi huílái hòu, qǐng zài yì zhōu nèi shēnbào jiāotōng hé zhùsù fèiyòng.", "Sau chuyến công tác, vui lòng khai báo chi phí đi lại và lưu trú trong vòng một tuần."),
      usage("进口商品需要依法申报，海关会核对相关文件。", "Jìnkǒu shāngpǐn xūyào yīfǎ shēnbào, hǎiguān huì héduì xiāngguān wénjiàn.", "Hàng nhập khẩu cần khai báo theo luật, hải quan sẽ đối chiếu giấy tờ liên quan."),
    ],
    "时事|shíshì": [
      usage("老师让我们选一条时事新闻，在课堂上介绍自己的看法。", "Lǎoshī ràng wǒmen xuǎn yì tiáo shíshì xīnwén, zài kètáng shàng jièshào zìjǐ de kànfǎ.", "Giáo viên bảo chúng tôi chọn một tin thời sự và trình bày ý kiến trong lớp."),
      usage("爷爷每天听广播了解时事，也会和邻居讨论政策变化。", "Yéye měitiān tīng guǎngbō liǎojiě shíshì, yě huì hé línjū tǎolùn zhèngcè biànhuà.", "Ông nghe đài mỗi ngày để cập nhật thời sự và bàn với hàng xóm về thay đổi chính sách."),
    ],
    "树立|shùlì": [
      usage("班主任鼓励学生树立目标，再一步一步制定学习计划。", "Bānzhǔrèn gǔlì xuésheng shùlì mùbiāo, zài yí bù yí bù zhìdìng xuéxí jìhuà.", "Giáo viên chủ nhiệm khuyến khích học sinh đặt mục tiêu rồi lập kế hoạch học từng bước."),
      usage("企业要树立良好的形象，先得认真对待顾客的意见。", "Qǐyè yào shùlì liánghǎo de xíngxiàng, xiān děi rènzhēn duìdài gùkè de yìjiàn.", "Doanh nghiệp muốn xây dựng hình ảnh tốt thì trước tiên phải coi trọng ý kiến khách hàng."),
    ],
    "瘫痪|tānhuàn": [
      usage("暴雪封住了公路，整条交通线几乎瘫痪了一天。", "Bàoxuě fēng zhù le gōnglù, zhěng tiáo jiāotōngxiàn jīhū tānhuàn le yì tiān.", "Bão tuyết chặn đường, cả tuyến giao thông gần như tê liệt suốt một ngày."),
      usage("事故使工厂的自动生产线瘫痪，维修人员连夜抢修。", "Shìgù shǐ gōngchǎng de zìdòng shēngchǎnxiàn tānhuàn, wéixiū rényuán liányè qiǎngxiū.", "Sự cố làm dây chuyền tự động của nhà máy tê liệt, nhân viên sửa chữa suốt đêm."),
    ],
    "通用|tōngyòng": [
      usage("这款充电器通用于几种手机型号，出差时带一个就够了。", "Zhè kuǎn chōngdiànqì tōngyòng yú jǐ zhǒng shǒujī xínghào, chūchāi shí dài yí ge jiù gòu le.", "Mẫu sạc này dùng chung cho vài dòng điện thoại, đi công tác mang một cái là đủ."),
      usage("为了方便不同地区使用，表格采用了通用的日期格式。", "Wèile fāngbiàn bù tóng dìqū shǐyòng, biǎogé cǎiyòng le tōngyòng de rìqī géshì.", "Để tiện dùng ở các khu vực khác nhau, biểu mẫu dùng định dạng ngày tháng phổ thông."),
    ],
    "往事|wǎngshì": [
      usage("老同学见面后聊起往事，转眼就过了两个小时。", "Lǎo tóngxué jiànmiàn hòu liáo qǐ wǎngshì, zhuǎnyǎn jiù guò le liǎng ge xiǎoshí.", "Các bạn học cũ gặp nhau nhắc chuyện xưa, thoáng cái đã qua hai tiếng."),
      usage("照片让她想起往事，也让她更加珍惜现在的生活。", "Zhàopiàn ràng tā xiǎngqǐ wǎngshì, yě ràng tā gèngjiā zhēnxī xiànzài de shēnghuó.", "Bức ảnh khiến cô nhớ chuyện cũ và càng trân trọng cuộc sống hiện tại."),
    ],
    "武侠|wǔxiá": [
      usage("爷爷年轻时爱看武侠电影，现在还记得那些经典人物。", "Yéye niánqīng shí ài kàn wǔxiá diànyǐng, xiànzài hái jìde nàxiē jīngdiǎn rénwù.", "Hồi trẻ ông thích xem phim võ hiệp, giờ vẫn nhớ những nhân vật kinh điển."),
      usage("这部武侠小说写了两位师兄弟如何化解误会。", "Zhè bù wǔxiá xiǎoshuō xiě le liǎng wèi shīxiōngdì rúhé huàjiě wùhuì.", "Tiểu thuyết võ hiệp này kể cách hai sư huynh đệ hóa giải hiểu lầm."),
    ],
    "响应|xiǎngyìng": [
      usage("听到学校的捐书倡议后，家长们积极响应，送来了许多新书。", "Tīngdào xuéxiào de juānshū chàngyì hòu, jiāzhǎngmen jījí xiǎngyìng, sòng lái le xǔduō xīn shū.", "Nghe lời kêu gọi quyên sách của trường, phụ huynh hưởng ứng tích cực và mang đến nhiều sách mới."),
      usage("市场没有响应降价活动，商店决定重新了解顾客的需要。", "Shìchǎng méiyǒu xiǎngyìng jiàngjià huódòng, shāngdiàn juédìng chóngxīn liǎojiě gùkè de xūyào.", "Thị trường không phản ứng với đợt giảm giá, cửa hàng quyết định tìm hiểu lại nhu cầu khách."),
    ],
    "性感|xìnggǎn": [
      usage("这件衣服剪裁得体，显得时尚性感，却不夸张。", "Zhè jiàn yīfu jiǎncái détǐ, xiǎnde shíshàng xìnggǎn, què bú kuāzhāng.", "Bộ quần áo được cắt may vừa vặn, trông thời trang gợi cảm nhưng không phô trương."),
      usage("她不喜欢别人只用性感来评价自己的舞台表演。", "Tā bù xǐhuan biérén zhǐ yòng xìnggǎn lái píngjià zìjǐ de wǔtái biǎoyǎn.", "Cô không thích người khác chỉ dùng từ gợi cảm để đánh giá màn trình diễn của mình."),
    ],
    "烟花爆竹|yānhuā bàozhú": [
      usage("为了减少空气污染，市中心今年禁止燃放烟花爆竹。", "Wèile jiǎnshǎo kōngqì wūrǎn, shì zhōngxīn jīnnián jìnzhǐ ránfàng yānhuā bàozhú.", "Để giảm ô nhiễm không khí, năm nay trung tâm thành phố cấm đốt pháo hoa và pháo nổ."),
      usage("孩子们隔着安全线观看烟花爆竹，家长一直陪在旁边。", "Háizimen gézhe ānquánxiàn guānkàn yānhuā bàozhú, jiāzhǎng yìzhí péi zài pángbiān.", "Bọn trẻ đứng sau vạch an toàn xem pháo hoa, phụ huynh luôn ở bên cạnh."),
    ],
    "一目了然|yímùliǎorán": [
      usage("设计师把流程画成图表，整个操作步骤一目了然。", "Shèjìshī bǎ liúchéng huà chéng túbiǎo, zhěnggè cāozuò bùzhòu yímùliǎorán.", "Nhà thiết kế vẽ quy trình thành biểu đồ, các bước thao tác nhìn là hiểu ngay."),
      usage("菜单把菜名和价格并排列出来，顾客对照起来一目了然。", "Càidān bǎ càimíng hé jiàgé bìngpái liè chūlai, gùkè duìzhào qǐlai yímùliǎorán.", "Thực đơn đặt tên món và giá cạnh nhau, khách đối chiếu là hiểu rõ ngay."),
    ],
    "用功|yònggōng": [
      usage("妹妹最近学习很用功，每天晚饭后都复习一个小时。", "Mèimei zuìjìn xuéxí hěn yònggōng, měitiān wǎnfàn hòu dōu fùxí yí ge xiǎoshí.", "Gần đây em gái học rất chăm, tối nào sau bữa ăn cũng ôn bài một tiếng."),
      usage("他做学徒时十分用功，很快就掌握了修理钟表的本领。", "Tā zuò xuétú shí shífēn yònggōng, hěn kuài jiù zhǎngwò le xiūlǐ zhōngbiǎo de běnlǐng.", "Khi làm học việc, anh rất chăm chỉ và nhanh chóng nắm được kỹ năng sửa đồng hồ."),
    ],
    "砸|zá": [
      usage("搬家时他不小心把花瓶砸碎了，赶紧向房东道歉。", "Bānjiā shí tā bù xiǎoxīn bǎ huāpíng zá suì le, gǎnjǐn xiàng fángdōng dàoqiàn.", "Khi chuyển nhà anh vô ý đập vỡ bình hoa, vội xin lỗi chủ nhà."),
      usage("工人用锤子砸开旧地板，准备检查下面的水管。", "Gōngrén yòng chuízi zá kāi jiù dìbǎn, zhǔnbèi jiǎnchá xiàmiàn de shuǐguǎn.", "Công nhân dùng búa đập lớp sàn cũ để kiểm tra đường ống nước bên dưới."),
    ],
    "占有|zhànyǒu": [
      usage("这家公司占有本地市场的大部分份额，竞争压力也很大。", "Zhè jiā gōngsī zhànyǒu běndì shìchǎng de dà bùfen éfèn, jìngzhēng yālì yě hěn dà.", "Công ty này chiếm phần lớn thị phần địa phương nên áp lực cạnh tranh cũng lớn."),
      usage("他占有的书籍很多，搬家时装了整整十个箱子。", "Tā zhànyǒu de shūjí hěn duō, bānjiā shí zhuāng le zhěngzhěng shí ge xiāngzi.", "Anh sở hữu rất nhiều sách, khi chuyển nhà phải đóng đầy mười thùng."),
    ],
    "政权|zhèngquán": [
      usage("历史课讨论了政权更替对普通百姓生活的影响。", "Lìshǐ kè tǎolùn le zhèngquán gēngtì duì pǔtōng bǎixìng shēnghuó de yǐngxiǎng.", "Giờ lịch sử thảo luận ảnh hưởng của việc thay đổi chính quyền đến đời sống dân thường."),
      usage("政权交接期间，公共服务仍然需要保持正常运行。", "Zhèngquán jiāojiē qījiān, gōnggòng fúwù réngrán xūyào bǎochí zhèngcháng yùnxíng.", "Trong thời kỳ chuyển giao chính quyền, dịch vụ công vẫn cần hoạt động bình thường."),
    ],
    "重心|zhòngxīn": [
      usage("球队把训练重心放在防守上，希望减少下半场的失球。", "Qiúduì bǎ xùnliàn zhòngxīn fàng zài fángshǒu shàng, xīwàng jiǎnshǎo xià bànchǎng de shīqiú.", "Đội bóng đặt trọng tâm tập luyện vào phòng thủ, hy vọng giảm bàn thua trong hiệp hai."),
      usage("搬运玻璃时要保持重心稳定，动作太快容易摔倒。", "Bānyùn bōli shí yào bǎochí zhòngxīn wěndìng, dòngzuò tài kuài róngyì shuāidǎo.", "Khi vận chuyển kính phải giữ trọng tâm ổn định, làm quá nhanh dễ ngã."),
    ],
    "追究|zhuījiū": [
      usage("事故原因查清以后，公司决定追究相关人员的责任。", "Shìgù yuányīn chá qīng yǐhòu, gōngsī juédìng zhuījiū xiāngguān rényuán de zérèn.", "Sau khi làm rõ nguyên nhân sự cố, công ty quyết định truy cứu trách nhiệm người liên quan."),
      usage("孩子打碎窗户不是故意的，邻居没有继续追究。", "Háizi dǎsuì chuānghu bú shì gùyì de, línjū méiyǒu jìxù zhuījiū.", "Đứa trẻ làm vỡ cửa sổ không cố ý nên hàng xóm không tiếp tục truy cứu."),
    ],
  },
};
