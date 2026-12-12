import type { VocabularyExample } from "./data";

const usage = (hanzi: string, pinyin: string, meaning: string): VocabularyExample => ({
  hanzi, pinyin, meaning, kind: "usage", sourceKind: "app-authored"
});

export const standardHskCourseLevel6Lessons18to19Examples: Record<number, Record<string, VocabularyExample[]>> = {
  18: {
    "神奇|shénqí": [
      usage("这株丝瓜长得很神奇，藤上竟然结了二十多个果实。", "Zhè zhū sīguā zhǎng de hěn shénqí, téng shàng jìngrán jié le èrshí duō ge guǒshí.", "Cây mướp này phát triển kỳ diệu, trên dây lại kết hơn hai mươi quả."),
      usage("孩子觉得指南针很神奇，转动盒子后指针仍然朝北。", "Háizi juéde zhǐnánzhēn hěn shénqí, zhuǎndòng hézi hòu zhǐzhēn réngrán cháo běi.", "Đứa trẻ thấy la bàn thật kỳ diệu: xoay hộp rồi kim vẫn chỉ về hướng bắc."),
    ],
    "粒|lì": [
      usage("她每天早上只吃一粒维生素，记得按说明服用。", "Tā měitiān zǎoshang zhǐ chī yí lì wéishēngsù, jìde àn shuōmíng fúyòng.", "Mỗi sáng cô chỉ uống một viên vitamin, nhớ dùng theo hướng dẫn."),
      usage("一粒种子落进土里，几周后就长出了嫩芽。", "Yí lì zhǒngzi luò jìn tǔ lǐ, jǐ zhōu hòu jiù zhǎng chū le nènyá.", "Một hạt giống rơi vào đất, vài tuần sau đã mọc mầm non."),
    ],
    "土壤|tǔrǎng": [
      usage("这片土壤含水量太低，种菜前要先松土。", "Zhè piàn tǔrǎng hán shuǐliàng tài dī, zhòng cài qián yào xiān sōngtǔ.", "Đất ở khu này quá ít nước, trước khi trồng rau cần xới đất."),
      usage("落叶慢慢腐烂，为林地土壤补充了养分。", "Luòyè mànmàn fǔlàn, wèi líndì tǔrǎng bǔchōng le yǎngfèn.", "Lá rụng dần phân hủy, bổ sung chất dinh dưỡng cho đất rừng."),
    ],
    "肥沃|féi wò": [
      usage("河水每年带来泥沙，使两岸的土地变得肥沃。", "Héshuǐ měinián dàilái níshā, shǐ liǎng'àn de tǔdì biàn de féiwò.", "Mỗi năm nước sông mang phù sa đến, làm đất hai bên bờ thêm màu mỡ."),
      usage("农场主不想浪费肥沃的田地，决定种上耐旱的蔬菜。", "Nóngchǎngzhǔ bù xiǎng làngfèi féiwò de tiándì, juédìng zhòng shàng nàihàn de shūcài.", "Chủ nông trại không muốn phí đất màu mỡ nên quyết định trồng rau chịu hạn."),
    ],
    "滋润|zī rùn": [
      usage("春雨滋润了干裂的田地，农民赶紧开始播种。", "Chūnyǔ zīrùn le gānliè de tiándì, nóngmín gǎnjǐn kāishǐ bōzhǒng.", "Mưa xuân làm ẩm những thửa ruộng nứt nẻ, nông dân vội bắt đầu gieo hạt."),
      usage("她每天涂护手霜，让干燥的皮肤保持滋润。", "Tā měitiān tú hùshǒushuāng, ràng gānzào de pífū bǎochí zīrùn.", "Cô bôi kem dưỡng tay mỗi ngày để da khô luôn được mềm ẩm."),
    ],
    "照耀|zhàoyào": [
      usage("清晨的阳光照耀着山坡，露珠闪闪发亮。", "Qīngchén de yángguāng zhàoyào zhe shānpō, lùzhū shǎnshǎn fāliàng.", "Nắng sớm chiếu rọi sườn đồi, những giọt sương lấp lánh."),
      usage("灯塔的光照耀海面，为夜航的船只指路。", "Dēngtǎ de guāng zhàoyào hǎimiàn, wèi yèháng de chuánzhī zhǐlù.", "Ánh đèn hải đăng chiếu sáng mặt biển, chỉ đường cho tàu đi đêm."),
    ],
    "愣|lèng": [
      usage("听到自己中了奖，他愣了几秒才想起接过奖状。", "Tīngdào zìjǐ zhòng le jiǎng, tā lèng le jǐ miǎo cái xiǎngqǐ jiē guò jiǎngzhuàng.", "Nghe mình trúng giải, anh sững người vài giây rồi mới nhớ nhận giấy khen."),
      usage("门突然被风吹开，屋里的人都愣住了。", "Mén tūrán bèi fēng chuī kāi, wū lǐ de rén dōu lèng zhù le.", "Cửa bất ngờ bị gió thổi bật mở, mọi người trong phòng đều sững lại."),
    ],
    "拔苗助长|bá miáo zhù zhǎng": [
      usage("孩子学琴要一步一步来，逼他每天练六小时反而是拔苗助长。", "Háizi xué qín yào yí bù yí bù lái, bī tā měitiān liàn liù xiǎoshí fǎn'ér shì bámiáozhùzhǎng.", "Trẻ học đàn cần tiến từng bước; ép luyện sáu tiếng mỗi ngày lại thành đốt cháy giai đoạn."),
      usage("种菜不能因为盼着早收成就多施肥，那样做是拔苗助长。", "Zhòng cài bù néng yīnwèi pànzhe zǎo shōuchéng jiù duō shīféi, nàyàng zuò shì bámiáozhùzhǎng.", "Trồng rau không nên bón thật nhiều phân chỉ vì mong thu hoạch sớm; làm vậy là nóng vội phản tác dụng."),
    ],
    "疲倦|píjuàn": [
      usage("长途开车后他十分疲倦，决定在服务区休息一会儿。", "Chángtú kāichē hòu tā shífēn píjuàn, juédìng zài fúwùqū xiūxi yíhuìr.", "Lái xe đường dài xong anh rất mệt, quyết định nghỉ một lát ở trạm dừng."),
      usage("她脸上带着疲倦的神情，昨晚显然没有睡好。", "Tā liǎn shàng dàizhe píjuàn de shénqíng, zuówǎn xiǎnrán méiyǒu shuì hǎo.", "Gương mặt cô lộ vẻ mệt mỏi, tối qua rõ ràng cô ngủ không ngon."),
    ],
    "茎|jīng": [
      usage("园丁剪掉枯黄的叶子时，小心没有碰断丝瓜的茎。", "Yuándīng jiǎn diào kūhuáng de yèzi shí, xiǎoxīn méiyǒu pèng duàn sīguā de jīng.", "Khi tỉa lá úa, người làm vườn cẩn thận không làm gãy thân dây mướp."),
      usage("雨水顺着玉米的茎流到根部，滋养了整株植物。", "Yǔshuǐ shùnzhe yùmǐ de jīng liú dào gēnbù, zīyǎng le zhěng zhū zhíwù.", "Nước mưa chảy dọc thân cây ngô xuống rễ, nuôi dưỡng cả cây."),
    ],
    "幢|zhuàng": [
      usage("街角那幢旧楼正在加固，施工期间请绕道通行。", "Jiējiǎo nà zhuàng jiù lóu zhèngzài jiāgù, shīgōng qījiān qǐng ràodào tōngxíng.", "Tòa nhà cũ ở góc phố đang được gia cố, vui lòng đi đường vòng trong thời gian thi công."),
      usage("村口新盖了两幢房子，外墙还没有刷完。", "Cūnkǒu xīn gài le liǎng zhuàng fángzi, wàiqiáng hái méiyǒu shuā wán.", "Ở đầu làng mới xây hai căn nhà, tường ngoài vẫn chưa sơn xong."),
    ],
    "陡峭|dǒu qiào": [
      usage("通往山顶的小路十分陡峭，游客最好穿防滑鞋。", "Tōngwǎng shāndǐng de xiǎolù shífēn dǒuqiào, yóukè zuìhǎo chuān fánghuáxié.", "Đường nhỏ lên đỉnh núi rất dốc đứng, du khách tốt nhất nên đi giày chống trượt."),
      usage("陡峭的岩壁上没有树木，只有几丛耐旱的草。", "Dǒuqiào de yánbì shàng méiyǒu shùmù, zhǐyǒu jǐ cóng nàihàn de cǎo.", "Trên vách đá dựng đứng không có cây, chỉ có vài bụi cỏ chịu hạn."),
    ],
    "挺拔|tǐngbá": [
      usage("几棵挺拔的松树立在山脊上，远远就能看见。", "Jǐ kē tǐngbá de sōngshù lì zài shānjǐ shàng, yuǎnyuǎn jiù néng kànjiàn.", "Vài cây thông cao thẳng đứng trên sống núi, từ xa đã nhìn thấy."),
      usage("他身材挺拔，穿上制服后显得格外精神。", "Tā shēncái tǐngbá, chuān shàng zhìfú hòu xiǎnde géwài jīngshén.", "Anh có vóc dáng cao ráo, mặc đồng phục vào trông đặc biệt nhanh nhẹn."),
    ],
    "茂盛|màoshèng": [
      usage("雨季过后，院墙边的藤蔓长得十分茂盛。", "Yǔjì guò hòu, yuànqiáng biān de téngmàn zhǎng de shífēn màoshèng.", "Sau mùa mưa, dây leo cạnh tường sân mọc rất um tùm."),
      usage("这片森林植被茂盛，许多鸟类都在这里筑巢。", "Zhè piàn sēnlín zhíbèi màoshèng, xǔduō niǎolèi dōu zài zhèlǐ zhùcháo.", "Thảm thực vật trong khu rừng này tươi tốt, nhiều loài chim làm tổ ở đây."),
    ],
    "覆盖|fù gài": [
      usage("夜里下了雪，屋顶和田野都覆盖着一层白色。", "Yèlǐ xià le xuě, wūdǐng hé tiányě dōu fùgài zhe yì céng báisè.", "Đêm qua tuyết rơi, mái nhà và cánh đồng đều phủ một lớp trắng."),
      usage("这本手册覆盖了从播种到收获的各个步骤。", "Zhè běn shǒucè fùgài le cóng bōzhǒng dào shōuhuò de gè ge bùzhòu.", "Cuốn sổ tay này bao quát mọi bước từ gieo hạt đến thu hoạch."),
    ],
    "水泥|shuǐní": [
      usage("工人把水泥和沙子搅匀，再用来修补院墙。", "Gōngrén bǎ shuǐní hé shāzi jiǎo yún, zài yòng lái xiūbǔ yuànqiáng.", "Công nhân trộn đều xi măng với cát rồi dùng để sửa tường sân."),
      usage("水泥地还没有干，大家先别把自行车推过去。", "Shuǐní dì hái méiyǒu gān, dàjiā xiān bié bǎ zìxíngchē tuī guòqu.", "Nền xi măng còn chưa khô, mọi người khoan đẩy xe đạp qua."),
    ],
    "搜索|sōu suǒ": [
      usage("警察在河边搜索了几个小时，终于找到了丢失的背包。", "Jǐngchá zài hébiān sōusuǒ le jǐ ge xiǎoshí, zhōngyú zhǎodào le diūshī de bēibāo.", "Cảnh sát tìm kiếm bên bờ sông vài tiếng và cuối cùng tìm được chiếc ba lô bị mất."),
      usage("我在网上搜索种植丝瓜的方法，找到了一份详细指南。", "Wǒ zài wǎngshàng sōusuǒ zhòngzhí sīguā de fāngfǎ, zhǎodào le yí fèn xiángxì zhǐnán.", "Tôi tìm trên mạng cách trồng mướp và tìm được một hướng dẫn chi tiết."),
    ],
    "斑纹|bān wén": [
      usage("这只老虎身上的斑纹很清楚，远看像一条条黑色的带子。", "Zhè zhī lǎohǔ shēnshang de bānwén hěn qīngchu, yuǎn kàn xiàng yì tiáo tiáo hēisè de dàizi.", "Vằn trên mình con hổ này rất rõ, nhìn xa giống những dải màu đen."),
      usage("科学家拍下了贝壳表面的斑纹，用来比较不同种类。", "Kēxuéjiā pāi xià le bèiké biǎomiàn de bānwén, yòng lái bǐjiào bù tóng zhǒnglèi.", "Nhà khoa học chụp hoa văn trên vỏ sò để so sánh các loài khác nhau."),
    ],
    "播种|bō zhǒng": [
      usage("天气转暖后，村民开始在田里播种玉米。", "Tiānqì zhuǎn nuǎn hòu, cūnmín kāishǐ zài tián lǐ bōzhǒng yùmǐ.", "Trời ấm lên, dân làng bắt đầu gieo ngô trên ruộng."),
      usage("播种以前先把种子挑一遍，坏的就不要放进土里。", "Bōzhǒng yǐqián xiān bǎ zhǒngzi tiāo yí biàn, huài de jiù bú yào fàng jìn tǔ lǐ.", "Trước khi gieo hãy lựa hạt giống một lượt, bỏ hạt hỏng ra."),
    ],
    "仓促|cāng cù": [
      usage("时间太仓促，他只来得及把重要文件装进包里。", "Shíjiān tài cāngcù, tā zhǐ lái de jí bǎ zhòngyào wénjiàn zhuāng jìn bāo lǐ.", "Thời gian quá gấp, anh chỉ kịp cho tài liệu quan trọng vào túi."),
      usage("仓促作出的决定容易漏掉细节，最好再核对一次。", "Cāngcù zuò chū de juédìng róngyì lòudiào xìjié, zuìhǎo zài héduì yí cì.", "Quyết định vội vàng dễ bỏ sót chi tiết, tốt nhất nên kiểm tra lại."),
    ],
    "橙|chéng": [
      usage("她挑了一条橙色围巾，配上灰外套显得很亮眼。", "Tā tiāo le yì tiáo chéngsè wéijīn, pèi shàng huī wàitào xiǎnde hěn liàngyǎn.", "Cô chọn một chiếc khăn màu cam, phối với áo khoác xám trông rất nổi bật."),
      usage("夕阳把云朵染成橙色，海面也跟着亮了起来。", "Xīyáng bǎ yúnduǒ rǎn chéng chéngsè, hǎimiàn yě gēnzhe liàng le qǐlai.", "Mặt trời lặn nhuộm mây thành màu cam, mặt biển cũng sáng lên theo."),
    ],
    "床单|chuáng dān": [
      usage("天气晴朗，妈妈把洗好的床单晾在阳台上。", "Tiānqì qínglǎng, māma bǎ xǐ hǎo de chuángdān liàng zài yángtái shàng.", "Trời nắng đẹp, mẹ phơi ga trải giường đã giặt ngoài ban công."),
      usage("这家旅馆每天更换床单，房间闻起来很干净。", "Zhè jiā lǚguǎn měitiān gēnghuàn chuángdān, fángjiān wén qǐlai hěn gānjìng.", "Nhà nghỉ này thay ga giường mỗi ngày nên phòng có mùi sạch sẽ."),
    ],
    "当选|dāng xuǎn": [
      usage("她当选班长后，先征求同学们对活动的意见。", "Tā dāngxuǎn bānzhǎng hòu, xiān zhēngqiú tóngxuémen duì huódòng de yìjiàn.", "Sau khi được bầu làm lớp trưởng, cô hỏi ý kiến các bạn về hoạt động trước."),
      usage("这位医生当选协会会长，大家期待他推动更多公益项目。", "Zhè wèi yīshēng dāngxuǎn xiéhuì huìzhǎng, dàjiā qīdài tā tuīdòng gèng duō gōngyì xiàngmù.", "Vị bác sĩ này được bầu làm chủ tịch hiệp hội; mọi người mong ông thúc đẩy thêm dự án cộng đồng."),
    ],
    "东道主|dōng dào zhǔ": [
      usage("作为东道主，学校安排了学生带来宾参观校园。", "Zuòwéi dōngdàozhǔ, xuéxiào ānpái le xuésheng dài láibīn cānguān xiàoyuán.", "Với tư cách chủ nhà, trường sắp xếp học sinh dẫn khách tham quan khuôn viên."),
      usage("这届运动会的东道主准备了接驳车，方便观众往返场馆。", "Zhè jiè yùndònghuì de dōngdàozhǔ zhǔnbèi le jiēbó chē, fāngbiàn guānzhòng wǎngfǎn chǎngguǎn.", "Chủ nhà của kỳ đại hội thể thao này chuẩn bị xe đưa đón để khán giả đi lại giữa các địa điểm."),
    ],
    "恩怨|ēn yuàn": [
      usage("兄弟俩把多年的恩怨说开了，终于愿意一起经营父亲留下的店。", "Xiōngdì liǎ bǎ duōnián de ēnyuàn shuō kāi le, zhōngyú yuànyì yìqǐ jīngyíng fùqīn liúxià de diàn.", "Hai anh em nói rõ ân oán nhiều năm và cuối cùng sẵn lòng cùng quản lý cửa hàng cha để lại."),
      usage("这部小说围绕两家人的恩怨展开，结局却出人意料地温暖。", "Zhè bù xiǎoshuō wéirào liǎng jiā rén de ēnyuàn zhǎnkāi, jiéjú què chūrényìliào de wēnnuǎn.", "Tiểu thuyết xoay quanh ân oán hai gia đình, nhưng kết thúc ấm áp ngoài dự đoán."),
    ],
    "放手|fàng shǒu": [
      usage("孩子已经会自己系鞋带了，父母可以慢慢放手。", "Háizi yǐjīng huì zìjǐ jì xiédài le, fùmǔ kěyǐ mànmàn fàngshǒu.", "Đứa trẻ đã biết tự buộc dây giày, cha mẹ có thể từ từ để con tự làm."),
      usage("她放手让年轻同事负责项目，自己只在关键时刻提供建议。", "Tā fàngshǒu ràng niánqīng tóngshì fùzé xiàngmù, zìjǐ zhǐ zài guānjiàn shíkè tígōng jiànyì.", "Cô giao dự án cho đồng nghiệp trẻ tự phụ trách, chỉ góp ý vào lúc then chốt."),
    ],
    "俘虏|fú lǔ": [
      usage("战争结束后，双方交换了俘虏，并允许他们回家。", "Zhànzhēng jiéshù hòu, shuāngfāng jiāohuàn le fúlǔ, bìng yǔnxǔ tāmen huí jiā.", "Sau khi chiến tranh kết thúc, hai bên trao đổi tù binh và cho họ về nhà."),
      usage("电影里的士兵拒绝伤害俘虏，坚持按照规定对待他们。", "Diànyǐng lǐ de shìbīng jùjué shānghài fúlǔ, jiānchí ànzhào guīdìng duìdài tāmen.", "Người lính trong phim từ chối làm hại tù binh và kiên trì đối xử với họ theo quy định."),
    ],
    "搁|gē": [
      usage("请把刚洗好的杯子搁在架子上，等它们晾干。", "Qǐng bǎ gāng xǐ hǎo de bēizi gē zài jiàzi shàng, děng tāmen liàng gān.", "Hãy đặt những chiếc cốc vừa rửa lên giá và chờ khô."),
      usage("这件事先搁一搁，咱们把眼前的急事处理完再说。", "Zhè jiàn shì xiān gē yi gē, zánmen bǎ yǎnqián de jíshì chǔlǐ wán zài shuō.", "Việc này tạm gác lại, ta giải quyết xong việc khẩn cấp trước mắt rồi tính."),
    ],
    "股份|gǔ fèn": [
      usage("她把自己的一部分股份转给了长期合作的伙伴。", "Tā bǎ zìjǐ de yí bùfen gǔfèn zhuǎn gěi le chángqī hézuò de huǒbàn.", "Cô chuyển một phần cổ phần của mình cho đối tác lâu năm."),
      usage("员工可以按规定购买公司股份，分享企业发展的成果。", "Yuángōng kěyǐ àn guīdìng gòumǎi gōngsī gǔfèn, fēnxiǎng qǐyè fāzhǎn de chéngguǒ.", "Nhân viên có thể mua cổ phần công ty theo quy định và chia sẻ thành quả phát triển."),
    ],
    "航行|háng xíng": [
      usage("大雾中船只减慢速度，在海岸附近安全航行。", "Dàwù zhōng chuánzhī jiǎnmàn sùdù, zài hǎi'àn fùjìn ānquán hángxíng.", "Trong sương mù dày, tàu giảm tốc độ và đi an toàn gần bờ biển."),
      usage("这艘科考船将在南极海域航行两个月。", "Zhè sōu kēkǎochuán jiàng zài Nánjí hǎiyù hángxíng liǎng ge yuè.", "Con tàu nghiên cứu này sẽ hoạt động trên vùng biển Nam Cực trong hai tháng."),
    ],
    "还原|huán yuán": [
      usage("修复师根据旧照片还原了这座花园最初的样子。", "Xiūfùshī gēnjù jiù zhàopiàn huányuán le zhè zuò huāyuán zuìchū de yàngzi.", "Chuyên gia phục chế dựa vào ảnh cũ để khôi phục diện mạo ban đầu của khu vườn."),
      usage("警方把现场的经过还原出来，帮助大家弄清事故原因。", "Jǐngfāng bǎ xiànchǎng de jīngguò huányuán chūlai, bāngzhù dàjiā nòng qīng shìgù yuányīn.", "Cảnh sát dựng lại diễn biến tại hiện trường, giúp mọi người làm rõ nguyên nhân vụ việc."),
    ],
    "疾病|jí bìng": [
      usage("医生提醒老人按时服药，控制疾病的发展。", "Yīshēng tíxǐng lǎorén ànshí fúyào, kòngzhì jíbìng de fāzhǎn.", "Bác sĩ nhắc người cao tuổi uống thuốc đúng giờ để kiểm soát bệnh tiến triển."),
      usage("长期缺少睡眠可能增加患上某些疾病的风险。", "Chángqī quēshǎo shuìmián kěnéng zēngjiā huàn shàng mǒu xiē jíbìng de fēngxiǎn.", "Thiếu ngủ lâu dài có thể làm tăng nguy cơ mắc một số bệnh."),
    ],
    "简陋|jiǎn lòu": [
      usage("救援队暂时住在简陋的帐篷里，白天继续搜寻失踪者。", "Jiùyuánduì zànshí zhù zài jiǎnlòu de zhàngpeng lǐ, báitiān jìxù sōuxún shīzōngzhě.", "Đội cứu hộ tạm ở trong những chiếc lều sơ sài, ban ngày tiếp tục tìm người mất tích."),
      usage("这间简陋的小屋没有自来水，村民每天去井边打水。", "Zhè jiān jiǎnlòu de xiǎowū méiyǒu zìláishuǐ, cūnmín měitiān qù jǐngbiān dǎ shuǐ.", "Căn nhà nhỏ sơ sài này không có nước máy, dân làng mỗi ngày ra giếng gánh nước."),
    ],
    "解剖|jiě pōu": [
      usage("医学生在老师指导下观察解剖模型，学习人体结构。", "Yīxuéshēng zài lǎoshī zhǐdǎo xià guānchá jiěpōu móxíng, xuéxí réntǐ jiégòu.", "Sinh viên y quan sát mô hình giải phẫu dưới sự hướng dẫn của giảng viên để học cấu trúc cơ thể."),
      usage("法医通过解剖检查寻找死因，报告必须写得准确。", "Fǎyī tōngguò jiěpōu jiǎnchá xúnzhǎo sǐyīn, bàogào bìxū xiě de zhǔnquè.", "Pháp y tìm nguyên nhân tử vong qua khám nghiệm giải phẫu, báo cáo phải chính xác."),
    ],
    "颗粒|kē lì": [
      usage("这种肥料颗粒很细，撒在土里以后容易溶解。", "Zhè zhǒng féiliào kēlì hěn xì, sā zài tǔ lǐ yǐhòu róngyì róngjiě.", "Loại phân bón này có hạt nhỏ, rắc vào đất rồi dễ tan."),
      usage("瓶底还剩几颗粒盐，摇一摇就能倒出来。", "Píngdǐ hái shèng jǐ kē lì yán, yáo yi yáo jiù néng dào chūlai.", "Dưới đáy lọ còn vài hạt muối, lắc một chút là đổ ra được."),
    ],
    "朗读|lǎng dú": [
      usage("老师请他朗读课文，大家跟着注意每个词的声调。", "Lǎoshī qǐng tā lǎngdú kèwén, dàjiā gēnzhe zhùyì měi ge cí de shēngdiào.", "Giáo viên mời cậu đọc to bài khóa, cả lớp chú ý thanh điệu từng từ."),
      usage("她每天朗读十分钟中文新闻，练习发音和语速。", "Tā měitiān lǎngdú shí fēnzhōng Zhōngwén xīnwén, liànxí fāyīn hé yǔsù.", "Mỗi ngày cô đọc to tin tức tiếng Trung mười phút để luyện phát âm và tốc độ nói."),
    ],
    "领土|lǐngtǔ": [
      usage("地图清楚标出了这个国家的领土和周边海域。", "Dìtú qīngchu biāo chū le zhège guójiā de lǐngtǔ hé zhōubiān hǎiyù.", "Bản đồ đánh dấu rõ lãnh thổ và vùng biển xung quanh của quốc gia này."),
      usage("双方经过谈判，确认了边界附近各自的领土范围。", "Shuāngfāng jīngguò tánpàn, quèrèn le biānjiè fùjìn gèzì de lǐngtǔ fànwéi.", "Hai bên đàm phán và xác nhận phạm vi lãnh thổ của mỗi bên gần biên giới."),
    ],
    "枚|méi": [
      usage("他从抽屉里找出一枚旧硬币，拿给孩子看。", "Tā cóng chōuti lǐ zhǎo chū yì méi jiù yìngbì, ná gěi háizi kàn.", "Anh tìm thấy một đồng xu cũ trong ngăn kéo và đưa cho đứa trẻ xem."),
      usage("树枝上挂着一枚红色果子，鸟儿很快就飞来啄食。", "Shùzhī shàng guàzhe yì méi hóngsè guǒzi, niǎor hěn kuài jiù fēi lái zhuóshí.", "Trên cành treo một quả đỏ, chim nhanh chóng bay đến mổ ăn."),
    ],
    "脾气|píqi": [
      usage("他脾气急，说完重话后常常马上向同事道歉。", "Tā píqi jí, shuō wán zhòng huà hòu chángcháng mǎshàng xiàng tóngshì dàoqiàn.", "Anh nóng tính, thường lập tức xin lỗi đồng nghiệp sau khi lỡ lời nặng."),
      usage("这只猫脾气很温和，孩子摸它的背也不躲开。", "Zhè zhī māo píqi hěn wēnhé, háizi mō tā de bèi yě bù duǒkāi.", "Con mèo này hiền tính, trẻ vuốt lưng nó cũng không tránh đi."),
    ],
    "气概|qìgài": [
      usage("他主动承担最危险的任务，表现出军人的气概。", "Tā zhǔdòng chéngdān zuì wēixiǎn de rènwu, biǎoxiàn chū jūnrén de qìgài.", "Anh chủ động nhận nhiệm vụ nguy hiểm nhất, thể hiện khí phách người lính."),
      usage("面对失败，她没有抱怨，而是拿出迎接挑战的气概。", "Miànduì shībài, tā méiyǒu bàoyuàn, ér shì ná chū yíngjiē tiǎozhàn de qìgài.", "Đối mặt thất bại, cô không than phiền mà thể hiện khí phách đón nhận thử thách."),
    ],
    "清真|qīngzhēn": [
      usage("这家清真餐馆不卖猪肉，菜单上也标明了食材来源。", "Zhè jiā qīngzhēn cānguǎn bú mài zhūròu, càidān shàng yě biāomíng le shícái láiyuán.", "Nhà hàng halal này không bán thịt lợn, thực đơn cũng ghi rõ nguồn nguyên liệu."),
      usage("旅行团提前安排了清真食品，照顾穆斯林旅客的饮食习惯。", "Lǚxíngtuán tíqián ānpái le qīngzhēn shípǐn, zhàogù Mùsīlín lǚkè de yǐnshí xíguàn.", "Đoàn du lịch chuẩn bị trước thực phẩm halal để phù hợp thói quen ăn uống của khách Hồi giáo."),
    ],
    "人性|rénxìng": [
      usage("这部电影展现了战争中普通人的恐惧与人性。", "Zhè bù diànyǐng zhǎnxiàn le zhànzhēng zhōng pǔtōng rén de kǒngjù yǔ rénxìng.", "Bộ phim khắc họa nỗi sợ và nhân tính của người thường trong chiến tranh."),
      usage("危急时陌生人伸手相助，让我们看见了人性温暖的一面。", "Wēijí shí mòshēngrén shēnshǒu xiāngzhù, ràng wǒmen kànjiàn le rénxìng wēnnuǎn de yí miàn.", "Lúc nguy cấp, người lạ giúp đỡ khiến chúng ta thấy mặt ấm áp của bản tính con người."),
    ],
    "深沉|shēnchén": [
      usage("他用深沉的声音讲起父亲年轻时的经历。", "Tā yòng shēnchén de shēngyīn jiǎng qǐ fùqīn niánqīng shí de jīnglì.", "Anh kể chuyện thời trẻ của cha bằng giọng trầm lắng."),
      usage("这首歌旋律深沉，听完以后让人久久不能平静。", "Zhè shǒu gē xuánlǜ shēnchén, tīng wán yǐhòu ràng rén jiǔjiǔ bù néng píngjìng.", "Giai điệu bài hát trầm sâu, nghe xong khiến người ta lâu vẫn chưa bình tâm."),
    ],
    "实事求是|shíshìqiúshì": [
      usage("写调查报告要实事求是，不能为了好看而修改数据。", "Xiě diàochá bàogào yào shíshìqiúshì, bù néng wèile hǎokàn ér xiūgǎi shùjù.", "Viết báo cáo khảo sát phải tôn trọng sự thật, không được sửa số liệu cho đẹp."),
      usage("他实事求是地承认了工作中的疏忽，并提出了改进办法。", "Tā shíshìqiúshì de chéngrèn le gōngzuò zhōng de shūhu, bìng tíchū le gǎijìn bànfǎ.", "Anh thẳng thắn thừa nhận sơ suất trong công việc và đề xuất cách cải thiện."),
    ],
    "数目|shùmù": [
      usage("请清点箱子里的书本数目，再和清单上的数字核对。", "Qǐng qīngdiǎn xiāngzi lǐ de shūběn shùmù, zài hé qīngdān shàng de shùzì héduì.", "Hãy kiểm số sách trong thùng rồi đối chiếu với danh sách."),
      usage("报名人数超过预期，主办方增加了座位数目。", "Bàomíng rénshù chāoguò yùqī, zhǔbànfāng zēngjiā le zuòwèi shùmù.", "Số người đăng ký vượt dự kiến, ban tổ chức tăng số ghế."),
    ],
    "贪婪|tānlán": [
      usage("他因贪婪而私自拿走公司的钱，最后受到了法律惩罚。", "Tā yīn tānlán ér sīzì ná zǒu gōngsī de qián, zuìhòu shòudào le fǎlǜ chéngfá.", "Vì tham lam, anh ta tự ý lấy tiền công ty và cuối cùng bị pháp luật trừng phạt."),
      usage("贪婪地追求名利会让人忽略身边真正重要的关系。", "Tānlán de zhuīqiú mínglì huì ràng rén hūlüè shēnbiān zhēnzhèng zhòngyào de guānxì.", "Mải tham danh lợi có thể khiến người ta bỏ quên những mối quan hệ thật sự quan trọng."),
    ],
    "童话|tónghuà": [
      usage("这本童话讲了一只小鸟寻找春天的故事。", "Zhè běn tónghuà jiǎng le yì zhī xiǎoniǎo xúnzhǎo chūntiān de gùshi.", "Truyện cổ tích này kể về một chú chim nhỏ đi tìm mùa xuân."),
      usage("睡前爸爸读了一段童话，孩子听着听着就睡着了。", "Shuìqián bàba dú le yí duàn tónghuà, háizi tīngzhe tīngzhe jiù shuìzháo le.", "Trước giờ ngủ, bố đọc một đoạn truyện cổ tích và đứa trẻ nghe rồi ngủ thiếp đi."),
    ],
    "妄想|wàngxiǎng": [
      usage("他妄想不付钱就把别人的自行车骑走，很快被车主拦住了。", "Tā wàngxiǎng bú fù qián jiù bǎ biérén de zìxíngchē qí zǒu, hěn kuài bèi chēzhǔ lán zhù le.", "Anh ta ảo tưởng có thể lấy xe đạp người khác mà không trả tiền, nhanh chóng bị chủ xe chặn lại."),
      usage("别妄想一夜之间学会所有汉字，慢慢积累才有效。", "Bié wàngxiǎng yí yè zhījiān xuéhuì suǒyǒu Hànzì, mànmàn jīlěi cái yǒuxiào.", "Đừng mơ học hết chữ Hán chỉ sau một đêm; tích lũy từ từ mới hiệu quả."),
    ],
    "武装|wǔzhuāng": [
      usage("警方说嫌疑人武装了自己，进入现场前必须先确保安全。", "Jǐngfāng shuō xiányírén wǔzhuāng le zìjǐ, jìnrù xiànchǎng qián bìxū xiān quèbǎo ānquán.", "Cảnh sát cho biết nghi phạm đã tự trang bị vũ khí, cần bảo đảm an toàn trước khi vào hiện trường."),
      usage("救援人员用知识武装自己，才能在复杂环境中作出正确判断。", "Jiùyuán rényuán yòng zhīshi wǔzhuāng zìjǐ, cái néng zài fùzá huánjìng zhōng zuò chū zhèngquè pànduàn.", "Nhân viên cứu hộ trang bị kiến thức cho mình để phán đoán đúng trong môi trường phức tạp."),
    ],
    "幸好|xìnghǎo": [
      usage("幸好出门前看了天气预报，我们带了雨衣。", "Xìnghǎo chūmén qián kàn le tiānqì yùbào, wǒmen dài le yǔyī.", "May mà chúng tôi xem dự báo trước khi đi nên đã mang áo mưa."),
      usage("车刚开走我才发现忘了钱包，幸好朋友愿意先替我付钱。", "Chē gāng kāi zǒu wǒ cái fāxiàn wàng le qiánbāo, xìnghǎo péngyou yuànyì xiān tì wǒ fù qián.", "Xe vừa chạy tôi mới phát hiện quên ví, may mà bạn sẵn lòng trả giúp trước."),
    ],
    "淹没|yānmò": [
      usage("暴雨过后，低洼的道路被积水淹没，车辆无法通过。", "Bàoyǔ guò hòu, dīwā de dàolù bèi jīshuǐ yānmò, chēliàng wúfǎ tōngguò.", "Sau mưa lớn, đường trũng bị nước ngập nên xe cộ không qua được."),
      usage("涨潮时海水淹没了沙滩上的脚印。", "Zhǎngcháo shí hǎishuǐ yānmò le shātān shàng de jiǎoyìn.", "Khi thủy triều lên, nước biển xóa lấp những dấu chân trên bãi cát."),
    ],
    "一如既往|yīrú jìwǎng": [
      usage("虽然换了工作，她一如既往地每天给父母打电话。", "Suīrán huàn le gōngzuò, tā yīrújìwǎng de měitiān gěi fùmǔ dǎ diànhuà.", "Dù đổi việc, cô vẫn như trước, ngày nào cũng gọi điện cho cha mẹ."),
      usage("球队一如既往地认真训练，准备迎接下个月的比赛。", "Qiúduì yīrújìwǎng de rènzhēn xùnliàn, zhǔnbèi yíngjiē xià ge yuè de bǐsài.", "Đội bóng vẫn tập luyện nghiêm túc như thường lệ để chuẩn bị cho trận đấu tháng sau."),
    ],
    "杂技|zájì": [
      usage("杂技演员在高空表演时，台下观众都屏住了呼吸。", "Zájì yǎnyuán zài gāokōng biǎoyǎn shí, táixià guānzhòng dōu bǐng zhù le hūxī.", "Khi nghệ sĩ xiếc biểu diễn trên cao, khán giả bên dưới đều nín thở."),
      usage("孩子看完杂技团的演出后，回家也想学走钢丝。", "Háizi kàn wán zájìtuán de yǎnchū hòu, huí jiā yě xiǎng xué zǒu gāngsī.", "Xem xong buổi diễn của đoàn xiếc, đứa trẻ về nhà cũng muốn học đi dây."),
    ],
    "章程|zhāngchéng": [
      usage("社团章程规定了会员的权利和义务，新成员入会前要先阅读。", "Shètuán zhāngchéng guīdìng le huìyuán de quánlì hé yìwù, xīn chéngyuán rùhuì qián yào xiān yuèdú.", "Điều lệ câu lạc bộ quy định quyền và nghĩa vụ hội viên; thành viên mới cần đọc trước khi gia nhập."),
      usage("修改公司章程需要股东表决通过，不能由经理一个人决定。", "Xiūgǎi gōngsī zhāngchéng xūyào gǔdōng biǎojué tōngguò, bù néng yóu jīnglǐ yí ge rén juédìng.", "Sửa điều lệ công ty cần cổ đông biểu quyết thông qua, không thể để riêng giám đốc quyết định."),
    ],
    "证实|zhèngshí": [
      usage("监控录像证实，事故发生时仓库大门一直开着。", "Jiānkòng lùxiàng zhèngshí, shìgù fāshēng shí cāngkù dàmén yìzhí kāizhe.", "Video giám sát xác nhận cửa kho vẫn mở khi sự cố xảy ra."),
      usage("新的实验结果证实了研究人员先前的猜想。", "Xīn de shíyàn jiéguǒ zhèngshí le yánjiū rényuán xiānqián de cāixiǎng.", "Kết quả thí nghiệm mới xác nhận giả thuyết trước đó của các nhà nghiên cứu."),
    ],
    "州|zhōu": [
      usage("她在美国西部的一个州读大学，假期常去附近的国家公园。", "Tā zài Měiguó xībù de yí ge zhōu dú dàxué, jiàqī cháng qù fùjìn de guójiā gōngyuán.", "Cô học đại học ở một bang miền tây Hoa Kỳ, kỳ nghỉ thường đến công viên quốc gia gần đó."),
      usage("古书里说的九州，是古人对中国地域的一种划分。", "Gǔshū lǐ shuō de Jiǔzhōu, shì gǔrén duì Zhōngguó dìyù de yì zhǒng huàfēn.", "Cửu Châu trong sách cổ là cách người xưa chia vùng lãnh thổ Trung Quốc."),
    ],
    "琢磨|zuómo": [
      usage("他琢磨了半天，终于想出一种不用钉子的修理办法。", "Tā zuómo le bàn tiān, zhōngyú xiǎng chū yì zhǒng bú yòng dīngzi de xiūlǐ bànfǎ.", "Anh suy nghĩ mãi rồi cuối cùng nghĩ ra cách sửa không cần dùng đinh."),
      usage("我还在琢磨这句话的意思，先别急着告诉我答案。", "Wǒ hái zài zuómo zhè jù huà de yìsi, xiān bié jí zhe gàosu wǒ dá'àn.", "Tôi vẫn đang nghiền ngẫm ý câu này, khoan vội cho tôi biết đáp án."),
    ],
  },
  19: {
    "俗话|súhuà": [
      usage("俗话说“慢工出细活”，修复这件瓷器不能着急。", "Súhuà shuō “màngōng chū xìhuó”, xiūfù zhè jiàn cíqì bù néng zháojí.", "Tục ngữ nói “làm chậm mới ra việc tinh”, không thể nóng vội khi phục chế món sứ này."),
      usage("有句俗话叫“远亲不如近邻”，这话在老社区里很有道理。", "Yǒu jù súhuà jiào “yuǎnqīn bùrú jìnlín”, zhè huà zài lǎo shèqū lǐ hěn yǒu dàolǐ.", "Có câu tục ngữ “bà con xa không bằng láng giềng gần”, rất đúng ở khu phố cũ."),
    ],
    "历来|lìlái": [
      usage("这条河历来是村民取水和灌溉的重要来源。", "Zhè tiáo hé lìlái shì cūnmín qǔshuǐ hé guàngài de zhòngyào láiyuán.", "Con sông này từ trước đến nay là nguồn nước và tưới tiêu quan trọng của dân làng."),
      usage("这位老师历来要求严格，但学生毕业后都很感激他。", "Zhè wèi lǎoshī lìlái yāoqiú yángé, dàn xuésheng bìyè hòu dōu hěn gǎnjī tā.", "Thầy giáo này trước giờ luôn nghiêm khắc, nhưng học trò tốt nghiệp đều biết ơn thầy."),
    ],
    "维持|wéichí": [
      usage("为了维持水族箱里的温度，工作人员整夜开着加热器。", "Wèile wéichí shuǐzúxiāng lǐ de wēndù, gōngzuò rényuán zhěngyè kāizhe jiārèqì.", "Để duy trì nhiệt độ bể cá, nhân viên bật máy sưởi suốt đêm."),
      usage("两家店合并后仍维持原来的营业时间，老顾客不必改变习惯。", "Liǎng jiā diàn hébìng hòu réng wéichí yuánlái de yíngyè shíjiān, lǎo gùkè bú bì gǎibiàn xíguàn.", "Sau khi hai cửa hàng sáp nhập, giờ mở cửa vẫn được duy trì như cũ nên khách quen không phải đổi thói quen."),
    ],
    "众所周知|zhòng suǒ zhōu zhī": [
      usage("众所周知，深海里的光线很弱，许多生物因此发出亮光。", "Zhòngsuǒzhōuzhī, shēnhǎi lǐ de guāngxiàn hěn ruò, xǔduō shēngwù yīncǐ fāchū liàngguāng.", "Ai cũng biết ánh sáng dưới biển sâu rất yếu, vì vậy nhiều sinh vật tự phát sáng."),
      usage("众所周知，长期吸烟会损害健康，最好尽早戒掉。", "Zhòngsuǒzhōuzhī, chángqī xīyān huì sǔnhài jiànkāng, zuìhǎo jǐnzǎo jièdiào.", "Như mọi người đều biết, hút thuốc lâu dài gây hại sức khỏe, tốt nhất nên bỏ sớm."),
    ],
    "真理|zhēnlǐ": [
      usage("经过反复实验，研究人员才确认这个结论接近真理。", "Jīngguò fǎnfù shíyàn, yánjiū rényuán cái quèrèn zhège jiélùn jiējìn zhēnlǐ.", "Sau nhiều lần thí nghiệm, các nhà nghiên cứu mới xác nhận kết luận này gần với chân lý."),
      usage("他常提醒学生，追求真理要靠证据，不能只凭感觉。", "Tā cháng tíxǐng xuésheng, zhuīqiú zhēnlǐ yào kào zhèngjù, bù néng zhǐ píng gǎnjué.", "Thầy thường nhắc học sinh rằng tìm chân lý phải dựa vào bằng chứng, không thể chỉ theo cảm giác."),
    ],
    "认定|rèndìng": [
      usage("法院根据证据认定他没有参与那次盗窃。", "Fǎyuàn gēnjù zhèngjù rèndìng tā méiyǒu cānyù nà cì dàoqiè.", "Tòa án căn cứ bằng chứng xác định anh không tham gia vụ trộm đó."),
      usage("她认定这条路线最安全，带着队伍沿河谷继续前进。", "Tā rèndìng zhè tiáo lùxiàn zuì ānquán, dàizhe duìwu yán hégǔ jìxù qiánjìn.", "Cô xác định tuyến đường này an toàn nhất và dẫn đoàn tiếp tục đi dọc thung lũng."),
    ],
    "准则|zhǔnzé": [
      usage("尊重事实是记者采访时必须遵守的准则。", "Zūnzhòng shìshí shì jìzhě cǎifǎng shí bìxū zūnshǒu de zhǔnzé.", "Tôn trọng sự thật là nguyên tắc phóng viên phải tuân theo khi phỏng vấn."),
      usage("实验室制定了安全准则，所有新成员都要先参加培训。", "Shíyànshì zhìdìng le ānquán zhǔnzé, suǒyǒu xīn chéngyuán dōu yào xiān cānjiā péixùn.", "Phòng thí nghiệm lập quy tắc an toàn, mọi thành viên mới đều phải tham gia tập huấn trước."),
    ],
    "定义|dìng yì": [
      usage("老师先让我们给“生态系统”下定义，再举例说明。", "Lǎoshī xiān ràng wǒmen gěi “shēngtài xìtǒng” xià dìngyì, zài jǔ lì shuōmíng.", "Giáo viên yêu cầu chúng tôi định nghĩa “hệ sinh thái” trước rồi lấy ví dụ giải thích."),
      usage("不同学科对幸福的定义不完全一样。", "Bù tóng xuékē duì xìngfú de dìngyì bù wánquán yíyàng.", "Các ngành học khác nhau định nghĩa hạnh phúc không hoàn toàn giống nhau."),
    ],
    "潜水|qiánshuǐ": [
      usage("第一次潜水前，教练教我们检查面罩和氧气瓶。", "Dì-yī cì qiánshuǐ qián, jiàoliàn jiāo wǒmen jiǎnchá miànzhào hé yǎngqìpíng.", "Trước lần lặn đầu tiên, huấn luyện viên dạy chúng tôi kiểm tra mặt nạ và bình dưỡng khí."),
      usage("他在海边潜水时看见一群小鱼躲进珊瑚里。", "Tā zài hǎibiān qiánshuǐ shí kànjiàn yì qún xiǎoyú duǒ jìn shānhú lǐ.", "Khi lặn gần bờ biển, anh thấy một đàn cá nhỏ trốn vào san hô."),
    ],
    "繁殖|fán zhí": [
      usage("这种鱼在水温合适的季节繁殖，幼鱼会躲在礁石后面。", "Zhè zhǒng yú zài shuǐwēn héshì de jìjié fánzhí, yòuyú huì duǒ zài jiāoshí hòumiàn.", "Loài cá này sinh sản vào mùa nước ấm thích hợp; cá con ẩn sau rạn đá."),
      usage("研究人员建起保护区，帮助濒危海龟安全繁殖。", "Yánjiū rényuán jiàn qǐ bǎohùqū, bāngzhù bīnwēi hǎiguī ānquán fánzhí.", "Các nhà nghiên cứu lập khu bảo tồn để giúp rùa biển nguy cấp sinh sản an toàn."),
    ],
    "场所|chǎng suǒ": [
      usage("图书馆是安静阅读的场所，请把手机调成静音。", "Túshūguǎn shì ānjìng yuèdú de chǎngsuǒ, qǐng bǎ shǒujī tiáo chéng jìngyīn.", "Thư viện là nơi đọc sách yên tĩnh, vui lòng chuyển điện thoại sang chế độ im lặng."),
      usage("这个场所不允许携带食物，门口贴着清楚的提示。", "Zhège chǎngsuǒ bù yǔnxǔ xiédài shíwù, ménkǒu tiēzhe qīngchu de tíshì.", "Địa điểm này không cho mang thức ăn vào, cửa có dán thông báo rõ ràng."),
    ],
    "古怪|gǔ guài": [
      usage("房间里传来古怪的响声，大家停下谈话仔细听了听。", "Fángjiān lǐ chuánlái gǔguài de xiǎngshēng, dàjiā tíng xià tánhuà zǐxì tīng le ting.", "Trong phòng vang lên tiếng động kỳ lạ, mọi người dừng nói chuyện để nghe kỹ."),
      usage("他有个古怪的习惯，写作时一定要把窗户开一条缝。", "Tā yǒu ge gǔguài de xíguàn, xiězuò shí yídìng yào bǎ chuānghu kāi yì tiáo fèng.", "Anh có thói quen kỳ lạ: khi viết nhất định phải hé cửa sổ một khe."),
    ],
    "贝壳|bèi ké": [
      usage("孩子把海滩上的贝壳洗干净，放进透明的小盒子里。", "Háizi bǎ hǎitān shàng de bèiké xǐ gānjìng, fàng jìn tòumíng de xiǎo hézi lǐ.", "Đứa trẻ rửa sạch những vỏ sò trên bãi biển rồi bỏ vào hộp nhỏ trong suốt."),
      usage("这种贝壳颜色很浅，内侧却有一层珍珠光泽。", "Zhè zhǒng bèiké yánsè hěn qiǎn, nèicè què yǒu yì céng zhēnzhū guāngzé.", "Vỏ sò này có màu nhạt, nhưng mặt trong có lớp ánh ngọc trai."),
    ],
    "诧异|chà yì": [
      usage("听说老王辞掉了稳定的工作，邻居们都很诧异。", "Tīngshuō Lǎo Wáng cí diào le wěndìng de gōngzuò, línjūmen dōu hěn chàyì.", "Nghe ông Vương nghỉ công việc ổn định, hàng xóm đều ngạc nhiên."),
      usage("她诧异地发现，门口的花盆一夜之间开满了花。", "Tā chàyì de fāxiàn, ménkǒu de huāpén yí yè zhījiān kāi mǎn le huā.", "Cô ngạc nhiên phát hiện chậu hoa trước cửa nở đầy chỉ sau một đêm."),
    ],
    "样品|yàngpǐn": [
      usage("实验开始前，技术员先给每个样品贴上编号。", "Shíyàn kāishǐ qián, jìshùyuán xiān gěi měi ge yàngpǐn tiē shàng biānhào.", "Trước khi thí nghiệm bắt đầu, kỹ thuật viên dán mã số lên từng mẫu."),
      usage("商店把新布料的样品寄给设计师挑选颜色。", "Shāngdiàn bǎ xīn bùliào de yàngpǐn jì gěi shèjìshī tiāoxuǎn yánsè.", "Cửa hàng gửi mẫu vải mới cho nhà thiết kế chọn màu."),
    ],
    "刺|cì": [
      usage("玫瑰枝上有刺，修剪时最好戴上厚手套。", "Méiguī zhī shàng yǒu cì, xiūjiǎn shí zuìhǎo dài shàng hòu shǒutào.", "Cành hoa hồng có gai, khi tỉa tốt nhất nên đeo găng dày."),
      usage("医生用一根细针轻轻刺入皮肤，抽取少量血液检查。", "Yīshēng yòng yì gēn xì zhēn qīngqīng cì rù pífū, chōuqǔ shǎoliàng xuèyè jiǎnchá.", "Bác sĩ nhẹ nhàng chích kim nhỏ vào da để lấy một ít máu xét nghiệm."),
    ],
    "气味|qìwèi": [
      usage("厨房里飘出烤面包的气味，大家都觉得饿了。", "Chúfáng lǐ piāo chū kǎo miànbāo de qìwèi, dàjiā dōu juéde è le.", "Mùi bánh mì nướng bay ra từ bếp khiến ai cũng thấy đói."),
      usage("鱼缸里的水有一股怪气味，主人马上换了水。", "Yúgāng lǐ de shuǐ yǒu yì gǔ guài qìwèi, zhǔrén mǎshàng huàn le shuǐ.", "Nước trong bể cá có mùi lạ, chủ nhà lập tức thay nước."),
    ],
    "恍然大悟|huǎng rán dà wù": [
      usage("听完老师的比喻，他恍然大悟，明白了这个公式怎么用。", "Tīng wán lǎoshī de bǐyù, tā huǎngrándàwù, míngbai le zhège gōngshì zěnme yòng.", "Nghe ví dụ so sánh của giáo viên, anh chợt hiểu công thức này dùng thế nào."),
      usage("她看了地图才恍然大悟，原来公交站就在街道另一边。", "Tā kàn le dìtú cái huǎngrándàwù, yuánlái gōngjiāozhàn jiù zài jiēdào lìng yì biān.", "Xem bản đồ xong cô mới chợt nhận ra trạm xe buýt ở ngay phía bên kia phố."),
    ],
    "版本|bǎn běn": [
      usage("新版软件修复了旧版本里的错误，运行起来稳定多了。", "Xīnbǎn ruǎnjiàn xiūfù le jiù bǎnběn lǐ de cuòwù, yùnxíng qǐlai wěndìng duō le.", "Bản phần mềm mới sửa lỗi ở phiên bản cũ nên chạy ổn định hơn nhiều."),
      usage("图书馆同时收藏了这部小说的中文和英文版本。", "Túshūguǎn tóngshí shōucáng le zhè bù xiǎoshuō de Zhōngwén hé Yīngwén bǎnběn.", "Thư viện lưu cả bản tiếng Trung và tiếng Anh của cuốn tiểu thuyết này."),
    ],
    "崩溃|bēng kuì": [
      usage("电脑突然崩溃，没保存的文件也一起丢失了。", "Diànnǎo tūrán bēngkuì, méi bǎocún de wénjiàn yě yìqǐ diūshī le.", "Máy tính đột nhiên bị sập, các tệp chưa lưu cũng mất theo."),
      usage("接连遇到麻烦后，他几乎崩溃，朋友陪他出去散步。", "Jiēlián yùdào máfan hòu, tā jīhū bēngkuì, péngyou péi tā chūqù sànbù.", "Sau khi liên tiếp gặp rắc rối, anh gần như suy sụp; bạn bè đưa anh đi dạo."),
    ],
    "博大精深|bó dà jīng shēn": [
      usage("中国书法博大精深，初学者练习几年也只了解了基础。", "Zhōngguó shūfǎ bódàjīngshēn, chūxuézhě liànxí jǐ nián yě zhǐ liǎojiě le jīchǔ.", "Thư pháp Trung Quốc uyên thâm, người mới học luyện vài năm cũng chỉ hiểu phần cơ bản."),
      usage("这门学问博大精深，研究者一生都在不断探索。", "Zhè mén xuéwèn bódàjīngshēn, yánjiūzhě yìshēng dōu zài bú duàn tànsuǒ.", "Ngành học này bao la sâu sắc, các nhà nghiên cứu khám phá không ngừng suốt đời."),
    ],
    "操练|cāo liàn": [
      usage("新兵每天清晨操练队列，动作要整齐一致。", "Xīnbīng měitiān qīngchén cāoliàn duìliè, dòngzuò yào zhěngqí yízhì.", "Tân binh luyện đội ngũ mỗi sáng, động tác phải ngay ngắn đồng đều."),
      usage("演员在排练室反复操练台词，直到语气自然为止。", "Yǎnyuán zài páiliànshì fǎnfù cāoliàn táicí, zhídào yǔqì zìrán wéi zhǐ.", "Diễn viên luyện lời thoại nhiều lần trong phòng tập đến khi ngữ điệu tự nhiên."),
    ],
    "承包|chéng bāo": [
      usage("这家公司承包了学校食堂的运营，负责采购和卫生管理。", "Zhè jiā gōngsī chéngbāo le xuéxiào shítáng de yùnyíng, fùzé cǎigòu hé wèishēng guǎnlǐ.", "Công ty này nhận thầu vận hành nhà ăn trường học, phụ trách mua sắm và vệ sinh."),
      usage("村民承包了山脚下的果园，准备种植新的苹果品种。", "Cūnmín chéngbāo le shānjiǎo xià de guǒyuán, zhǔnbèi zhòngzhí xīn de píngguǒ pǐnzhǒng.", "Dân làng nhận khoán vườn cây dưới chân núi và chuẩn bị trồng giống táo mới."),
    ],
    "创新|chuàng xīn": [
      usage("这家小厂不断创新生产方法，减少了材料浪费。", "Zhè jiā xiǎochǎng bú duàn chuàngxīn shēngchǎn fāngfǎ, jiǎnshǎo le cáiliào làngfèi.", "Nhà máy nhỏ này liên tục đổi mới cách sản xuất và giảm lãng phí vật liệu."),
      usage("老师鼓励学生创新表达方式，不必照着范文写。", "Lǎoshī gǔlì xuésheng chuàngxīn biǎodá fāngshì, bú bì zhàozhe fànwén xiě.", "Giáo viên khuyến khích học sinh sáng tạo cách diễn đạt, không cần viết theo bài mẫu."),
    ],
    "党|dǎng": [
      usage("他加入了一个环保党派，希望通过政策保护湿地。", "Tā jiārù le yí ge huánbǎo dǎngpài, xīwàng tōngguò zhèngcè bǎohù shīdì.", "Anh tham gia một đảng phái môi trường, mong bảo vệ vùng đất ngập nước qua chính sách."),
      usage("会议讨论了党内选举的程序，要求每位代表按规则投票。", "Huìyì tǎolùn le dǎng nèi xuǎnjǔ de chéngxù, yāoqiú měi wèi dàibiǎo àn guīzé tóupiào.", "Cuộc họp thảo luận quy trình bầu cử trong đảng và yêu cầu mỗi đại biểu bỏ phiếu theo quy tắc."),
    ],
    "董事长|dǒng shì zhǎng": [
      usage("董事长在年度会议上介绍了公司的新发展计划。", "Dǒngshìzhǎng zài niándù huìyì shàng jièshào le gōngsī de xīn fāzhǎn jìhuà.", "Chủ tịch hội đồng quản trị giới thiệu kế hoạch phát triển mới tại cuộc họp thường niên."),
      usage("董事长听取了员工代表的意见，答应重新评估加班安排。", "Dǒngshìzhǎng tīngqǔ le yuángōng dàibiǎo de yìjiàn, dāying chóngxīn pínggū jiābān ānpái.", "Chủ tịch hội đồng quản trị nghe ý kiến đại diện nhân viên và đồng ý đánh giá lại lịch tăng ca."),
    ],
    "非法|fēi fǎ": [
      usage("警方提醒游客不要购买非法捕捞的海产品。", "Jǐngfāng tíxǐng yóukè bú yào gòumǎi fēifǎ bǔlāo de hǎichǎnpǐn.", "Cảnh sát nhắc du khách đừng mua hải sản bị đánh bắt trái phép."),
      usage("未经批准进入保护区属于非法行为，可能会受到处罚。", "Wèijīng pīzhǔn jìnrù bǎohùqū shǔyú fēifǎ xíngwéi, kěnéng huì shòudào chǔfá.", "Vào khu bảo tồn khi chưa được phép là hành vi bất hợp pháp và có thể bị phạt."),
    ],
    "福气|fú qì": [
      usage("奶奶常说一家人平安团聚就是最大的福气。", "Nǎinai cháng shuō yì jiā rén píng'ān tuánjù jiù shì zuì dà de fúqì.", "Bà thường nói cả nhà bình an sum họp chính là phúc lớn nhất."),
      usage("能遇到愿意帮助自己的老师，是他的福气。", "Néng yùdào yuànyì bāngzhù zìjǐ de lǎoshī, shì tā de fúqì.", "Gặp được người thầy sẵn lòng giúp đỡ mình là phúc của anh ấy."),
    ],
    "疙瘩|gē da": [
      usage("毛衣上起了一个小疙瘩，她用针轻轻把线头挑开。", "Máoyī shàng qǐ le yí ge xiǎo gēda, tā yòng zhēn qīngqīng bǎ xiàntóu tiāo kāi.", "Áo len nổi một cục xơ nhỏ, cô nhẹ nhàng dùng kim gỡ sợi chỉ ra."),
      usage("两个人把心里的疙瘩说开以后，又像以前一样合作了。", "Liǎng ge rén bǎ xīnli de gēda shuō kāi yǐhòu, yòu xiàng yǐqián yíyàng hézuò le.", "Hai người nói rõ khúc mắc trong lòng rồi lại hợp tác như trước."),
    ],
    "骨干|gǔ gàn": [
      usage("她是项目组的骨干，负责协调设计和施工两方面。", "Tā shì xiàngmù zǔ de gǔgàn, fùzé xiétiáo shèjì hé shīgōng liǎng fāngmiàn.", "Cô là nhân sự nòng cốt của nhóm dự án, phụ trách điều phối thiết kế và thi công."),
      usage("培训结束后，这些青年骨干将回到各地带领志愿者。", "Péixùn jiéshù hòu, zhèxiē qīngnián gǔgàn jiàng huídào gèdì dàilǐng zhìyuànzhě.", "Sau tập huấn, những cán bộ trẻ nòng cốt này sẽ về các địa phương dẫn dắt tình nguyện viên."),
    ],
    "豪迈|háo mài": [
      usage("他用豪迈的歌声唱出远行者对故乡的思念。", "Tā yòng háomài de gēshēng chàng chū yuǎnxíngzhě duì gùxiāng de sīniàn.", "Anh cất giọng hát hào sảng, thể hiện nỗi nhớ quê của người đi xa."),
      usage("听完那段豪迈的演讲，队员们重新振作起来。", "Tīng wán nà duàn háomài de yǎnjiǎng, duìyuánmen chóngxīn zhènzuò qǐlai.", "Nghe bài diễn thuyết hào hùng ấy xong, các thành viên phấn chấn trở lại."),
    ],
    "缓和|huǎn hé": [
      usage("双方暂停争论后，紧张的气氛慢慢缓和下来。", "Shuāngfāng zàntíng zhēnglùn hòu, jǐnzhāng de qìfēn mànmàn huǎnhé xiàlai.", "Sau khi hai bên ngừng tranh luận, bầu không khí căng thẳng dần dịu lại."),
      usage("医生调整了药量，病人的咳嗽终于缓和了一些。", "Yīshēng tiáozhěng le yàoliàng, bìngrén de késou zhōngyú huǎnhé le yìxiē.", "Bác sĩ điều chỉnh liều thuốc, cơn ho của bệnh nhân cuối cùng cũng dịu bớt."),
    ],
    "极端|jí duān": [
      usage("天气突然变得极端寒冷，学校临时取消了户外活动。", "Tiānqì tūrán biàn de jíduān hánlěng, xuéxiào línshí qǔxiāo le hùwài huódòng.", "Thời tiết đột ngột lạnh khắc nghiệt, trường tạm hủy hoạt động ngoài trời."),
      usage("遇到分歧时采取极端办法，只会让问题更难解决。", "Yùdào fēnqí shí cǎiqǔ jíduān bànfǎ, zhǐ huì ràng wèntí gèng nán jiějué.", "Dùng biện pháp cực đoan khi bất đồng chỉ khiến vấn đề khó giải quyết hơn."),
    ],
    "检讨|jiǎn tǎo": [
      usage("他在会上认真检讨了自己的失误，并提出补救方案。", "Tā zài huì shàng rènzhēn jiǎntǎo le zìjǐ de shīwù, bìng tíchū bǔjiù fāng'àn.", "Anh nghiêm túc kiểm điểm sai sót của mình tại cuộc họp và đề xuất phương án khắc phục."),
      usage("部门检讨了服务流程，决定增加一个复核步骤。", "Bùmén jiǎntǎo le fúwù liúchéng, juédìng zēngjiā yí ge fùhé bùzhòu.", "Bộ phận xem xét lại quy trình dịch vụ và quyết định thêm một bước kiểm tra."),
    ],
    "解散|jiě sàn": [
      usage("活动结束后，老师让同学们按小组解散，不要挤在门口。", "Huódòng jiéshù hòu, lǎoshī ràng tóngxuémen àn xiǎozǔ jiěsàn, bú yào jǐ zài ménkǒu.", "Hoạt động kết thúc, giáo viên cho học sinh giải tán theo nhóm, đừng chen ở cửa."),
      usage("会议持续到深夜才解散，大家约好第二天继续讨论。", "Huìyì chíxù dào shēnyè cái jiěsàn, dàjiā yuē hǎo dì-èr tiān jìxù tǎolùn.", "Cuộc họp kéo dài đến khuya mới giải tán, mọi người hẹn hôm sau bàn tiếp."),
    ],
    "就业|jiù yè": [
      usage("大学生就业前可以参加实习，积累实际工作经验。", "Dàxuéshēng jiùyè qián kěyǐ cānjiā shíxí, jīlěi shíjì gōngzuò jīngyàn.", "Sinh viên có thể thực tập trước khi tìm việc để tích lũy kinh nghiệm thực tế."),
      usage("当地增加了职业培训课程，帮助失业者重新就业。", "Dāngdì zēngjiā le zhíyè péixùn kèchéng, bāngzhù shīyèzhě chóngxīn jiùyè.", "Địa phương mở thêm khóa đào tạo nghề để giúp người thất nghiệp tìm việc lại."),
    ],
    "科目|kē mù": [
      usage("这学期她选了三门科目，其中两门需要做实验。", "Zhè xuéqī tā xuǎn le sān mén kēmù, qízhōng liǎng mén xūyào zuò shíyàn.", "Học kỳ này cô chọn ba môn, trong đó hai môn cần làm thí nghiệm."),
      usage("学校调整了考试科目，给学生留出更多复习时间。", "Xuéxiào tiáozhěng le kǎoshì kēmù, gěi xuésheng liú chū gèng duō fùxí shíjiān.", "Trường điều chỉnh các môn thi, dành thêm thời gian ôn tập cho học sinh."),
    ],
    "捞|lāo": [
      usage("他用长柄网从池塘里捞出几片落叶。", "Tā yòng chángbǐng wǎng cóng chítáng lǐ lāo chū jǐ piàn luòyè.", "Anh dùng vợt cán dài vớt vài chiếc lá rụng khỏi ao."),
      usage("渔民天没亮就出海捞鱼，下午把新鲜的鱼送到市场。", "Yúmín tiān méi liàng jiù chūhǎi lāo yú, xiàwǔ bǎ xīnxiān de yú sòng dào shìchǎng.", "Ngư dân ra khơi đánh cá từ tinh mơ rồi chiều đưa cá tươi ra chợ."),
    ],
    "领悟|lǐngwù": [
      usage("读完那封信后，她才领悟父亲当年为什么坚持让她学医。", "Dú wán nà fēng xìn hòu, tā cái lǐngwù fùqīn dāngnián wèishénme jiānchí ràng tā xué yī.", "Đọc xong lá thư ấy, cô mới hiểu vì sao năm xưa cha kiên quyết muốn cô học y."),
      usage("他从一次失败中领悟到，准备充分比临场运气更重要。", "Tā cóng yí cì shībài zhōng lǐngwù dào, zhǔnbèi chōngfèn bǐ línchǎng yùnqi gèng zhòngyào.", "Qua một lần thất bại, anh hiểu ra chuẩn bị kỹ quan trọng hơn may mắn lúc thi."),
    ],
    "媒介|méijiè": [
      usage("广播曾是许多人了解外界消息的重要媒介。", "Guǎngbō céng shì xǔduō rén liǎojiě wàijiè xiāoxi de zhòngyào méijiè.", "Phát thanh từng là phương tiện quan trọng để nhiều người biết tin tức bên ngoài."),
      usage("语言是交流思想的媒介，也承载着一个民族的文化。", "Yǔyán shì jiāoliú sīxiǎng de méijiè, yě chéngzài zhe yí ge mínzú de wénhuà.", "Ngôn ngữ là phương tiện trao đổi tư tưởng, đồng thời mang theo văn hóa của một dân tộc."),
    ],
    "难免|nánmiǎn": [
      usage("第一次独自出差难免紧张，提前准备好材料会安心一些。", "Dì-yī cì dúzì chūchāi nánmiǎn jǐnzhāng, tíqián zhǔnbèi hǎo cáiliào huì ānxīn yìxiē.", "Lần đầu đi công tác một mình khó tránh hồi hộp; chuẩn bị tài liệu trước sẽ yên tâm hơn."),
      usage("路上遇到施工，回家比平时晚一些也是难免的。", "Lùshang yùdào shīgōng, huí jiā bǐ píngshí wǎn yìxiē yě shì nánmiǎn de.", "Gặp công trường trên đường thì về nhà muộn hơn thường lệ cũng khó tránh."),
    ],
    "譬如|pìrú": [
      usage("有些深海动物会发光，譬如某些水母和小鱼。", "Yǒuxiē shēnhǎi dòngwù huì fāguāng, pìrú mǒu xiē shuǐmǔ hé xiǎoyú.", "Một số động vật biển sâu phát sáng, chẳng hạn vài loài sứa và cá nhỏ."),
      usage("出门前要检查证件，譬如护照、车票和预约单。", "Chūmén qián yào jiǎnchá zhèngjiàn, pìrú hùzhào, chēpiào hé yùyuēdān.", "Trước khi ra ngoài cần kiểm tra giấy tờ, chẳng hạn hộ chiếu, vé xe và giấy hẹn."),
    ],
    "器官|qìguān": [
      usage("心脏是重要器官，持续胸痛时应尽快去医院检查。", "Xīnzàng shì zhòngyào qìguān, chíxù xiōngtòng shí yīng jǐnkuài qù yīyuàn jiǎnchá.", "Tim là cơ quan quan trọng; nếu đau ngực kéo dài nên đến bệnh viện kiểm tra sớm."),
      usage("医生用模型给孩子介绍肺部等器官的作用。", "Yīshēng yòng móxíng gěi háizi jièshào fèibù děng qìguān de zuòyòng.", "Bác sĩ dùng mô hình giới thiệu chức năng của các cơ quan như phổi cho trẻ."),
    ],
    "情报|qíngbào": [
      usage("记者收集了有关海洋污染的情报，准备写一篇调查报道。", "Jìzhě shōují le yǒuguān hǎiyáng wūrǎn de qíngbào, zhǔnbèi xiě yì piān diàochá bàodào.", "Phóng viên thu thập thông tin về ô nhiễm biển để viết một bài điều tra."),
      usage("警方根据可靠情报找到了失窃文物的藏匿地点。", "Jǐngfāng gēnjù kěkào qíngbào zhǎodào le shīqiè wénwù de cángnì dìdiǎn.", "Cảnh sát dựa vào tin tình báo đáng tin để tìm ra nơi cất giấu cổ vật bị đánh cắp."),
    ],
    "人质|rénzhì": [
      usage("谈判人员努力说服持枪者释放人质，现场保持安静。", "Tánpàn rényuán nǔlì shuōfú chíqiāngzhě shìfàng rénzhì, xiànchǎng bǎochí ānjìng.", "Nhân viên đàm phán cố thuyết phục kẻ có súng thả con tin, hiện trường được giữ yên tĩnh."),
      usage("警方确认所有人质都已安全离开大楼。", "Jǐngfāng quèrèn suǒyǒu rénzhì dōu yǐ ānquán líkāi dàlóu.", "Cảnh sát xác nhận tất cả con tin đã rời khỏi tòa nhà an toàn."),
    ],
    "深情厚谊|shēnqíng hòuyì": [
      usage("老朋友专程来看望生病的他，这份深情厚谊让他十分感动。", "Lǎo péngyou zhuānchéng lái kànwàng shēngbìng de tā, zhè fèn shēnqínghòuyì ràng tā shífēn gǎndòng.", "Bạn cũ đặc biệt đến thăm khi anh bệnh; tình nghĩa sâu nặng ấy khiến anh rất cảm động."),
      usage("毕业多年后同学们仍互相帮助，延续着深情厚谊。", "Bìyè duō nián hòu tóngxuémen réng hùxiāng bāngzhù, yánxù zhe shēnqínghòuyì.", "Nhiều năm sau khi tốt nghiệp, các bạn vẫn giúp đỡ nhau, giữ bền tình nghĩa sâu đậm."),
    ],
    "实质|shízhì": [
      usage("表面上他们在争价格，实质上双方担心的是交货时间。", "Biǎomiàn shàng tāmen zài zhēng jiàgé, shízhì shàng shuāngfāng dānxīn de shì jiāohuò shíjiān.", "Bề ngoài họ tranh luận giá cả, nhưng thực chất hai bên lo về thời gian giao hàng."),
      usage("讨论问题要抓住实质，别被无关的细节带偏。", "Tǎolùn wèntí yào zhuāzhù shízhì, bié bèi wúguān de xìjié dài piān.", "Thảo luận vấn đề cần nắm thực chất, đừng để chi tiết không liên quan làm chệch hướng."),
    ],
    "耍|shuǎ": [
      usage("几个孩子在院子里耍球，笑声把邻居也吸引了出来。", "Jǐ ge háizi zài yuànzi lǐ shuǎ qiú, xiàoshēng bǎ línjū yě xīyǐn le chūlai.", "Mấy đứa trẻ chơi bóng trong sân, tiếng cười khiến hàng xóm cũng ra xem."),
      usage("别在厨房耍刀，切菜时要把刀放稳。", "Bié zài chúfáng shuǎ dāo, qiē cài shí yào bǎ dāo fàng wěn.", "Đừng nghịch dao trong bếp; khi thái rau cần đặt dao cho vững."),
    ],
    "摊儿|tānr": [
      usage("街口的早餐摊儿天刚亮就开门，附近工人常来吃面。", "Jiēkǒu de zǎocān tānr tiān gāng liàng jiù kāimén, fùjìn gōngrén cháng lái chī miàn.", "Quầy ăn sáng ở đầu phố vừa sáng đã mở, công nhân quanh đó thường đến ăn mì."),
      usage("夜市里有个卖烤鱼的摊儿，生意一直很好。", "Yèshì lǐ yǒu ge mài kǎoyú de tānr, shēngyi yìzhí hěn hǎo.", "Trong chợ đêm có quầy bán cá nướng buôn bán rất tốt."),
    ],
    "铜矿|tóngkuàng": [
      usage("工人从铜矿里开采矿石，再运到冶炼厂加工。", "Gōngrén cóng tóngkuàng lǐ kāicǎi kuàngshí, zài yùn dào yěliànchǎng jiāgōng.", "Công nhân khai thác quặng từ mỏ đồng rồi chở đến nhà máy luyện kim."),
      usage("新发现的铜矿储量不小，但开发前还要评估环境影响。", "Xīn fāxiàn de tóngkuàng chǔliàng bù xiǎo, dàn kāifā qián hái yào pínggū huánjìng yǐngxiǎng.", "Mỏ đồng mới phát hiện có trữ lượng khá lớn, nhưng cần đánh giá tác động môi trường trước khi khai thác."),
    ],
    "微不足道|wēibùzúdào": [
      usage("和大家的帮助相比，我做的这点事微不足道。", "Hé dàjiā de bāngzhù xiāngbǐ, wǒ zuò de zhè diǎn shì wēibùzúdào.", "So với sự giúp đỡ của mọi người, việc nhỏ tôi làm chẳng đáng kể."),
      usage("修理费只是总预算中微不足道的一部分，不必因此取消计划。", "Xiūlǐfèi zhǐ shì zǒng yùsuàn zhōng wēibùzúdào de yí bùfen, bú bì yīncǐ qǔxiāo jìhuà.", "Phí sửa chữa chỉ là phần không đáng kể trong tổng ngân sách, không cần vì vậy hủy kế hoạch."),
    ],
    "勿|wù": [
      usage("公告上写着“勿在草地上停车”，司机把车开到了指定区域。", "Gōnggào shàng xiězhe “wù zài cǎodì shàng tíngchē”, sījī bǎ chē kāi dào le zhǐdìng qūyù.", "Thông báo ghi “không đỗ xe trên cỏ”, tài xế lái xe đến khu vực quy định."),
      usage("请勿触摸展品，玻璃柜旁贴着多种语言的提醒。", "Qǐng wù chùmō zhǎnpǐn, bōliguì páng tiēzhe duō zhǒng yǔyán de tíxǐng.", "Xin đừng chạm vào hiện vật; cạnh tủ kính có nhắc nhở bằng nhiều thứ tiếng."),
    ],
    "性命|xìngmìng": [
      usage("消防员冒着浓烟冲进屋里，终于保住了被困老人和孩子的性命。", "Xiāofángyuán màozhe nóngyān chōng jìn wū lǐ, zhōngyú bǎozhù le bèikùn lǎorén hé háizi de xìngmìng.", "Lính cứu hỏa bất chấp khói dày xông vào nhà, cuối cùng cứu được tính mạng cụ già và đứa trẻ bị mắc kẹt."),
      usage("登山前必须检查天气和装备，因为安全关系到每个人的性命。", "Dēngshān qián bìxū jiǎnchá tiānqì hé zhuāngbèi, yīnwèi ānquán guānxì dào měi ge rén de xìngmìng.", "Trước khi leo núi phải kiểm tra thời tiết và trang bị vì an toàn liên quan đến tính mạng mọi người."),
    ],
    "沿海|yánhǎi": [
      usage("沿海地区夏天常有台风，居民提前加固门窗。", "Yánhǎi dìqū xiàtiān cháng yǒu táifēng, jūmín tíqián jiāgù ménchuāng.", "Vùng ven biển thường có bão vào mùa hè, cư dân gia cố cửa sổ từ trước."),
      usage("这条公路沿海修建，开车时能看到整片海湾。", "Zhè tiáo gōnglù yánhǎi xiūjiàn, kāichē shí néng kàndào zhěng piàn hǎiwān.", "Con đường này chạy dọc ven biển, lái xe có thể nhìn thấy cả vịnh."),
    ],
    "衣裳|yīshang": [
      usage("奶奶把孩子的衣裳洗好晾干，整齐地放进柜子里。", "Nǎinai bǎ háizi de yīshang xǐ hǎo liàng gān, zhěngqí de fàng jìn guìzi lǐ.", "Bà giặt và phơi khô quần áo của đứa trẻ rồi xếp ngay ngắn vào tủ."),
      usage("演出结束后，演员换下华丽的衣裳，穿上自己的外套。", "Yǎnchū jiéshù hòu, yǎnyuán huàn xià huálì de yīshang, chuān shàng zìjǐ de wàitào.", "Sau buổi diễn, diễn viên thay bộ trang phục lộng lẫy và mặc áo khoác của mình."),
    ],
    "优先|yōuxiān": [
      usage("医院安排老人和孕妇优先检查，减少他们的等待时间。", "Yīyuàn ānpái lǎorén hé yùnfù yōuxiān jiǎnchá, jiǎnshǎo tāmen de děngdài shíjiān.", "Bệnh viện ưu tiên khám cho người cao tuổi và phụ nữ mang thai để giảm thời gian chờ."),
      usage("遇到故障时，工作人员优先恢复急诊室的供电。", "Yùdào gùzhàng shí, gōngzuò rényuán yōuxiān huīfù jízhěnshì de gōngdiàn.", "Khi có sự cố, nhân viên ưu tiên khôi phục điện cho phòng cấp cứu."),
    ],
    "杂交|zájiāo": [
      usage("研究人员把两种耐旱的水稻杂交，培育出新的品种。", "Yánjiū rényuán bǎ liǎng zhǒng nàihàn de shuǐdào zájiāo, péiyù chū xīn de pǐnzhǒng.", "Các nhà nghiên cứu lai hai giống lúa chịu hạn để tạo ra giống mới."),
      usage("园艺师用不同颜色的月季杂交，想培育出独特的花色。", "Yuányìshī yòng bù tóng yánsè de yuèjì zájiāo, xiǎng péiyù chū dútè de huāsè.", "Nhà làm vườn lai các giống hồng nhiều màu để tạo ra màu hoa độc đáo."),
    ],
    "长辈|zhǎngbèi": [
      usage("春节时，孩子们向长辈拜年，听他们讲家里的旧故事。", "Chūnjié shí, háizimen xiàng zhǎngbèi bàinián, tīng tāmen jiǎng jiālǐ de jiù gùshi.", "Dịp Tết, trẻ con chúc Tết người lớn trong nhà và nghe kể chuyện xưa."),
      usage("遇到家庭矛盾时，她先听长辈的意见，再和弟弟商量。", "Yùdào jiātíng máodùn shí, tā xiān tīng zhǎngbèi de yìjiàn, zài hé dìdi shāngliang.", "Khi có mâu thuẫn gia đình, cô nghe ý kiến người lớn trước rồi bàn với em trai."),
    ],
    "证书|zhèngshū": [
      usage("完成急救培训后，每位学员都拿到了合格证书。", "Wánchéng jíjiù péixùn hòu, měi wèi xuéyuán dōu ná dào le hégé zhèngshū.", "Hoàn thành khóa sơ cứu xong, mỗi học viên đều nhận được chứng chỉ đạt yêu cầu."),
      usage("申请这份工作时，请把学历证书和简历一起发给人事部。", "Shēnqǐng zhè fèn gōngzuò shí, qǐng bǎ xuélì zhèngshū hé jiǎnlì yìqǐ fā gěi rénshìbù.", "Khi ứng tuyển công việc này, vui lòng gửi bằng cấp cùng sơ yếu lý lịch cho phòng nhân sự."),
    ],
    "舟|zhōu": [
      usage("古诗里的小舟停在江边，船夫正在收起船桨。", "Gǔshī lǐ de xiǎozhōu tíng zài jiāngbiān, chuánfū zhèngzài shōu qǐ chuánjiǎng.", "Con thuyền nhỏ trong bài thơ cổ đậu bên sông, người lái đang thu mái chèo."),
      usage("几叶轻舟顺流而下，慢慢消失在晨雾中。", "Jǐ yè qīngzhōu shùnliú ér xià, mànmàn xiāoshī zài chénwù zhōng.", "Vài chiếc thuyền nhỏ xuôi dòng, dần biến mất trong sương sớm."),
    ],
    "着手|zhuóshǒu": [
      usage("项目组下周着手整理调查资料，先把重复的记录删掉。", "Xiàngmù zǔ xià zhōu zhuóshǒu zhěnglǐ diàochá zīliào, xiān bǎ chóngfù de jìlù shān diào.", "Tuần sau nhóm dự án bắt tay sắp xếp dữ liệu khảo sát, trước hết xóa các bản ghi trùng."),
      usage("修理工一到现场就着手检查漏水的管道。", "Xiūlǐgōng yí dào xiànchǎng jiù zhuóshǒu jiǎnchá lòushuǐ de guǎndào.", "Thợ sửa chữa vừa đến hiện trường liền bắt tay kiểm tra đường ống rò rỉ."),
    ],
  },
};
