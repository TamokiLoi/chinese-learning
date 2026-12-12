import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons12to13Examples: Record<number, Record<string, VocabularyExample[]>> = {
  12: {
    "白噪音|bái zào yīn": [
      usage("白噪音盖住了街上的车声，让我容易入睡。", "Bái zàoyīn gàizhù le jiē shàng de chēshēng, ràng wǒ róngyì rùshuì.", "Tiếng ồn trắng át tiếng xe ngoài phố, giúp tôi dễ ngủ."),
      usage("婴儿听着轻轻的白噪音，很快就安静下来了。", "Yīng'ér tīngzhe qīngqīng de bái zàoyīn, hěn kuài jiù ānjìng xiàlai le.", "Em bé nghe tiếng ồn trắng nhẹ nhàng rồi nhanh chóng yên lặng."),
    ],
    "嘈杂|cáo zá": [
      usage("餐厅里太嘈杂，我们换到靠窗的位置聊天。", "Cāntīng lǐ tài cáo zá, wǒmen huàn dào kào chuāng de wèizhi liáotiān.", "Nhà hàng ồn quá, chúng tôi đổi sang chỗ cạnh cửa sổ để trò chuyện."),
      usage("嘈杂的市场里，爷爷还是听见了我的声音。", "Cáozá de shìchǎng lǐ, yéye háishi tīngjiàn le wǒ de shēngyīn.", "Trong khu chợ ồn ào, ông vẫn nghe thấy tiếng tôi."),
    ],
    "莫名其妙|mòmíngqímiào": [
      usage("他莫名其妙地笑了起来，大家都不知道发生了什么。", "Tā mòmíngqímiào de xiào le qǐlai, dàjiā dōu bù zhīdào fāshēng le shénme.", "Anh ấy bỗng dưng bật cười, mọi người không biết chuyện gì xảy ra."),
      usage("手机莫名其妙地关机了，我只好借朋友的电话。", "Shǒujī mòmíngqímiào de guānjī le, wǒ zhǐhǎo jiè péngyou de diànhuà.", "Điện thoại tự dưng tắt nguồn, tôi đành mượn điện thoại bạn."),
    ],
    "淘汰|táotài": [
      usage("公司淘汰了旧设备，换上了更省电的机器。", "Gōngsī táotài le jiù shèbèi, huàn shàng le gèng shěngdiàn de jīqì.", "Công ty loại bỏ thiết bị cũ, thay bằng máy tiết kiệm điện hơn."),
      usage("比赛中表现最差的队伍会被淘汰。", "Bǐsài zhōng biǎoxiàn zuì chà de duìwu huì bèi táotài.", "Đội thể hiện kém nhất trong cuộc thi sẽ bị loại."),
    ],
    "描绘|miáohuì": [
      usage("这篇文章描绘了小镇清晨的安静景色。", "Zhè piān wénzhāng miáohuì le xiǎozhèn qīngchén de ānjìng jǐngsè.", "Bài viết này miêu tả cảnh yên bình của thị trấn lúc sáng sớm."),
      usage("画家用蓝色和白色描绘海边的风浪。", "Huàjiā yòng lánsè hé báisè miáohuì hǎibiān de fēnglàng.", "Họa sĩ dùng màu xanh và trắng khắc họa sóng gió bên biển."),
    ],
    "波浪|bō làng": [
      usage("海面上的波浪越来越大，船长决定返回港口。", "Hǎimiàn shàng de bōlàng yuèláiyuè dà, chuánzhǎng juédìng fǎnhuí gǎngkǒu.", "Sóng trên mặt biển ngày càng lớn, thuyền trưởng quyết định quay về cảng."),
      usage("孩子在沙滩上画了几道波浪，旁边还画了小船。", "Háizi zài shātān shàng huà le jǐ dào bōlàng, pángbiān hái huà le xiǎochuán.", "Đứa trẻ vẽ vài con sóng trên bãi cát, bên cạnh còn vẽ thuyền nhỏ."),
    ],
    "岩石|yánshí": [
      usage("海边的岩石被海水冲得很光滑。", "Hǎibiān de yánshí bèi hǎishuǐ chōng de hěn guānghuá.", "Đá ven biển bị nước biển bào mòn trở nên rất nhẵn."),
      usage("登山时别站在松动的岩石下面。", "Dēngshān shí bié zhàn zài sōngdòng de yánshí xiàmiàn.", "Khi leo núi đừng đứng dưới những tảng đá lỏng lẻo."),
    ],
    "抚摸|fǔ mō": [
      usage("奶奶轻轻抚摸小猫的背，它舒服地闭上了眼睛。", "Nǎinai qīngqīng fǔmō xiǎomāo de bèi, tā shūfu de bì shàng le yǎnjing.", "Bà nhẹ nhàng vuốt lưng mèo con, nó thoải mái nhắm mắt lại."),
      usage("他抚摸着旧照片，想起了小时候的朋友。", "Tā fǔmōzhe jiù zhàopiàn, xiǎngqǐ le xiǎoshíhou de péngyou.", "Anh ấy vuốt ve tấm ảnh cũ và nhớ lại người bạn thời nhỏ."),
    ],
    "警惕|jǐng tì": [
      usage("收到陌生人的链接时要保持警惕，不要随便点击。", "Shōudào mòshēngrén de liànjiē shí yào bǎochí jǐngtì, bú yào suíbiàn diǎnjī.", "Nhận liên kết từ người lạ thì phải cảnh giác, đừng tùy tiện nhấp vào."),
      usage("山里有蛇，游客走路时应该提高警惕。", "Shān lǐ yǒu shé, yóukè zǒulù shí yīnggāi tígāo jǐngtì.", "Trong núi có rắn, du khách đi bộ nên nâng cao cảnh giác."),
    ],
    "解除|jiě chú": [
      usage("雨停以后，机场解除了航班延误的通知。", "Yǔ tíng yǐhòu, jīchǎng jiěchú le hángbān yánwù de tōngzhī.", "Mưa tạnh, sân bay gỡ thông báo hoãn chuyến bay."),
      usage("医生建议先休息几天，解除脚上的疼痛再运动。", "Yīshēng jiànyì xiān xiūxi jǐ tiān, jiěchú jiǎo shàng de téngtòng zài yùndòng.", "Bác sĩ khuyên nghỉ vài ngày, giảm đau chân rồi hãy tập thể dục."),
    ],
    "不得已|bù dé yǐ": [
      usage("因为火车停运，我们不得已在车站附近住了一晚。", "Yīnwèi huǒchē tíngyùn, wǒmen bùdéyǐ zài chēzhàn fùjìn zhù le yì wǎn.", "Vì tàu ngừng chạy, chúng tôi bất đắc dĩ ở một đêm gần nhà ga."),
      usage("他不得已取消了旅行，留下来照顾生病的父亲。", "Tā bùdéyǐ qǔxiāo le lǚxíng, liú xiàlai zhàogù shēngbìng de fùqin.", "Anh ấy đành hủy chuyến đi để ở lại chăm cha bị bệnh."),
    ],
    "暴露|bào lù": [
      usage("调查暴露了管理上的问题，公司马上开始改进。", "Diàochá bàolù le guǎnlǐ shàng de wèntí, gōngsī mǎshàng kāishǐ gǎijìn.", "Cuộc điều tra làm lộ vấn đề trong quản lý, công ty lập tức bắt đầu cải thiện."),
      usage("在强光下拍照会暴露镜头里的灰尘。", "Zài qiángguāng xià pāizhào huì bàolù jìngtóu lǐ de huīchén.", "Chụp dưới ánh sáng mạnh sẽ làm lộ bụi trong ống kính."),
    ],
    "惹祸|rěhuò": [
      usage("孩子把球踢进邻居家的窗户，怕自己惹祸。", "Háizi bǎ qiú tī jìn línjū jiā de chuānghu, pà zìjǐ rěhuò.", "Đứa trẻ đá bóng vào cửa sổ nhà hàng xóm, sợ mình gây rắc rối."),
      usage("开车时别看手机，分心很容易惹祸。", "Kāichē shí bié kàn shǒujī, fēnxīn hěn róngyì rěhuò.", "Lái xe đừng xem điện thoại, mất tập trung rất dễ gây tai nạn."),
    ],
    "雌雄|cí xióng": [
      usage("这两只鸟的雌雄很容易分辨，一只颜色深，一只颜色浅。", "Zhè liǎng zhī niǎo de cíxióng hěn róngyì fēnbiàn, yì zhī yánsè shēn, yì zhī yánsè qiǎn.", "Có thể dễ dàng phân biệt con đực và cái của hai con chim này: một con màu đậm, một con màu nhạt."),
      usage("研究人员通过羽毛颜色分辨这种蝴蝶的雌雄。", "Yánjiū rényuán tōngguò yǔmáo yánsè fēnbiàn zhè zhǒng húdié de cíxióng.", "Các nhà nghiên cứu phân biệt con đực và cái của loài bướm này qua màu cánh."),
    ],
    "祖先|zǔ xiān": [
      usage("祖先留下的老房子经过修理后，成了家里的小博物馆。", "Zǔxiān liúxià de lǎo fángzi jīngguò xiūlǐ hòu, chéng le jiā lǐ de xiǎo bówùguǎn.", "Ngôi nhà cũ tổ tiên để lại được sửa thành bảo tàng nhỏ của gia đình."),
      usage("我们从祖先的故事里学到了勤劳和勇敢。", "Wǒmen cóng zǔxiān de gùshi lǐ xué dào le qínláo hé yǒnggǎn.", "Chúng tôi học được sự cần cù và dũng cảm từ chuyện của tổ tiên."),
    ],
    "遗留|yíliú": [
      usage("搬家时发现了父亲遗留的几封旧信。", "Bānjiā shí fāxiàn le fùqin yíliú de jǐ fēng jiù xìn.", "Khi chuyển nhà, chúng tôi tìm thấy vài lá thư cũ cha để lại."),
      usage("老工厂遗留的问题还需要几年才能完全解决。", "Lǎo gōngchǎng yíliú de wèntí hái xūyào jǐ nián cái néng wánquán jiějué.", "Những vấn đề nhà máy cũ để lại còn cần vài năm mới giải quyết hết."),
    ],
    "掰|bāi": [
      usage("他把一根树枝掰成两段，放进了篝火里。", "Tā bǎ yì gēn shùzhī bāi chéng liǎng duàn, fàng jìn le gōuhuǒ lǐ.", "Anh ấy bẻ cành cây thành hai đoạn rồi bỏ vào lửa trại."),
      usage("她掰开面包，分了一半给身边的孩子。", "Tā bāikāi miànbāo, fēn le yí bàn gěi shēnbiān de háizi.", "Cô ấy bẻ đôi ổ bánh mì và chia một nửa cho đứa trẻ bên cạnh."),
    ],
    "奔波|bēn bō": [
      usage("为了给父亲看病，她在几家医院之间奔波。", "Wèile gěi fùqin kànbìng, tā zài jǐ jiā yīyuàn zhījiān bēnbō.", "Để chữa bệnh cho cha, cô ấy vất vả chạy qua vài bệnh viện."),
      usage("他为准备展览忙着奔波，连周末也没休息。", "Tā wèi zhǔnbèi zhǎnlǎn mángzhe bēnbō, lián zhōumò yě méi xiūxi.", "Anh ấy bận rộn chạy đôn đáo chuẩn bị triển lãm, cuối tuần cũng không nghỉ."),
    ],
    "冰雹|bīng báo": [
      usage("昨晚突然下冰雹，院子里的花被打坏了。", "Zuówǎn tūrán xià bīngbáo, yuànzi lǐ de huā bèi dǎ huài le.", "Tối qua đột nhiên mưa đá, hoa trong sân bị dập hỏng."),
      usage("天气预报说山区可能有冰雹，司机决定晚点出发。", "Tiānqì yùbào shuō shānqū kěnéng yǒu bīngbáo, sījī juédìng wǎndiǎn chūfā.", "Dự báo nói vùng núi có thể có mưa đá, tài xế quyết định khởi hành muộn."),
    ],
    "参谋|cān móu": [
      usage("买电脑以前，我请懂技术的朋友帮我参谋一下。", "Mǎi diànnǎo yǐqián, wǒ qǐng dǒng jìshù de péngyou bāng wǒ cānmóu yíxià.", "Trước khi mua máy tính, tôi nhờ người bạn rành kỹ thuật tư vấn."),
      usage("他是队里的参谋，常帮大家分析对手的打法。", "Tā shì duì lǐ de cānmóu, cháng bāng dàjiā fēnxī duìshǒu de dǎfǎ.", "Anh ấy là cố vấn của đội, thường giúp phân tích lối chơi của đối thủ."),
    ],
    "陈列|chén liè": [
      usage("博物馆陈列着古代的工具和生活用品。", "Bówùguǎn chénlièzhe gǔdài de gōngjù hé shēnghuó yòngpǐn.", "Bảo tàng trưng bày công cụ và đồ dùng sinh hoạt thời xưa."),
      usage("店员把新款衣服陈列在橱窗里，吸引路人观看。", "Diànyuán bǎ xīn kuǎn yīfu chénliè zài chúchuāng lǐ, xīyǐn lùrén guānkàn.", "Nhân viên bày quần áo mẫu mới trong tủ kính, thu hút người qua đường."),
    ],
    "触犯|chù fàn": [
      usage("任何人都不能触犯法律，遇到问题应该按规定处理。", "Rènhé rén dōu bù néng chùfàn fǎlǜ, yùdào wèntí yīnggāi àn guīdìng chǔlǐ.", "Không ai được vi phạm pháp luật; gặp vấn đề nên xử lý theo quy định."),
      usage("他无意中触犯了公司的规定，主动向经理说明情况。", "Tā wúyì zhōng chùfàn le gōngsī de guīdìng, zhǔdòng xiàng jīnglǐ shuōmíng qíngkuàng.", "Anh ấy vô tình vi phạm quy định công ty, chủ động giải thích với quản lý."),
    ],
    "诞生|dàn shēng": [
      usage("这座桥诞生于上世纪，连接着河两岸的村子。", "Zhè zuò qiáo dànshēng yú shàng shìjì, liánjiēzhe hé liǎng àn de cūnzi.", "Cây cầu này ra đời vào thế kỷ trước, nối các làng ở hai bờ sông."),
      usage("新的合作计划诞生在一次很普通的谈话中。", "Xīn de hézuò jìhuà dànshēng zài yí cì hěn pǔtōng de tánhuà zhōng.", "Kế hoạch hợp tác mới ra đời từ một cuộc trò chuyện rất bình thường."),
    ],
    "雕塑|diāo sù": [
      usage("广场中央的雕塑是这座城市的著名地标。", "Guǎngchǎng zhōngyāng de diāosù shì zhè zuò chéngshì de zhùmíng dìbiāo.", "Tác phẩm điêu khắc giữa quảng trường là địa danh nổi tiếng của thành phố."),
      usage("艺术家用木头雕塑了一只展翅的鸟。", "Yìshùjiā yòng mùtou diāosù le yì zhī zhǎnchì de niǎo.", "Nghệ sĩ tạc một con chim dang cánh bằng gỗ."),
    ],
    "哆嗦|duō suo": [
      usage("他在雨里等了很久，冷得直哆嗦。", "Tā zài yǔ lǐ děng le hěn jiǔ, lěng de zhí duōsuo.", "Anh ấy đợi ngoài mưa lâu, lạnh đến run cầm cập."),
      usage("想到要一个人上台讲话，她紧张得手都哆嗦了。", "Xiǎngdào yào yí ge rén shàngtái jiǎnghuà, tā jǐnzhāng de shǒu dōu duōsuo le.", "Nghĩ đến việc lên sân khấu nói một mình, cô ấy hồi hộp đến run cả tay."),
    ],
    "方针|fāng zhēn": [
      usage("学校制定了新的方针，鼓励学生多参加体育活动。", "Xuéxiào zhìdìng le xīn de fāngzhēn, gǔlì xuésheng duō cānjiā tǐyù huódòng.", "Trường đề ra phương châm mới, khuyến khích học sinh tham gia thể thao nhiều hơn."),
      usage("公司调整经营方针后，开始重视顾客的意见。", "Gōngsī tiáozhěng jīngyíng fāngzhēn hòu, kāishǐ zhòngshì gùkè de yìjiàn.", "Sau khi điều chỉnh chính sách kinh doanh, công ty bắt đầu coi trọng ý kiến khách hàng."),
    ],
    "逢|féng": [
      usage("每逢节日，奶奶都会做一桌家乡菜。", "Měi féng jiérì, nǎinai dōu huì zuò yì zhuō jiāxiāng cài.", "Mỗi dịp lễ, bà đều nấu một bàn món quê nhà."),
      usage("他逢人就讲自己第一次登山的经历。", "Tā féng rén jiù jiǎng zìjǐ dì-yī cì dēngshān de jīnglì.", "Gặp ai anh ấy cũng kể trải nghiệm leo núi lần đầu."),
    ],
    "高明|gāo míng": [
      usage("医生的治疗办法很高明，病人很快就恢复了。", "Yīshēng de zhìliáo bànfǎ hěn gāomíng, bìngrén hěn kuài jiù huīfù le.", "Cách điều trị của bác sĩ rất cao tay, bệnh nhân nhanh chóng hồi phục."),
      usage("他想出了一个高明的办法，既省钱又不耽误时间。", "Tā xiǎng chū le yí ge gāomíng de bànfǎ, jì shěngqián yòu bù dānwu shíjiān.", "Anh ấy nghĩ ra cách cao minh, vừa tiết kiệm vừa không mất thời gian."),
    ],
    "钩子|gōu zi": [
      usage("墙上的钩子很结实，可以挂几件外套。", "Qiáng shàng de gōuzi hěn jiēshi, kěyǐ guà jǐ jiàn wàitào.", "Móc trên tường rất chắc, có thể treo vài chiếc áo khoác."),
      usage("鱼饵挂在钩子上以后，他把鱼线轻轻放进水里。", "Yú'ěr guà zài gōuzi shàng yǐhòu, tā bǎ yúxiàn qīngqīng fàng jìn shuǐ lǐ.", "Mồi câu móc vào lưỡi câu xong, anh ấy nhẹ nhàng thả dây xuống nước."),
    ],
    "含义|hán yì": [
      usage("这个成语的含义不难，老师讲了一个例子我们就明白了。", "Zhège chéngyǔ de hányì bù nán, lǎoshī jiǎng le yí ge lìzi wǒmen jiù míngbai le.", "Ý nghĩa thành ngữ này không khó, giáo viên nêu ví dụ là chúng tôi hiểu ngay."),
      usage("她仔细解释了标志的含义，避免大家走错路。", "Tā zǐxì jiěshì le biāozhì de hányì, bìmiǎn dàjiā zǒu cuò lù.", "Cô ấy giải thích kỹ ý nghĩa biển báo để mọi người khỏi đi nhầm đường."),
    ],
    "化石|huà shí": [
      usage("博物馆里有一块恐龙化石，吸引了很多孩子。", "Bówùguǎn lǐ yǒu yí kuài kǒnglóng huàshí, xīyǐn le hěn duō háizi.", "Bảo tàng có một hóa thạch khủng long thu hút nhiều trẻ em."),
      usage("科学家从岩层中发现了鱼类化石。", "Kēxuéjiā cóng yáncéng zhōng fāxiàn le yúlèi huàshí.", "Các nhà khoa học phát hiện hóa thạch cá trong tầng đá."),
    ],
    "机械|jī xiè": [
      usage("这家工厂使用机械设备包装食品，速度很快。", "Zhè jiā gōngchǎng shǐyòng jīxiè shèbèi bāozhuāng shípǐn, sùdù hěn kuài.", "Nhà máy này dùng thiết bị cơ khí đóng gói thực phẩm rất nhanh."),
      usage("他不喜欢机械地重复工作，希望能负责设计。", "Tā bù xǐhuan jīxiè de chóngfù gōngzuò, xīwàng néng fùzé shèjì.", "Anh ấy không thích lặp lại công việc máy móc, mong được phụ trách thiết kế."),
    ],
    "坚实|jiān shí": [
      usage("这张桌子的桌腿很坚实，放上电脑也不会摇晃。", "Zhè zhāng zhuōzi de zhuōtuǐ hěn jiānshí, fàng shàng diànnǎo yě bú huì yáohuàng.", "Chân bàn này rất vững, đặt máy tính lên cũng không lắc."),
      usage("经过几年训练，她打下了坚实的舞蹈基础。", "Jīngguò jǐ nián xùnliàn, tā dǎ xià le jiānshí de wǔdǎo jīchǔ.", "Sau vài năm tập luyện, cô ấy xây nền tảng múa vững chắc."),
    ],
    "杰出|jié chū": [
      usage("这位杰出的科学家长期研究海洋生物。", "Zhè wèi jiéchū de kēxuéjiā chángqī yánjiū hǎiyáng shēngwù.", "Nhà khoa học xuất chúng này nghiên cứu sinh vật biển lâu năm."),
      usage("她因为杰出的表现获得了公司的年度奖励。", "Tā yīnwèi jiéchū de biǎoxiàn huòdé le gōngsī de niándù jiǎnglì.", "Nhờ thành tích xuất sắc, cô ấy nhận được giải thưởng năm của công ty."),
    ],
    "镜头|jìng tóu": [
      usage("摄影师把镜头对准窗外的夕阳。", "Shèyǐngshī bǎ jìngtóu duìzhǔn chuāngwài de xīyáng.", "Nhiếp ảnh gia hướng ống kính về phía hoàng hôn ngoài cửa sổ."),
      usage("电影最后一个镜头拍的是空荡荡的车站。", "Diànyǐng zuìhòu yí ge jìngtóu pāi de shì kōngdàngdàng de chēzhàn.", "Cảnh quay cuối của phim là nhà ga vắng vẻ."),
    ],
    "看来|kàn lái": [
      usage("天色越来越暗，看来我们得早点儿回家。", "Tiānsè yuèláiyuè àn, kànlái wǒmen děi zǎodiǎnr huí jiā.", "Trời ngày càng tối, xem ra chúng ta phải về nhà sớm."),
      usage("他还没回消息，看来今天不能一起吃饭了。", "Tā hái méi huí xiāoxi, kànlái jīntiān bù néng yìqǐ chīfàn le.", "Anh ấy chưa trả lời, xem ra hôm nay không thể ăn cùng nhau."),
    ],
    "扩张|kuò zhāng": [
      usage("这家公司准备扩张业务，在南方开几家新店。", "Zhè jiā gōngsī zhǔnbèi kuòzhāng yèwù, zài nánfāng kāi jǐ jiā xīn diàn.", "Công ty này định mở rộng kinh doanh, mở vài cửa hàng mới ở miền Nam."),
      usage("城市扩张以后，原来的村庄慢慢变成了住宅区。", "Chéngshì kuòzhāng yǐhòu, yuánlái de cūnzhuāng mànmàn biàn chéng le zhùzháiqū.", "Sau khi thành phố mở rộng, làng cũ dần biến thành khu nhà ở."),
    ],
    "吝啬|lìnsè": [
      usage("他不是吝啬，只是习惯先把钱存起来。", "Tā bú shì lìnsè, zhǐshì xíguàn xiān bǎ qián cún qǐlai.", "Anh ấy không keo kiệt, chỉ quen tiết kiệm tiền trước."),
      usage("老板对员工很吝啬，连必要的办公用品也不肯买。", "Lǎobǎn duì yuángōng hěn lìnsè, lián bìyào de bàngōng yòngpǐn yě bù kěn mǎi.", "Ông chủ rất keo kiệt với nhân viên, đến đồ dùng văn phòng cần thiết cũng không chịu mua."),
    ],
    "慢性|mànxìng": [
      usage("高血压是一种慢性病，需要长期注意饮食和休息。", "Gāoxuèyā shì yì zhǒng mànxìngbìng, xūyào chángqī zhùyì yǐnshí hé xiūxi.", "Huyết áp cao là bệnh mãn tính, cần chú ý ăn uống và nghỉ ngơi lâu dài."),
      usage("医生说这种慢性疼痛要慢慢治疗，不能太着急。", "Yīshēng shuō zhè zhǒng mànxìng téngtòng yào mànmàn zhìliáo, bù néng tài zháojí.", "Bác sĩ nói cơn đau mãn tính này cần chữa từ từ, không thể nóng vội."),
    ],
    "磨合|móhé": [
      usage("新同事合作了一段时间，终于磨合得很顺利。", "Xīn tóngshì hézuò le yí duàn shíjiān, zhōngyú móhé de hěn shùnlì.", "Các đồng nghiệp mới hợp tác một thời gian rồi cuối cùng phối hợp ăn ý."),
      usage("搬进新房后，我们还需要时间磨合彼此的生活习惯。", "Bān jìn xīn fáng hòu, wǒmen hái xūyào shíjiān móhé bǐcǐ de shēnghuó xíguàn.", "Sau khi chuyển vào nhà mới, chúng tôi vẫn cần thời gian thích nghi thói quen sống của nhau."),
    ],
    "配套|pèitào": [
      usage("新小区的配套设施很齐全，附近有超市和诊所。", "Xīn xiǎoqū de pèitào shèshī hěn qíquán, fùjìn yǒu chāoshì hé zhěnsuǒ.", "Tiện ích đồng bộ của khu dân cư mới đầy đủ, gần đó có siêu thị và phòng khám."),
      usage("买电脑时还要考虑配套的键盘、鼠标和显示器。", "Mǎi diànnǎo shí hái yào kǎolǜ pèitào de jiànpán, shǔbiāo hé xiǎnshìqì.", "Khi mua máy tính cũng cần tính đến bàn phím, chuột và màn hình đi kèm."),
    ],
    "起伏|qǐfú": [
      usage("这条山路起伏很大，骑车时一定要慢一点儿。", "Zhè tiáo shānlù qǐfú hěn dà, qíchē shí yídìng yào màn yìdiǎnr.", "Đường núi này lên xuống nhiều, đi xe đạp nhất định phải chậm lại."),
      usage("他的声音有起伏，听起来不像是在读稿子。", "Tā de shēngyīn yǒu qǐfú, tīng qǐlai bú xiàng shì zài dú gǎozi.", "Giọng anh ấy có ngữ điệu lên xuống, nghe không giống đang đọc bản thảo."),
    ],
    "清洁|qīngjié": [
      usage("每天清洁厨房，做饭时就不会闻到油烟味。", "Měitiān qīngjié chúfáng, zuòfàn shí jiù bú huì wéndào yóuyānwèi.", "Dọn bếp mỗi ngày thì lúc nấu ăn sẽ không ngửi thấy mùi dầu khói."),
      usage("医院要求工作人员保持双手清洁。", "Yīyuàn yāoqiú gōngzuò rényuán bǎochí shuāngshǒu qīngjié.", "Bệnh viện yêu cầu nhân viên giữ hai tay sạch sẽ."),
    ],
    "人格|réngé": [
      usage("尊重别人的人格，才能建立平等的关系。", "Zūnzhòng biérén de réngé, cái néng jiànlì píngděng de guānxì.", "Tôn trọng nhân cách người khác thì mới xây dựng được mối quan hệ bình đẳng."),
      usage("遇到压力时，她仍然保持独立的人格和判断。", "Yùdào yālì shí, tā réngrán bǎochí dúlì de réngé hé pànduàn.", "Khi chịu áp lực, cô ấy vẫn giữ nhân cách và phán đoán độc lập."),
    ],
    "摄取|shèqǔ": [
      usage("孩子每天要摄取足够的蔬菜和水果。", "Háizi měitiān yào shèqǔ zúgòu de shūcài hé shuǐguǒ.", "Trẻ cần hấp thụ đủ rau và trái cây mỗi ngày."),
      usage("为了保持健康，他开始摄取更多蛋白质。", "Wèile bǎochí jiànkāng, tā kāishǐ shèqǔ gèng duō dànbáizhì.", "Để giữ sức khỏe, anh ấy bắt đầu nạp thêm protein."),
    ],
    "时差|shíchā": [
      usage("刚到欧洲时我有时差，半夜醒来就睡不着了。", "Gāng dào Ōuzhōu shí wǒ yǒu shíchā, bànyè xǐnglai jiù shuì bu zháo le.", "Vừa đến châu Âu tôi bị lệch múi giờ, nửa đêm tỉnh dậy rồi không ngủ được."),
      usage("两座城市的时差有六个小时，开会要选好时间。", "Liǎng zuò chéngshì de shíchā yǒu liù ge xiǎoshí, kāihuì yào xuǎn hǎo shíjiān.", "Hai thành phố lệch múi giờ sáu tiếng, họp cần chọn giờ phù hợp."),
    ],
    "书面|shūmiàn": [
      usage("申请材料必须用书面形式提交，不能只打电话说明。", "Shēnqǐng cáiliào bìxū yòng shūmiàn xíngshì tíjiāo, bù néng zhǐ dǎ diànhuà shuōmíng.", "Hồ sơ xin phép phải nộp bằng văn bản, không thể chỉ gọi điện trình bày."),
      usage("这句话在书面表达里很常见，日常说话时却不太用。", "Zhè jù huà zài shūmiàn biǎodá lǐ hěn chángjiàn, rìcháng shuōhuà shí què bú tài yòng.", "Câu này thường gặp trong văn viết nhưng ít dùng trong giao tiếp hàng ngày."),
    ],
    "塌|tā": [
      usage("暴雨以后，山路旁的一段土墙塌了。", "Bàoyǔ yǐhòu, shānlù páng de yí duàn tǔqiáng tā le.", "Sau mưa lớn, một đoạn tường đất bên đường núi bị sập."),
      usage("旧仓库的屋顶塌下来，幸好里面没有人。", "Jiù cāngkù de wūdǐng tā xiàlai, xìnghǎo lǐmiàn méiyǒu rén.", "Mái kho cũ sập xuống, may mà bên trong không có ai."),
    ],
    "挑衅|tiǎoxìn": [
      usage("他没有回应对手的挑衅，只专心准备比赛。", "Tā méiyǒu huíyìng duìshǒu de tiǎoxìn, zhǐ zhuānxīn zhǔnbèi bǐsài.", "Anh ấy không đáp trả lời khiêu khích của đối thủ, chỉ tập trung chuẩn bị thi đấu."),
      usage("在网上挑衅别人只会让争论变得更激烈。", "Zài wǎngshàng tiǎoxìn biérén zhǐ huì ràng zhēnglùn biàn de gèng jīliè.", "Khiêu khích người khác trên mạng chỉ khiến tranh luận gay gắt hơn."),
    ],
    "挽回|wǎnhuí": [
      usage("发现错误后他马上道歉，希望挽回顾客的信任。", "Fāxiàn cuòwù hòu tā mǎshàng dàoqiàn, xīwàng wǎnhuí gùkè de xìnrèn.", "Phát hiện sai sót, anh ấy lập tức xin lỗi, mong lấy lại niềm tin của khách."),
      usage("现在采取行动还来得及挽回损失。", "Xiànzài cǎiqǔ xíngdòng hái láidejí wǎnhuí sǔnshī.", "Bây giờ hành động vẫn còn kịp để cứu vãn tổn thất."),
    ],
    "无微不至|wúwēi bùzhì": [
      usage("护士无微不至地照顾病人，连喝水的时间都记得。", "Hùshi wúwēibùzhì de zhàogù bìngrén, lián hē shuǐ de shíjiān dōu jìde.", "Y tá chăm sóc bệnh nhân chu đáo đến từng việc nhỏ, cả giờ uống nước cũng nhớ."),
      usage("奶奶对孙子的关心无微不至，大家都看在眼里。", "Nǎinai duì sūnzi de guānxīn wúwēibùzhì, dàjiā dōu kàn zài yǎn lǐ.", "Bà quan tâm cháu trai chu đáo mọi mặt, ai cũng nhìn thấy."),
    ],
    "相差|xiāngchà": [
      usage("两家旅馆的价格相差不大，位置却很不一样。", "Liǎng jiā lǚguǎn de jiàgé xiāngchà bú dà, wèizhi què hěn bù yíyàng.", "Giá hai khách sạn chênh nhau không nhiều nhưng vị trí rất khác."),
      usage("兄妹俩的年龄相差五岁，兴趣却很接近。", "Xiōngmèi liǎ de niánlíng xiāngchà wǔ suì, xìngqù què hěn jiējìn.", "Hai anh em cách nhau năm tuổi nhưng sở thích khá giống nhau."),
    ],
    "兴高采烈|xìnggāo cǎiliè": [
      usage("孩子们兴高采烈地跑进游乐场，连雨都顾不上了。", "Háizimen xìnggāocǎiliè de pǎo jìn yóulèchǎng, lián yǔ dōu gù bu shàng le.", "Bọn trẻ phấn khởi chạy vào khu vui chơi, chẳng màng trời mưa."),
      usage("听说全班要去海边，同学们兴高采烈地讨论行程。", "Tīngshuō quán bān yào qù hǎibiān, tóngxuémen xìnggāocǎiliè de tǎolùn xíngchéng.", "Nghe tin cả lớp đi biển, học sinh vui vẻ bàn lịch trình."),
    ],
    "压迫|yāpò": [
      usage("他觉得工作压力太大，像被一块石头压迫着。", "Tā juéde gōngzuò yālì tài dà, xiàng bèi yí kuài shítou yāpòzhe.", "Anh ấy thấy áp lực công việc quá lớn, như bị tảng đá đè nặng."),
      usage("小说描写了贫苦百姓受到压迫的生活。", "Xiǎoshuō miáoxiě le pínkǔ bǎixìng shòudào yāpò de shēnghuó.", "Tiểu thuyết miêu tả cuộc sống người dân nghèo bị áp bức."),
    ],
    "拥护|yōnghù": [
      usage("居民拥护这项新政策，因为它改善了公交服务。", "Jūmín yōnghù zhè xiàng xīn zhèngcè, yīnwèi tā gǎishàn le gōngjiāo fúwù.", "Cư dân ủng hộ chính sách mới vì nó cải thiện dịch vụ xe buýt."),
      usage("大家都拥护认真负责的队长，愿意听他的安排。", "Dàjiā dōu yōnghù rènzhēn fùzé de duìzhǎng, yuànyì tīng tā de ānpái.", "Mọi người đều ủng hộ đội trưởng có trách nhiệm và sẵn lòng nghe sắp xếp của anh."),
    ],
    "约束|yuēshù": [
      usage("交通规则约束每个司机的行为，保障大家的安全。", "Jiāotōng guīzé yuēshù měi ge sījī de xíngwéi, bǎozhàng dàjiā de ānquán.", "Luật giao thông ràng buộc hành vi của mỗi tài xế để bảo đảm an toàn."),
      usage("父母不想过度约束孩子，希望他学会自己做决定。", "Fùmǔ bù xiǎng guòdù yuēshù háizi, xīwàng tā xuéhuì zìjǐ zuò juédìng.", "Cha mẹ không muốn ràng buộc con quá mức, mong con học cách tự quyết định."),
    ],
    "战斗|zhàndòu": [
      usage("消防队员经过几个小时战斗，终于控制住了大火。", "Xiāofáng duìyuán jīngguò jǐ ge xiǎoshí zhàndòu, zhōngyú kòngzhì zhù le dàhuǒ.", "Lính cứu hỏa chiến đấu nhiều giờ rồi cuối cùng khống chế được đám cháy lớn."),
      usage("这部电影讲述了士兵在寒冷天气中战斗的故事。", "Zhè bù diànyǐng jiǎngshù le shìbīng zài hánlěng tiānqì zhōng zhàndòu de gùshi.", "Bộ phim kể chuyện binh lính chiến đấu trong thời tiết lạnh giá."),
    ],
    "整顿|zhěngdùn": [
      usage("学校决定整顿图书馆的秩序，给每层安排了管理员。", "Xuéxiào juédìng zhěngdùn túshūguǎn de zhìxù, gěi měi céng ānpái le guǎnlǐyuán.", "Trường quyết định chấn chỉnh trật tự thư viện và bố trí quản lý ở mỗi tầng."),
      usage("经理花了一个月整顿部门工作，流程终于清楚了。", "Jīnglǐ huā le yí ge yuè zhěngdùn bùmén gōngzuò, liúchéng zhōngyú qīngchu le.", "Quản lý mất một tháng chấn chỉnh công việc của bộ phận, quy trình cuối cùng đã rõ."),
    ],
    "衷心|zhōngxīn": [
      usage("我衷心感谢每一位帮助过我的老师。", "Wǒ zhōngxīn gǎnxiè měi yí wèi bāngzhù guo wǒ de lǎoshī.", "Tôi chân thành cảm ơn từng thầy cô đã giúp đỡ mình."),
      usage("她衷心希望孩子们都能健康快乐地长大。", "Tā zhōngxīn xīwàng háizimen dōu néng jiànkāng kuàilè de zhǎngdà.", "Cô ấy thật lòng mong mọi đứa trẻ đều lớn lên khỏe mạnh, vui vẻ."),
    ],
    "庄严|zhuāngyán": [
      usage("纪念仪式在庄严的气氛中开始，大家安静地站着。", "Jìniàn yíshì zài zhuāngyán de qìfēn zhōng kāishǐ, dàjiā ānjìng de zhànzhe.", "Buổi lễ tưởng niệm bắt đầu trong không khí trang nghiêm, mọi người đứng lặng."),
      usage("法院大厅十分庄严，进入前要先关掉手机。", "Fǎyuàn dàtīng shífēn zhuāngyán, jìnrù qián yào xiān guān diào shǒujī.", "Sảnh tòa án rất trang nghiêm, trước khi vào phải tắt điện thoại."),
    ],
    "作废|zuòfèi": [
      usage("这张旧车票已经作废，不能再用来乘车。", "Zhè zhāng jiù chēpiào yǐjīng zuòfèi, bù néng zài yòng lái chéngchē.", "Vé xe cũ này đã hết hiệu lực, không thể dùng đi xe nữa."),
      usage("表格填错了就重新写，涂改过的版本会作废。", "Biǎogé tián cuò le jiù chóngxīn xiě, túgǎi guo de bǎnběn huì zuòfèi.", "Điền sai biểu mẫu thì viết lại; bản bị sửa sẽ bị vô hiệu."),
    ],
  },
  13: {
    "变迁|biàn qiān": [
      usage("老照片记录了这条街几十年来的变迁。", "Lǎo zhàopiàn jìlù le zhè tiáo jiē jǐ shí nián lái de biànqiān.", "Ảnh cũ ghi lại những đổi thay của con phố này suốt mấy chục năm."),
      usage("人口变迁影响了小镇的学校和商店。", "Rénkǒu biànqiān yǐngxiǎng le xiǎozhèn de xuéxiào hé shāngdiàn.", "Sự thay đổi dân số ảnh hưởng đến trường học và cửa hàng trong thị trấn."),
    ],
    "一向|yīxiàng": [
      usage("爷爷一向早起，天刚亮就去公园散步。", "Yéye yíxiàng zǎoqǐ, tiān gāng liàng jiù qù gōngyuán sànbù.", "Ông vốn luôn dậy sớm, trời vừa sáng đã đi dạo công viên."),
      usage("她一向说话算数，答应的事情一定会做到。", "Tā yíxiàng shuōhuà suànshù, dāying de shìqing yídìng huì zuòdào.", "Cô ấy trước giờ luôn giữ lời, việc đã hứa nhất định sẽ làm."),
    ],
    "起初|qǐchū": [
      usage("起初我不习惯这里的天气，住了一年后就好多了。", "Qǐchū wǒ bù xíguàn zhèlǐ de tiānqì, zhù le yì nián hòu jiù hǎo duō le.", "Ban đầu tôi không quen thời tiết ở đây, sống một năm thì khá hơn."),
      usage("这项工作起初很难，熟悉流程以后就顺利了。", "Zhè xiàng gōngzuò qǐchū hěn nán, shúxī liúchéng yǐhòu jiù shùnlì le.", "Công việc này lúc đầu khó, quen quy trình rồi thì suôn sẻ."),
    ],
    "迁徙|qiānxǐ": [
      usage("每年秋天，许多鸟会迁徙到温暖的南方。", "Měi nián qiūtiān, xǔduō niǎo huì qiānxǐ dào wēnnuǎn de nánfāng.", "Mỗi mùa thu, nhiều loài chim di cư đến miền Nam ấm áp."),
      usage("气候变暖以后，一些动物改变了迁徙的路线。", "Qìhòu biànnuǎn yǐhòu, yìxiē dòngwù gǎibiàn le qiānxǐ de lùxiàn.", "Sau khi khí hậu ấm lên, một số động vật thay đổi đường di cư."),
    ],
    "侵犯|qīnfàn": [
      usage("未经允许查看别人的邮件，会侵犯个人隐私。", "Wèijīng yǔnxǔ chákàn biérén de yóujiàn, huì qīnfàn gèrén yǐnsī.", "Tự ý xem email của người khác sẽ xâm phạm quyền riêng tư."),
      usage("新道路不能侵犯居民的合法权益。", "Xīn dàolù bù néng qīnfàn jūmín de héfǎ quányì.", "Con đường mới không được xâm phạm quyền lợi hợp pháp của cư dân."),
    ],
    "居住|jū zhù": [
      usage("我在海边居住了几年，已经习惯了潮湿的天气。", "Wǒ zài hǎibiān jūzhù le jǐ nián, yǐjīng xíguàn le cháoshī de tiānqì.", "Tôi sống bên biển vài năm và đã quen thời tiết ẩm."),
      usage("这栋楼可以居住六十户人家，旁边还有停车场。", "Zhè dòng lóu kěyǐ jūzhù liùshí hù rénjiā, pángbiān hái yǒu tíngchēchǎng.", "Tòa nhà này có thể cho sáu mươi hộ cư trú, bên cạnh còn có bãi đỗ xe."),
    ],
    "纯粹|chún cuì": [
      usage("他来这里纯粹是为了看看老朋友。", "Tā lái zhèlǐ chúncuì shì wèile kànkan lǎo péngyou.", "Anh ấy đến đây đơn thuần chỉ để thăm bạn cũ."),
      usage("这件事纯粹是个误会，解释清楚就好了。", "Zhè jiàn shì chúncuì shì ge wùhuì, jiěshì qīngchu jiù hǎo le.", "Việc này chỉ là hiểu lầm, giải thích rõ là được."),
    ],
    "生存|shēngcún": [
      usage("沙漠里水很少，植物生存下来并不容易。", "Shāmò lǐ shuǐ hěn shǎo, zhíwù shēngcún xiàlai bìng bù róngyì.", "Trong sa mạc nước rất ít, thực vật sống sót không dễ dàng."),
      usage("为了生存，他一家人搬到了工作机会更多的城市。", "Wèile shēngcún, tā yì jiā rén bān dào le gōngzuò jīhuì gèng duō de chéngshì.", "Để mưu sinh, cả nhà anh ấy chuyển đến thành phố có nhiều việc làm hơn."),
    ],
    "指南针|zhǐnánzhēn": [
      usage("在没有信号的山里，指南针帮我们找到了方向。", "Zài méiyǒu xìnhào de shān lǐ, zhǐnánzhēn bāng wǒmen zhǎodào le fāngxiàng.", "Trong núi không có sóng điện thoại, la bàn giúp chúng tôi tìm đúng hướng."),
      usage("出发前他检查了地图和指南针，确认路线没有问题。", "Chūfā qián tā jiǎnchá le dìtú hé zhǐnánzhēn, quèrèn lùxiàn méiyǒu wèntí.", "Trước khi đi, anh ấy kiểm tra bản đồ và la bàn, xác nhận lộ trình ổn."),
    ],
    "若干|ruògān": [
      usage("报告中列出了若干解决办法，请大家先读一读。", "Bàogào zhōng lièchū le ruògān jiějué bànfǎ, qǐng dàjiā xiān dú yi dú.", "Báo cáo liệt kê một vài cách giải quyết, mời mọi người đọc trước."),
      usage("博物馆收藏了若干珍贵的古代地图。", "Bówùguǎn shōucáng le ruògān zhēnguì de gǔdài dìtú.", "Bảo tàng lưu giữ một số bản đồ cổ quý giá."),
    ],
    "遍布|biàn bù": [
      usage("这种树遍布山谷，春天开满了白色的花。", "Zhè zhǒng shù biànbù shāngǔ, chūntiān kāi mǎn le báisè de huā.", "Loài cây này mọc khắp thung lũng, mùa xuân nở đầy hoa trắng."),
      usage("这家公司的服务点遍布全国，偏远地区也能找到。", "Zhè jiā gōngsī de fúwùdiǎn biànbù quánguó, piānyuǎn dìqū yě néng zhǎodào.", "Điểm dịch vụ của công ty này có mặt khắp cả nước, cả vùng xa cũng tìm thấy."),
    ],
    "千方百计|qiānfāngbǎijì": [
      usage("家人千方百计地联系医生，终于找到了合适的治疗办法。", "Jiārén qiānfāngbǎijì de liánxì yīshēng, zhōngyú zhǎodào le héshì de zhìliáo bànfǎ.", "Gia đình tìm mọi cách liên hệ bác sĩ và cuối cùng tìm được cách điều trị phù hợp."),
      usage("为了按时完成工程，工人们千方百计解决材料问题。", "Wèile ànshí wánchéng gōngchéng, gōngrénmen qiānfāngbǎijì jiějué cáiliào wèntí.", "Để hoàn thành công trình đúng hạn, công nhân tìm đủ cách giải quyết vấn đề vật liệu."),
    ],
    "书籍|shūjí": [
      usage("图书馆收藏了很多介绍当地历史的书籍。", "Túshūguǎn shōucáng le hěn duō jièshào dāngdì lìshǐ de shūjí.", "Thư viện lưu giữ nhiều sách giới thiệu lịch sử địa phương."),
      usage("这些书籍适合初学者，语言简单，例子也很多。", "Zhèxiē shūjí shìhé chūxuézhě, yǔyán jiǎndān, lìzi yě hěn duō.", "Những cuốn sách này hợp với người mới học, ngôn ngữ đơn giản và nhiều ví dụ."),
    ],
    "问世|wènshì": [
      usage("这本旅游指南去年问世，介绍了许多新的步行路线。", "Zhè běn lǚyóu zhǐnán qùnián wènshì, jièshào le xǔduō xīn de bùxíng lùxiàn.", "Cẩm nang du lịch này ra mắt năm ngoái, giới thiệu nhiều tuyến đi bộ mới."),
      usage("新款手机刚问世，商店门口就排起了长队。", "Xīn kuǎn shǒujī gāng wènshì, shāngdiàn ménkǒu jiù pái qǐ le cháng duì.", "Mẫu điện thoại mới vừa ra mắt, trước cửa hàng đã có hàng dài người xếp hàng."),
    ],
    "携带|xiédài": [
      usage("坐飞机时不能携带太多液体，最好提前查清规定。", "Zuò fēijī shí bù néng xiédài tài duō yètǐ, zuìhǎo tíqián chá qīng guīdìng.", "Đi máy bay không được mang theo quá nhiều chất lỏng, nên kiểm tra quy định trước."),
      usage("出门旅行我习惯携带一本小词典。", "Chūmén lǚxíng wǒ xíguàn xiédài yì běn xiǎo cídiǎn.", "Đi du lịch tôi thường mang theo một cuốn từ điển nhỏ."),
    ],
    "序言|xùyán": [
      usage("我先读了这本书的序言，才知道作者为什么写它。", "Wǒ xiān dú le zhè běn shū de xùyán, cái zhīdào zuòzhě wèishénme xiě tā.", "Tôi đọc lời nói đầu của cuốn sách trước rồi mới biết vì sao tác giả viết nó."),
      usage("序言介绍了全书的内容，也感谢了帮助作者的人。", "Xùyán jièshào le quán shū de nèiróng, yě gǎnxiè le bāngzhù zuòzhě de rén.", "Lời nói đầu giới thiệu nội dung sách và cảm ơn những người đã giúp tác giả."),
    ],
    "繁华|fán huá": [
      usage("这条繁华的商业街晚上灯火通明，游客很多。", "Zhè tiáo fánhuá de shāngyèjiē wǎnshang dēnghuǒ tōngmíng, yóukè hěn duō.", "Con phố thương mại sầm uất này tối đèn sáng rực, du khách rất đông."),
      usage("几十年过去，村口变成了繁华的城市中心。", "Jǐ shí nián guòqù, cūnkǒu biàn chéng le fánhuá de chéngshì zhōngxīn.", "Vài chục năm qua đi, đầu làng đã thành trung tâm thành phố phồn hoa."),
    ],
    "习俗|xísú": [
      usage("当地有春节贴春联的习俗，家家户户都会准备。", "Dāngdì yǒu Chūnjié tiē chūnlián de xísú, jiājiā hùhù dōu huì zhǔnbèi.", "Ở địa phương có tục dán câu đối Tết, nhà nào cũng chuẩn bị."),
      usage("旅行前了解当地习俗，会让交流更顺利。", "Lǚxíng qián liǎojiě dāngdì xísú, huì ràng jiāoliú gèng shùnlì.", "Tìm hiểu tập tục địa phương trước chuyến đi sẽ giúp giao tiếp thuận lợi hơn."),
    ],
    "码头|mǎtóu": [
      usage("渔船一早就从码头出发，傍晚才回来。", "Yúchuán yì zǎo jiù cóng mǎtóu chūfā, bàngwǎn cái huílai.", "Thuyền đánh cá xuất phát từ bến từ sáng sớm, chiều tối mới về."),
      usage("我们在码头等了半小时，终于坐上了去小岛的船。", "Wǒmen zài mǎtóu děng le bàn ge xiǎoshí, zhōngyú zuò shàng le qù xiǎodǎo de chuán.", "Chúng tôi đợi ở bến nửa tiếng rồi cuối cùng lên được thuyền ra đảo."),
    ],
    "百分点|bǎi fēn diǎn": [
      usage("今年的满意度比去年提高了五个百分点。", "Jīnnián de mǎnyìdù bǐ qùnián tígāo le wǔ ge bǎifēndiǎn.", "Mức độ hài lòng năm nay tăng năm điểm phần trăm so với năm ngoái."),
      usage("失业率下降了两个百分点，招聘市场稍微好了一些。", "Shīyèlǜ xiàjiàng le liǎng ge bǎifēndiǎn, zhāopìn shìchǎng shāowēi hǎo le yìxiē.", "Tỷ lệ thất nghiệp giảm hai điểm phần trăm, thị trường tuyển dụng khá hơn chút."),
    ],
    "奔驰|bēn chí": [
      usage("马匹在草原上奔驰，远远看去像一道影子。", "Mǎpǐ zài cǎoyuán shàng bēnchí, yuǎnyuǎn kàn qù xiàng yí dào yǐngzi.", "Ngựa phi nhanh trên thảo nguyên, nhìn từ xa như một cái bóng."),
      usage("列车奔驰在平原上，窗外的村庄很快就看不见了。", "Lièchē bēnchí zài píngyuán shàng, chuāngwài de cūnzhuāng hěn kuài jiù kàn bú jiàn le.", "Tàu lao nhanh trên đồng bằng, làng mạc ngoài cửa sổ nhanh chóng khuất dạng."),
    ],
    "并存|bìng cún": [
      usage("在这座老城里，传统建筑和现代商店并存。", "Zài zhè zuò lǎochéng lǐ, chuántǒng jiànzhù hé xiàndài shāngdiàn bìngcún.", "Trong thành phố cổ này, kiến trúc truyền thống và cửa hàng hiện đại cùng tồn tại."),
      usage("团队里不同的意见可以并存，讨论后再决定方案。", "Tuánduì lǐ bù tóng de yìjiàn kěyǐ bìngcún, tǎolùn hòu zài juédìng fāng'àn.", "Các ý kiến khác nhau có thể cùng tồn tại trong nhóm; thảo luận rồi mới quyết định."),
    ],
    "参照|cān zhào": [
      usage("写报告时可以参照去年的格式，但数据要更新。", "Xiě bàogào shí kěyǐ cānzhào qùnián de géshì, dàn shùjù yào gēngxīn.", "Viết báo cáo có thể tham khảo mẫu năm ngoái nhưng phải cập nhật số liệu."),
      usage("请参照地图上的标志，从东门进入公园。", "Qǐng cānzhào dìtú shàng de biāozhì, cóng dōngmén jìnrù gōngyuán.", "Hãy dựa vào ký hiệu trên bản đồ để vào công viên từ cổng phía đông."),
    ],
    "沉思|chén sī": [
      usage("听完这个问题，他沉思了一会儿才回答。", "Tīng wán zhège wèntí, tā chénsī le yíhuìr cái huídá.", "Nghe câu hỏi này, anh ấy trầm ngâm một lúc mới trả lời."),
      usage("她坐在窗边沉思，忘了桌上的茶已经凉了。", "Tā zuò zài chuāngbiān chénsī, wàng le zhuō shàng de chá yǐjīng liáng le.", "Cô ấy ngồi trầm tư bên cửa sổ, quên mất trà trên bàn đã nguội."),
    ],
    "穿越|chuān yuè": [
      usage("这条铁路穿越了高山和隧道，最后到达海边。", "Zhè tiáo tiělù chuānyuè le gāoshān hé suìdào, zuìhòu dàodá hǎibiān.", "Tuyến đường sắt này xuyên qua núi cao và đường hầm, cuối cùng đến bờ biển."),
      usage("徒步队穿越森林时，一直跟着向导的旗子走。", "Túbù duì chuānyuè sēnlín shí, yìzhí gēnzhe xiàngdǎo de qízi zǒu.", "Đoàn đi bộ xuyên rừng luôn đi theo lá cờ của hướng dẫn viên."),
    ],
    "淡水|dàn shuǐ": [
      usage("岛上淡水不多，游客要节约使用。", "Dǎo shàng dànshuǐ bù duō, yóukè yào jiéyuē shǐyòng.", "Nước ngọt trên đảo không nhiều, du khách cần dùng tiết kiệm."),
      usage("这条河里的淡水养着许多鱼和水草。", "Zhè tiáo hé lǐ de dànshuǐ yǎngzhe xǔduō yú hé shuǐcǎo.", "Nước ngọt trong con sông này nuôi sống nhiều cá và cây thủy sinh."),
    ],
    "吊|diào": [
      usage("他把钥匙吊在门边的钩子上，出门时容易找到。", "Tā bǎ yàoshi diào zài ménbiān de gōuzi shàng, chūmén shí róngyì zhǎodào.", "Anh ấy treo chìa khóa lên móc cạnh cửa, ra ngoài sẽ dễ tìm."),
      usage("工人用绳子把空调吊到高处安装。", "Gōngrén yòng shéngzi bǎ kōngtiáo diào dào gāochù ānzhuāng.", "Công nhân dùng dây nâng điều hòa lên cao để lắp đặt."),
    ],
    "多元化|duō yuán huà": [
      usage("这家书店的活动越来越多元化，孩子和老人都能参加。", "Zhè jiā shūdiàn de huódòng yuèláiyuè duōyuánhuà, háizi hé lǎorén dōu néng cānjiā.", "Hoạt động của hiệu sách ngày càng đa dạng, trẻ em và người già đều tham gia được."),
      usage("城市饮食多元化以后，顾客能尝到各地的菜。", "Chéngshì yǐnshí duōyuánhuà yǐhòu, gùkè néng cháng dào gèdì de cài.", "Sau khi ẩm thực thành phố đa dạng hóa, khách có thể nếm món các vùng."),
    ],
    "防疫|fáng yì": [
      usage("学校加强防疫措施，每天都给教室通风。", "Xuéxiào jiāqiáng fángyì cuòshī, měitiān dōu gěi jiàoshì tōngfēng.", "Trường tăng cường biện pháp phòng dịch, ngày nào cũng thông gió lớp học."),
      usage("旅行前他查看当地的防疫要求，准备好相关材料。", "Lǚxíng qián tā chákàn dāngdì de fángyì yāoqiú, zhǔnbèi hǎo xiāngguān cáiliào.", "Trước chuyến đi, anh ấy xem yêu cầu phòng dịch địa phương và chuẩn bị giấy tờ."),
    ],
    "奉献|fèng xiàn": [
      usage("护士把青春奉献给了医疗事业。", "Hùshi bǎ qīngchūn fèngxiàn gěi le yīliáo shìyè.", "Y tá cống hiến tuổi trẻ cho sự nghiệp y tế."),
      usage("志愿者奉献了一个周末，帮村里的老人修房子。", "Zhìyuànzhě fèngxiàn le yí ge zhōumò, bāng cūn lǐ de lǎorén xiū fángzi.", "Tình nguyện viên dành cả cuối tuần giúp người già trong làng sửa nhà."),
    ],
    "高尚|gāo shàng": [
      usage("他主动把钱包还给失主，大家都佩服他高尚的品格。", "Tā zhǔdòng bǎ qiánbāo huán gěi shīzhǔ, dàjiā dōu pèifú tā gāoshàng de pǐngé.", "Anh ấy chủ động trả ví cho người mất, ai cũng khâm phục phẩm chất cao thượng."),
      usage("她有高尚的理想，希望用自己的专业帮助更多人。", "Tā yǒu gāoshàng de lǐxiǎng, xīwàng yòng zìjǐ de zhuānyè bāngzhù gèng duō rén.", "Cô ấy có lý tưởng cao đẹp, mong dùng chuyên môn giúp nhiều người hơn."),
    ],
    "辜负|gū fù": [
      usage("我会认真完成这份工作，不辜负大家的信任。", "Wǒ huì rènzhēn wánchéng zhè fèn gōngzuò, bù gūfù dàjiā de xìnrèn.", "Tôi sẽ hoàn thành nghiêm túc công việc này, không phụ lòng tin của mọi người."),
      usage("他辜负了父母的期待，决定重新努力学习。", "Tā gūfù le fùmǔ de qīdài, juédìng chóngxīn nǔlì xuéxí.", "Anh ấy đã phụ sự mong đợi của bố mẹ nên quyết định học hành chăm chỉ lại."),
    ],
    "罕见|hǎn jiàn": [
      usage("这种鸟在北方很罕见，观鸟的人都想拍到它。", "Zhè zhǒng niǎo zài běifāng hěn hǎnjiàn, guānnǎo de rén dōu xiǎng pāi dào tā.", "Loài chim này hiếm thấy ở miền Bắc, người ngắm chim đều muốn chụp được nó."),
      usage("夏天突然下雪非常罕见，新闻很快就报道了。", "Xiàtiān tūrán xià xuě fēicháng hǎnjiàn, xīnwén hěn kuài jiù bàodào le.", "Mùa hè đột nhiên có tuyết là chuyện hiếm, tin tức nhanh chóng đưa tin."),
    ],
    "话筒|huà tǒng": [
      usage("主持人把话筒递给观众，请他分享旅行经历。", "Zhǔchírén bǎ huàtǒng dì gěi guānzhòng, qǐng tā fēnxiǎng lǚxíng jīnglì.", "Người dẫn chương trình đưa micro cho khán giả, mời anh chia sẻ chuyến đi."),
      usage("话筒没有声音，工作人员马上换了一支新的。", "Huàtǒng méiyǒu shēngyīn, gōngzuò rényuán mǎshàng huàn le yì zhī xīn de.", "Micro không có tiếng, nhân viên lập tức đổi chiếc mới."),
    ],
    "基因|jī yīn": [
      usage("科学家研究基因，希望找到治疗这种病的新办法。", "Kēxuéjiā yánjiū jīyīn, xīwàng zhǎodào zhìliáo zhè zhǒng bìng de xīn bànfǎ.", "Các nhà khoa học nghiên cứu gen, mong tìm cách mới chữa căn bệnh này."),
      usage("孩子的眼睛颜色和父母的基因有关。", "Háizi de yǎnjing yánsè hé fùmǔ de jīyīn yǒuguān.", "Màu mắt của trẻ có liên quan đến gen của bố mẹ."),
    ],
    "监视|jiān shì": [
      usage("警察监视着仓库入口，等待嫌疑人出现。", "Jǐngchá jiānshìzhe cāngkù rùkǒu, děngdài xiányírén chūxiàn.", "Cảnh sát theo dõi lối vào nhà kho, chờ nghi phạm xuất hiện."),
      usage("公司不应该随便监视员工的私人生活。", "Gōngsī bù yīnggāi suíbiàn jiānshì yuángōng de sīrén shēnghuó.", "Công ty không nên tùy tiện theo dõi đời sống riêng tư của nhân viên."),
    ],
    "竭尽全力|jié jìn quán lì": [
      usage("救援人员竭尽全力寻找被困在山里的游客。", "Jiùyuán rényuán jiéjìnquánlì xúnzhǎo bèikùn zài shān lǐ de yóukè.", "Nhân viên cứu hộ dốc hết sức tìm du khách bị mắc kẹt trong núi."),
      usage("她竭尽全力准备考试，最后取得了理想的成绩。", "Tā jiéjìnquánlì zhǔnbèi kǎoshì, zuìhòu qǔdé le lǐxiǎng de chéngjì.", "Cô ấy dốc hết sức chuẩn bị kỳ thi và cuối cùng đạt kết quả như ý."),
    ],
    "竞选|jìng xuǎn": [
      usage("他决定竞选学生会主席，先向同学介绍自己的计划。", "Tā juédìng jìngxuǎn xuéshenghuì zhǔxí, xiān xiàng tóngxué jièshào zìjǐ de jìhuà.", "Anh ấy quyết định tranh cử chủ tịch hội học sinh và trình bày kế hoạch trước."),
      usage("两位候选人都在竞选活动中谈到了交通问题。", "Liǎng wèi hòuxuǎnrén dōu zài jìngxuǎn huódòng zhōng tán dào le jiāotōng wèntí.", "Hai ứng cử viên đều nói về vấn đề giao thông trong hoạt động tranh cử."),
    ],
    "看望|kàn wàng": [
      usage("周末我去医院看望住院的叔叔。", "Zhōumò wǒ qù yīyuàn kànwàng zhùyuàn de shūshu.", "Cuối tuần tôi đến bệnh viện thăm chú đang nằm viện."),
      usage("过年时，她带孩子回乡下看望外公外婆。", "Guònián shí, tā dài háizi huí xiāngxià kànwàng wàigōng wàipó.", "Dịp Tết, cô ấy đưa con về quê thăm ông bà ngoại."),
    ],
    "啦|la": [
      usage("天黑啦，我们收拾东西回家吧。", "Tiān hēi la, wǒmen shōushi dōngxi huí jiā ba.", "Trời tối rồi, chúng ta thu dọn đồ về nhà thôi."),
      usage("电影马上开始啦，快把手机关掉。", "Diànyǐng mǎshàng kāishǐ la, kuài bǎ shǒujī guān diào.", "Phim sắp bắt đầu rồi, mau tắt điện thoại đi."),
    ],
    "凌晨|língchén": [
      usage("飞机凌晨两点起飞，我们晚上就到了机场。", "Fēijī língchén liǎng diǎn qǐfēi, wǒmen wǎnshang jiù dào le jīchǎng.", "Máy bay cất cánh lúc hai giờ sáng, chúng tôi đến sân bay từ tối."),
      usage("凌晨的街道很安静，只有清洁工还在工作。", "Língchén de jiēdào hěn ānjìng, zhǐyǒu qīngjiégōng hái zài gōngzuò.", "Đường phố lúc rạng sáng rất yên tĩnh, chỉ có công nhân vệ sinh còn làm việc."),
    ],
    "蔓延|mànyán": [
      usage("大火从仓库蔓延到旁边的房子，消防员马上赶到。", "Dàhuǒ cóng cāngkù mànyán dào pángbiān de fángzi, xiāofángyuán mǎshàng gǎndào.", "Lửa lan từ nhà kho sang căn nhà bên cạnh, lính cứu hỏa lập tức đến."),
      usage("感冒在班里蔓延，老师提醒大家多洗手。", "Gǎnmào zài bān lǐ mànyán, lǎoshī tíxǐng dàjiā duō xǐ shǒu.", "Cảm lạnh lan trong lớp, giáo viên nhắc mọi người rửa tay nhiều hơn."),
    ],
    "抹杀|mǒshā": [
      usage("一个人的小错误不能抹杀他多年工作的成绩。", "Yí ge rén de xiǎo cuòwù bù néng mǒshā tā duō nián gōngzuò de chéngjì.", "Một sai lầm nhỏ không thể xóa bỏ thành tích nhiều năm làm việc của một người."),
      usage("我们不能抹杀老一辈为这座城市做出的贡献。", "Wǒmen bù néng mǒshā lǎo yí bèi wèi zhè zuò chéngshì zuò chū de gòngxiàn.", "Chúng ta không thể phủ nhận những đóng góp của thế hệ trước cho thành phố."),
    ],
    "盆地|péndì": [
      usage("这座城市位于盆地中央，夏天常常比较闷热。", "Zhè zuò chéngshì wèiyú péndì zhōngyāng, xiàtiān chángcháng bǐjiào mēnrè.", "Thành phố này nằm giữa lòng chảo, mùa hè thường khá oi bức."),
      usage("山脉围成一个盆地，河流从中间经过。", "Shānmài wéi chéng yí ge péndì, héliú cóng zhōngjiān jīngguò.", "Dãy núi tạo thành một lòng chảo, con sông chảy qua chính giữa."),
    ],
    "乞丐|qǐgài": [
      usage("那位乞丐坐在车站门口，旁边放着一只空碗。", "Nà wèi qǐgài zuò zài chēzhàn ménkǒu, pángbiān fàngzhe yì zhī kōng wǎn.", "Người ăn xin ấy ngồi trước cửa nhà ga, bên cạnh đặt một chiếc bát rỗng."),
      usage("孩子问妈妈为什么有人会成为乞丐，妈妈耐心地解释。", "Háizi wèn māma wèishénme yǒu rén huì chéngwéi qǐgài, māma nàixīn de jiěshì.", "Đứa trẻ hỏi mẹ vì sao có người trở thành ăn xin, mẹ kiên nhẫn giải thích."),
    ],
    "人工|réngōng": [
      usage("这条河水很浅，附近的人靠人工开挖了小水渠。", "Zhè tiáo héshuǐ hěn qiǎn, fùjìn de rén kào réngōng kāiwā le xiǎo shuǐqú.", "Sông này khá cạn, người dân gần đó dùng sức người đào một con mương nhỏ."),
      usage("人工湖周围种了很多树，晚上常有人来散步。", "Réngōnghú zhōuwéi zhòng le hěn duō shù, wǎnshang cháng yǒu rén lái sànbù.", "Quanh hồ nhân tạo trồng nhiều cây, buổi tối thường có người đến đi dạo."),
    ],
    "摄氏度|shèshìdù": [
      usage("今天最高气温是三十五摄氏度，出门记得带水。", "Jīntiān zuìgāo qìwēn shì sānshíwǔ shèshìdù, chūmén jìde dài shuǐ.", "Nhiệt độ cao nhất hôm nay là 35 độ C, ra ngoài nhớ mang nước."),
      usage("冰箱的温度应该保持在四摄氏度左右。", "Bīngxiāng de wēndù yīnggāi bǎochí zài sì shèshìdù zuǒyòu.", "Nhiệt độ tủ lạnh nên duy trì khoảng bốn độ C."),
    ],
    "时常|shícháng": [
      usage("退休以后，爷爷时常去老朋友家喝茶聊天。", "Tuìxiū yǐhòu, yéye shícháng qù lǎo péngyou jiā hē chá liáotiān.", "Sau khi nghỉ hưu, ông thường đến nhà bạn cũ uống trà trò chuyện."),
      usage("这条路时常堵车，我上班前会先看看地图。", "Zhè tiáo lù shícháng dǔchē, wǒ shàngbān qián huì xiān kànkan dìtú.", "Con đường này thường tắc, trước khi đi làm tôi xem bản đồ trước."),
    ],
    "踏实|tāshi": [
      usage("把工作计划写下来以后，我心里踏实多了。", "Bǎ gōngzuò jìhuà xiě xiàlai yǐhòu, wǒ xīnli tāshi duō le.", "Viết kế hoạch công việc ra xong, tôi thấy yên tâm hơn nhiều."),
      usage("他做事认真踏实，同事愿意把重要任务交给他。", "Tā zuòshì rènzhēn tāshi, tóngshì yuànyì bǎ zhòngyào rènwù jiāo gěi tā.", "Anh ấy làm việc nghiêm túc, vững vàng nên đồng nghiệp tin giao việc quan trọng."),
    ],
    "停泊|tíngbó": [
      usage("渔船停泊在港口，等天气好转再出海。", "Yúchuán tíngbó zài gǎngkǒu, děng tiānqì hǎozhuǎn zài chūhǎi.", "Thuyền cá neo ở cảng, đợi thời tiết tốt lên rồi ra khơi."),
      usage("几艘游艇停泊在湖边，水面上十分安静。", "Jǐ sōu yóutǐng tíngbó zài húbiān, shuǐmiàn shàng shífēn ānjìng.", "Vài du thuyền neo bên hồ, mặt nước vô cùng yên tĩnh."),
    ],
    "挽救|wǎnjiù": [
      usage("医生们尽力挽救伤者的生命，直到救护车到达。", "Yīshēngmen jìnlì wǎnjiù shāngzhě de shēngmìng, zhídào jiùhùchē dàodá.", "Các bác sĩ cố gắng cứu mạng người bị thương cho đến khi xe cứu thương đến."),
      usage("大家一起想办法，终于挽救了这家快要关门的书店。", "Dàjiā yìqǐ xiǎng bànfǎ, zhōngyú wǎnjiù le zhè jiā kuài yào guānmén de shūdiàn.", "Mọi người cùng tìm cách, cuối cùng cứu được hiệu sách sắp đóng cửa."),
    ],
    "无忧无虑|wúyōu wúlǜ": [
      usage("孩子们在乡下无忧无虑地生活，每天都能到田野里玩。", "Háizimen zài xiāngxià wúyōuwúlǜ de shēnghuó, měitiān dōu néng dào tiányě lǐ wán.", "Bọn trẻ sống vô tư ở nông thôn, ngày nào cũng có thể ra đồng chơi."),
      usage("小时候的暑假无忧无虑，我只想着和朋友游泳。", "Xiǎoshíhou de shǔjià wúyōuwúlǜ, wǒ zhǐ xiǎngzhe hé péngyou yóuyǒng.", "Kỳ nghỉ hè hồi nhỏ vô lo vô nghĩ, tôi chỉ nghĩ đến đi bơi với bạn."),
    ],
    "相等|xiāngděng": [
      usage("这两张桌子的长度相等，正好可以并排放在窗边。", "Zhè liǎng zhāng zhuōzi de chángdù xiāngděng, zhènghǎo kěyǐ bìngpái fàng zài chuāngbiān.", "Chiều dài hai chiếc bàn bằng nhau, vừa khéo kê cạnh cửa sổ."),
      usage("比赛结束时双方得分相等，只能再加赛一轮。", "Bǐsài jiéshù shí shuāngfāng défēn xiāngděng, zhǐ néng zài jiāsài yì lún.", "Kết thúc trận đấu, điểm hai bên bằng nhau nên phải đấu thêm một hiệp."),
    ],
    "兴隆|xīnglóng": [
      usage("这条街的生意很兴隆，几家饭店都要排队。", "Zhè tiáo jiē de shēngyi hěn xīnglóng, jǐ jiā fàndiàn dōu yào páiduì.", "Việc kinh doanh trên phố này thịnh vượng, vài nhà hàng đều phải xếp hàng."),
      usage("祝你新店开张，生意兴隆，天天有客人。", "Zhù nǐ xīn diàn kāizhāng, shēngyi xīnglóng, tiāntiān yǒu kèrén.", "Chúc cửa hàng mới khai trương làm ăn thịnh vượng, ngày nào cũng đông khách."),
    ],
    "压岁钱|yāsuìqián": [
      usage("春节收到压岁钱后，妹妹把一半存进了银行。", "Chūnjié shōudào yāsuìqián hòu, mèimei bǎ yí bàn cún jìn le yínháng.", "Sau khi nhận tiền lì xì dịp Tết, em gái gửi một nửa vào ngân hàng."),
      usage("爷爷把压岁钱放进红包，送给每个孙子孙女。", "Yéye bǎ yāsuìqián fàng jìn hóngbāo, sòng gěi měi ge sūnzi sūnnǚ.", "Ông bỏ tiền mừng tuổi vào bao đỏ tặng từng cháu trai cháu gái."),
    ],
    "一举两得|yījǔ liǎngdé": [
      usage("骑车去上班既能锻炼身体又能省钱，真是一举两得。", "Qí chē qù shàngbān jì néng duànliàn shēntǐ yòu néng shěngqián, zhēn shì yījǔliǎngdé.", "Đạp xe đi làm vừa rèn luyện sức khỏe vừa tiết kiệm tiền, đúng là một công đôi việc."),
      usage("她把旧衣服改成购物袋，一举两得，还减少了浪费。", "Tā bǎ jiù yīfu gǎi chéng gòuwùdài, yījǔliǎngdé, hái jiǎnshǎo le làngfèi.", "Cô ấy sửa quần áo cũ thành túi mua sắm, một công đôi việc lại giảm lãng phí."),
    ],
    "拥有|yōngyǒu": [
      usage("这家小店拥有一百多年的历史，墙上挂着老照片。", "Zhè jiā xiǎodiàn yōngyǒu yì bǎi duō nián de lìshǐ, qiáng shàng guàzhe lǎo zhàopiàn.", "Cửa hàng nhỏ này có lịch sử hơn một trăm năm, trên tường treo ảnh cũ."),
      usage("她拥有丰富的教学经验，学生都喜欢上她的课。", "Tā yōngyǒu fēngfù de jiàoxué jīngyàn, xuésheng dōu xǐhuan shàng tā de kè.", "Cô ấy có kinh nghiệm giảng dạy phong phú, học sinh đều thích giờ học của cô."),
    ],
    "岳父|yuèfù": [
      usage("周末他陪岳父去医院复查，下午才回家。", "Zhōumò tā péi yuèfù qù yīyuàn fùchá, xiàwǔ cái huí jiā.", "Cuối tuần anh ấy đi cùng bố vợ tái khám, chiều mới về nhà."),
      usage("岳父喜欢钓鱼，每次出门都会带上旧鱼竿。", "Yuèfù xǐhuan diàoyú, měi cì chūmén dōu huì dài shàng jiù yúgān.", "Bố vợ thích câu cá, mỗi lần ra ngoài đều mang cần câu cũ."),
    ],
    "占据|zhànjù": [
      usage("新沙发占据了客厅的大半空间，房间显得有点儿小。", "Xīn shāfā zhànjù le kètīng de dàbàn kōngjiān, fángjiān xiǎnde yǒudiǎnr xiǎo.", "Ghế sofa mới chiếm quá nửa phòng khách, khiến căn phòng hơi nhỏ."),
      usage("这家公司的产品占据了本地市场的重要位置。", "Zhè jiā gōngsī de chǎnpǐn zhànjù le běndì shìchǎng de zhòngyào wèizhi.", "Sản phẩm của công ty này chiếm vị trí quan trọng ở thị trường địa phương."),
    ],
    "正当|zhèngdāng": [
      usage("正当我们准备出发时，外面突然下起了大雨。", "Zhèngdāng wǒmen zhǔnbèi chūfā shí, wàimiàn tūrán xià qǐ le dàyǔ.", "Đúng lúc chúng tôi chuẩn bị đi thì bên ngoài đột nhiên mưa lớn."),
      usage("他用正当的方式竞争，从不散布对手的谣言。", "Tā yòng zhèngdàng de fāngshì jìngzhēng, cóng bù sànbù duìshǒu de yáoyán.", "Anh ấy cạnh tranh bằng cách chính đáng, không bao giờ tung tin đồn về đối thủ."),
    ],
    "中央|zhōngyāng": [
      usage("广场中央有一座喷泉，晚上会亮起彩灯。", "Guǎngchǎng zhōngyāng yǒu yí zuò pēnquán, wǎnshang huì liàng qǐ cǎidēng.", "Giữa quảng trường có đài phun nước, tối đến đèn màu sẽ sáng."),
      usage("这家公司的中央厨房每天给十几家分店准备食物。", "Zhè jiā gōngsī de zhōngyāng chúfáng měitiān gěi shí jǐ jiā fēndiàn zhǔnbèi shíwù.", "Bếp trung tâm của công ty này chuẩn bị thức ăn cho hơn mười chi nhánh mỗi ngày."),
    ],
    "庄重|zhuāngzhòng": [
      usage("毕业典礼的气氛庄重，学生们认真听校长讲话。", "Bìyè diǎnlǐ de qìfēn zhuāngzhòng, xuéshengmen rènzhēn tīng xiàozhǎng jiǎnghuà.", "Không khí lễ tốt nghiệp trang trọng, học sinh chăm chú nghe hiệu trưởng phát biểu."),
      usage("他穿着庄重的深色西装去参加纪念仪式。", "Tā chuānzhe zhuāngzhòng de shēnsè xīzhuāng qù cānjiā jìniàn yíshì.", "Anh ấy mặc bộ vest tối màu trang trọng dự lễ tưởng niệm."),
    ],
    "作风|zuòfēng": [
      usage("经理工作作风严谨，文件里的小错误也会指出来。", "Jīnglǐ gōngzuò zuòfēng yánjǐn, wénjiàn lǐ de xiǎo cuòwù yě huì zhǐ chūlai.", "Phong cách làm việc của quản lý nghiêm cẩn, lỗi nhỏ trong tài liệu cũng được chỉ ra."),
      usage("她保持朴素的生活作风，不喜欢买不需要的东西。", "Tā bǎochí pǔsù de shēnghuó zuòfēng, bù xǐhuan mǎi bù xūyào de dōngxi.", "Cô ấy giữ lối sống giản dị, không thích mua đồ không cần thiết."),
    ],
  },
};
