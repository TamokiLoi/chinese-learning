import type { LessonContent, VocabularyItem } from './data';

const v = (lesson: number, slug: string, hanzi: string, pinyin: string, meaning: string, partOfSpeech: string, example: string, examplePinyin: string, exampleMeaning: string): VocabularyItem => ({
  id: `ec1-lesson${lesson}-${slug}`, hanzi, pinyin, meaning, partOfSpeech, example, examplePinyin, exampleMeaning
});

const q = (lesson: number, slug: string, prompt: string, pinyin: string, options: string[], answer: string, feedback: string) => ({
  id: `l${lesson}-${slug}`, prompt, pinyin, options, answer, feedback
});

export const lessonContents16to25: Record<number, LessonContent> = {
  16: {
    id: 'emotional-chinese-1-16', number: 16, title: 'Bây giờ tớ ở hơi xa', titleChinese: '我现在住得有点儿远', topic: 'Nơi ở và chuyển nhà',
    objectives: ['Hỏi thăm bạn bè và nói về nơi ở.', 'Miêu tả hành động bằng bổ ngữ trạng thái.', 'Nói về việc chuyển nhà và thời gian đi lại.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 131–139 (PDF 150–158); workbook trang in 46–48 (PDF 51–53).
    dialogue: [
      { speaker: 'A', hanzi: '你最近怎么样？', pinyin: 'Nǐ zuìjìn zěnmeyàng?', meaning: 'Dạo này bạn thế nào?' },
      { speaker: 'B', hanzi: '我搬家了，现在住得有点儿远。', pinyin: 'Wǒ bānjiā le, xiànzài zhù de yǒudiǎnr yuǎn.', meaning: 'Mình chuyển nhà rồi, giờ ở hơi xa.' },
      { speaker: 'A', hanzi: '你每天几点出门？', pinyin: 'Nǐ měitiān jǐ diǎn chūmén?', meaning: 'Mỗi ngày bạn ra khỏi nhà lúc mấy giờ?' },
      { speaker: 'B', hanzi: '我七点就出门，路上要一个小时。', pinyin: 'Wǒ qī diǎn jiù chūmén, lùshang yào yí ge xiǎoshí.', meaning: 'Mình ra khỏi nhà lúc bảy giờ, đi đường mất một tiếng.' },
      { speaker: 'A', hanzi: '那你晚上一定很累吧。', pinyin: 'Nà nǐ wǎnshang yídìng hěn lèi ba.', meaning: 'Vậy buổi tối chắc bạn mệt lắm nhỉ.' }
    ],
    vocabulary: [
      v(16,'ban','搬','bān','dời, chuyển','động từ','他们明天搬家。','Tāmen míngtiān bānjiā.','Ngày mai họ chuyển nhà.'),
      v(16,'zhao','找','zhǎo','tìm kiếm','động từ','我在找新房子。','Wǒ zài zhǎo xīn fángzi.','Tôi đang tìm nhà mới.'),
      v(16,'fangzi','房子','fángzi','nhà, căn hộ','danh từ','这套房子很安静。','Zhè tào fángzi hěn ānjìng.','Căn hộ này rất yên tĩnh.'),
      v(16,'lei','累','lèi','mệt mỏi','tính từ','走了两个小时，我很累。','Zǒu le liǎng ge xiǎoshí, wǒ hěn lèi.','Đi bộ hai tiếng, tôi rất mệt.'),
      v(16,'si','死','sǐ','chết; dùng trong bổ ngữ mức độ','động từ','我累死了，想休息。','Wǒ lèi sǐ le, xiǎng xiūxi.','Tôi mệt chết đi được, muốn nghỉ.'),
      v(16,'mang','忙','máng','bận rộn','tính từ','她最近工作很忙。','Tā zuìjìn gōngzuò hěn máng.','Dạo này cô ấy rất bận.'),
      v(16,'rongyi','容易','róngyì','dễ dàng','tính từ','这里很容易找到。','Zhèlǐ hěn róngyì zhǎodào.','Chỗ này rất dễ tìm.'),
      v(16,'weishenme','为什么','wèishénme','tại sao','đại từ nghi vấn','你为什么搬家？','Nǐ wèishénme bānjiā?','Tại sao bạn chuyển nhà?'),
      v(16,'de','得','de / děi','trợ từ bổ ngữ trạng thái; phải','trợ từ / động từ năng nguyện','你得早点儿休息。','Nǐ děi zǎodiǎnr xiūxi.','Bạn phải nghỉ sớm một chút.'),
      v(16,'zhu','住','zhù','sống, ở','động từ','我住在学校附近。','Wǒ zhù zài xuéxiào fùjìn.','Tôi sống gần trường.'),
      v(16,'xiaoshi','小时','xiǎoshí','tiếng đồng hồ','danh từ chỉ thời lượng','从家到公司要一个小时。','Cóng jiā dào gōngsī yào yí ge xiǎoshí.','Từ nhà đến công ty mất một tiếng.'),
      v(16,'yinwei-suoyi','因为…所以…','yīnwèi…suǒyǐ…','bởi vì… cho nên…','liên từ','因为下雨，所以我坐车去。','Yīnwèi xiàyǔ, suǒyǐ wǒ zuò chē qù.','Vì trời mưa nên tôi đi xe.'),
      v(16,'mei','每','měi','mỗi, hằng','định từ','我每天七点起床。','Wǒ měitiān qī diǎn qǐchuáng.','Mỗi ngày tôi thức dậy lúc bảy giờ.'),
      v(16,'cai','才','cái','mới, mãi đến','phó từ','我晚上十点才回家。','Wǒ wǎnshang shí diǎn cái huí jiā.','Tối mười giờ tôi mới về nhà.'),
      v(16,'wan','晚','wǎn','muộn, tối','tính từ / danh từ thời gian','他今天回来得很晚。','Tā jīntiān huílái de hěn wǎn.','Hôm nay anh ấy về rất muộn.'),
      v(16,'xinku','辛苦','xīnkǔ','vất vả','tính từ','你每天通勤很辛苦。','Nǐ měitiān tōngqín hěn xīnkǔ.','Ngày nào bạn đi làm xa cũng vất vả.'),
      v(16,'zao','早','zǎo','sớm','tính từ','明天我得早一点儿出门。','Míngtiān wǒ děi zǎo yìdiǎnr chūmén.','Ngày mai tôi phải ra khỏi nhà sớm hơn một chút.')
    ],
    grammar: [
      { title: '16.1 Bổ ngữ trạng thái với 得', pattern: 'Động từ + 得 + phần miêu tả', explanation: '得 nối động từ với phần nêu cách thức hoặc mức độ thực hiện hành động.', example: '他说汉语说得很清楚。', examplePinyin: 'Tā shuō Hànyǔ shuō de hěn qīngchu.', exampleMeaning: 'Anh ấy nói tiếng Trung rất rõ.' },
      { title: '16.2 Nhấn mạnh mức độ với 死了', pattern: 'Tính từ / động từ + 死了', explanation: 'Cấu trúc khẩu ngữ dùng để nhấn mạnh mức độ rất cao.', example: '今天热死了。', examplePinyin: 'Jīntiān rè sǐ le.', exampleMeaning: 'Hôm nay nóng chết đi được.' },
      { title: '16.3 Mỗi với 每', pattern: '每 + lượng từ + danh từ thời gian', explanation: '每 đứng trước lượng từ và danh từ để nói “mỗi”.', example: '我每天坐地铁上班。', examplePinyin: 'Wǒ měitiān zuò dìtiě shàngbān.', exampleMeaning: 'Mỗi ngày tôi đi làm bằng tàu điện ngầm.' },
      { title: '16.4 Nguyên nhân và kết quả', pattern: '因为 + nguyên nhân，所以 + kết quả', explanation: 'Dùng cặp liên từ này để nêu nguyên nhân trước, kết quả sau.', example: '因为房子远，所以我得早起。', examplePinyin: 'Yīnwèi fángzi yuǎn, suǒyǐ wǒ děi zǎo qǐ.', exampleMeaning: 'Vì nhà xa nên tôi phải dậy sớm.' },
      { title: '16.5 Trợ động từ 得', pattern: 'Chủ ngữ + 得 + động từ', explanation: '得 đọc děi, diễn tả việc cần hoặc phải làm.', example: '我得找一套新房子。', examplePinyin: 'Wǒ děi zhǎo yí tào xīn fángzi.', exampleMeaning: 'Tôi phải tìm một căn nhà mới.' },
      { title: '16.6 Phân biệt 就 và 才', pattern: '就: sớm/nhanh; 才: muộn/mãi mới', explanation: '就 và 才 thường đặt trước động từ để thể hiện thời điểm sớm hơn hoặc muộn hơn dự kiến.', example: '他七点就出门，我九点才出门。', examplePinyin: 'Tā qī diǎn jiù chūmén, wǒ jiǔ diǎn cái chūmén.', exampleMeaning: 'Anh ấy ra khỏi nhà lúc bảy giờ, tôi mãi chín giờ mới đi.' }
    ],
    questions: [
      q(16,'state-de','他说汉语说 ___ 很清楚。','Tā shuō Hànyǔ shuō ___ hěn qīngchu.',['得','地','的'],'得','得 nối động từ với phần miêu tả cách nói.'),
      q(16,'degree-si','我今天累 ___ 了。','Wǒ jīntiān lèi ___ le.',['死','多','每'],'死','Tính từ + 死了 nhấn mạnh mức độ rất cao.'),
      q(16,'every-mei','我 ___ 天坐车上班。','Wǒ ___ tiān zuò chē shàngbān.',['每','才','早'],'每','每 đứng trước 天 tạo thành 每天.'),
      q(16,'cause-yinwei','___ 房子远，所以我得早起。','___ fángzi yuǎn, suǒyǐ wǒ děi zǎo qǐ.',['因为','虽然','正在'],'因为','因为 nêu nguyên nhân trước 所以.'),
      q(16,'must-dei','今天我 ___ 搬家。','Jīntiān wǒ ___ bānjiā.',['得','地','得了'],'得','Trợ động từ 得 đọc děi, nghĩa là phải.')
    ]
  },
  17: {
    id: 'emotional-chinese-1-17', number: 17, title: 'Sáng nay đã thay xong rồi', titleChinese: '今天早上就换好了', topic: 'Nhờ giúp đỡ và sửa chữa',
    objectives: ['Nhờ người khác giúp đỡ.', 'Hỏi và xác định đồ vật, sự việc.', 'Nói về khoảng thời gian ngắn và kết quả hoàn tất.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 140–148 (PDF 159–167); workbook trang in 49–51 (PDF 54–56).
    dialogue: [
      { speaker: 'A', hanzi: '你好，有事吗？', pinyin: 'Nǐ hǎo, yǒu shì ma?', meaning: 'Chào bạn, có việc gì không?' },
      { speaker: 'B', hanzi: '我的电脑坏了，你能帮我修一下吗？', pinyin: 'Wǒ de diànnǎo huài le, nǐ néng bāng wǒ xiū yíxià ma?', meaning: 'Máy tính của mình hỏng rồi, bạn sửa giúp một chút được không?' },
      { speaker: 'A', hanzi: '可以，我一会儿就来。', pinyin: 'Kěyǐ, wǒ yíhuìr jiù lái.', meaning: 'Được, lát nữa mình đến.' },
      { speaker: 'B', hanzi: '谢谢！我在房间等你。', pinyin: 'Xièxie! Wǒ zài fángjiān děng nǐ.', meaning: 'Cảm ơn! Mình đợi bạn ở trong phòng.' },
      { speaker: 'A', hanzi: '放心吧，我很快就到。', pinyin: 'Fàngxīn ba, wǒ hěn kuài jiù dào.', meaning: 'Yên tâm nhé, mình sẽ đến ngay.' }
    ],
    vocabulary: [
      v(17,'diannao','电脑','diànnǎo','máy tính','danh từ','我的电脑不能上网。','Wǒ de diànnǎo bù néng shàngwǎng.','Máy tính của tôi không vào mạng được.'),
      v(17,'yong','用','yòng','sử dụng, dùng','động từ','你会用这个软件吗？','Nǐ huì yòng zhège ruǎnjiàn ma?','Bạn biết dùng phần mềm này không?'),
      v(17,'yiqian','以前','yǐqián','trước đây, trước khi','danh từ thời gian','以前我住在学校附近。','Yǐqián wǒ zhù zài xuéxiào fùjìn.','Trước đây tôi sống gần trường.'),
      v(17,'shangwang','上网','shàngwǎng','lên mạng','động từ','我晚上常常上网。','Wǒ wǎnshang chángcháng shàngwǎng.','Buổi tối tôi thường lên mạng.'),
      v(17,'wang-net','网','wǎng','mạng, lưới','danh từ','这个网很慢。','Zhège wǎng hěn màn.','Mạng này rất chậm.'),
      v(17,'zhaoji','着急','zháojí','lo lắng, sốt ruột','tính từ / động từ','别着急，电脑马上就好。','Bié zháojí, diànnǎo mǎshàng jiù hǎo.','Đừng lo, máy tính sắp xong rồi.'),
      v(17,'xiu','修','xiū','sửa chữa','động từ','我帮你修电脑。','Wǒ bāng nǐ xiū diànnǎo.','Tôi sửa máy tính giúp bạn.'),
      v(17,'duochang','多长','duōcháng','dài bao lâu, dài bao nhiêu','đại từ nghi vấn','从家到学校多长时间？','Cóng jiā dào xuéxiào duōcháng shíjiān?','Từ nhà đến trường mất bao lâu?'),
      v(17,'chang','长','cháng','dài','tính từ','这条路很长。','Zhè tiáo lù hěn cháng.','Con đường này rất dài.'),
      v(17,'shijian','时间','shíjiān','thời gian','danh từ','我没有时间上网。','Wǒ méiyǒu shíjiān shàngwǎng.','Tôi không có thời gian lên mạng.'),
      v(17,'huai','坏','huài','hỏng, xấu','tính từ','空调坏了。','Kōngtiáo huài le.','Điều hòa hỏng rồi.'),
      v(17,'yihuir','一会儿','yíhuìr','một lúc, lát nữa','danh từ thời lượng','我一会儿给你打电话。','Wǒ yíhuìr gěi nǐ dǎ diànhuà.','Lát nữa tôi gọi cho bạn.'),
      v(17,'fangxin','放心','fàngxīn','yên tâm','động từ','你放心，我记得带钥匙。','Nǐ fàngxīn, wǒ jìde dài yàoshi.','Bạn yên tâm, tôi nhớ mang chìa khóa.'),
      v(17,'wang-forget','忘','wàng','quên','động từ','我忘了带钥匙。','Wǒ wàng le dài yàoshi.','Tôi quên mang chìa khóa.'),
      v(17,'dai','带','dài','mang theo','động từ','请带上你的电脑。','Qǐng dài shàng nǐ de diànnǎo.','Hãy mang theo máy tính của bạn.'),
      v(17,'yaoshi','钥匙','yàoshi','chìa khóa','danh từ','钥匙在桌子上。','Yàoshi zài zhuōzi shàng.','Chìa khóa ở trên bàn.'),
      v(17,'kaimen','开门','kāimén','mở cửa','động từ','请帮我开门。','Qǐng bāng wǒ kāimén.','Làm ơn mở cửa giúp tôi.'),
      v(17,'fangjian','房间','fángjiān','căn phòng','danh từ','我的房间在二楼。','Wǒ de fángjiān zài èr lóu.','Phòng của tôi ở tầng hai.'),
      v(17,'kongtiao','空调','kōngtiáo','điều hòa','danh từ','房间里的空调坏了。','Fángjiān lǐ de kōngtiáo huài le.','Điều hòa trong phòng bị hỏng.'),
      v(17,'na','哪','nǎ','nào','đại từ nghi vấn','你住在哪个房间？','Nǐ zhù zài nǎ ge fángjiān?','Bạn ở phòng nào?'),
      v(17,'chuangdan','床单','chuángdān','ga giường','danh từ','这张床单需要换。','Zhè zhāng chuángdān xūyào huàn.','Tấm ga giường này cần thay.'),
      v(17,'zang','脏','zāng','bẩn','tính từ','床单有点儿脏。','Chuángdān yǒudiǎnr zāng.','Ga giường hơi bẩn.'),
      v(17,'huan','换','huàn','đổi, thay','động từ','我今天换一张床单。','Wǒ jīntiān huàn yì zhāng chuángdān.','Hôm nay tôi thay một tấm ga giường.')
    ],
    grammar: [
      { title: '17.1 以前 chỉ thời gian trước đây', pattern: '以前 + mốc / câu', explanation: '以前 đứng trước mốc hoặc câu để nói về thời gian trước một thời điểm.', example: '以前我不用电脑工作。', examplePinyin: 'Yǐqián wǒ bú yòng diànnǎo gōngzuò.', exampleMeaning: 'Trước đây tôi không dùng máy tính để làm việc.' },
      { title: '17.2 Động từ ly hợp', pattern: 'Động từ + tân ngữ; lượng từ có thể chen giữa', explanation: 'Một số động từ gồm động từ và tân ngữ, như 开门; có thể thêm 一下 để làm lời nhờ nhẹ hơn.', example: '请你帮我开一下门。', examplePinyin: 'Qǐng nǐ bāng wǒ kāi yíxià mén.', exampleMeaning: 'Làm ơn mở cửa giúp tôi một chút.' },
      { title: '17.3 Hỏi lựa chọn với 哪', pattern: '哪 + lượng từ + danh từ', explanation: '哪 đứng trước lượng từ và danh từ để hỏi “nào”.', example: '你住哪个房间？', examplePinyin: 'Nǐ zhù nǎ ge fángjiān?', exampleMeaning: 'Bạn ở phòng nào?' },
      { title: '17.4 Bổ ngữ kết quả 好 và 完', pattern: 'Động từ + 好 / 完', explanation: '好 nhấn mạnh việc đã được làm ổn thỏa; 完 nhấn mạnh hoàn tất toàn bộ việc.', example: '电脑修好了，房间也打扫完了。', examplePinyin: 'Diànnǎo xiū hǎo le, fángjiān yě dǎsǎo wán le.', exampleMeaning: 'Máy tính sửa xong rồi, phòng cũng dọn xong rồi.' },
      { title: '17.5 一会儿 và 一下', pattern: '一会儿 = một lúc; 一下 = làm thử/làm một chút', explanation: '一会儿 thường chỉ thời lượng; 一下 theo sau động từ để làm câu nhẹ hoặc chỉ hành động ngắn.', example: '等一会儿，请帮我看一下电脑。', examplePinyin: 'Děng yíhuìr, qǐng bāng wǒ kàn yíxià diànnǎo.', exampleMeaning: 'Đợi một lát, làm ơn xem máy tính giúp tôi.' }
    ],
    questions: [
      q(17,'before-yq','___ 我住在这里，现在搬家了。','___ wǒ zhù zài zhèlǐ, xiànzài bānjiā le.',['以前','一会儿','哪'],'以前','以前 chỉ thời gian trước đây.'),
      q(17,'measure-yixia','请你帮我看 ___ 电脑。','Qǐng nǐ bāng wǒ kàn ___ diànnǎo.',['一下','一会儿','以前'],'一下','一下 theo sau động từ để lời nhờ nhẹ hơn.'),
      q(17,'which-na','你住在 ___ 个房间？','Nǐ zhù zài ___ ge fángjiān?',['哪','多长','什么时间'],'哪','哪 đứng trước lượng từ và danh từ.'),
      q(17,'result-hao','电脑修 ___ 了，可以用了。','Diànnǎo xiū ___ le, kěyǐ yòng le.',['好','完','坏'],'好','修好 diễn tả sửa xong và đã ổn.'),
      q(17,'duration-yihuir','我等你一 ___，你先别着急。','Wǒ děng nǐ yí ___, nǐ xiān bié zháojí.',['会儿','下','前'],'会儿','一会儿 chỉ một khoảng thời gian ngắn.')
    ]
  },
  18: {
    id: 'emotional-chinese-1-18', number: 18, title: 'Tôi hồi hộp đạp xe đến nhà cậu ấy', titleChinese: '我紧张地骑着自行车去他家', topic: 'Ghé thăm bạn và miêu tả hành động',
    objectives: ['Trò chuyện và ghé thăm bạn bè.', 'Miêu tả cách thức hoặc trạng thái của hành động.', 'Dùng 着 để nói hành động hoặc trạng thái đang tiếp diễn.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 149–156 (PDF 168–175); workbook trang in 52–54 (PDF 57–59).
    dialogue: [
      { speaker: 'A', hanzi: '你今天怎么来我家？', pinyin: 'Nǐ jīntiān zěnme lái wǒ jiā?', meaning: 'Hôm nay sao bạn đến nhà mình?' },
      { speaker: 'B', hanzi: '我骑着自行车来的。', pinyin: 'Wǒ qí zhe zìxíngchē lái de.', meaning: 'Mình đạp xe đến.' },
      { speaker: 'A', hanzi: '你看起来有点儿紧张。', pinyin: 'Nǐ kàn qǐlái yǒudiǎnr jǐnzhāng.', meaning: 'Trông bạn có vẻ hơi căng thẳng.' },
      { speaker: 'B', hanzi: '我刚见了前女友，不过她看起来很漂亮。', pinyin: 'Wǒ gāng jiàn le qián nǚyǒu, búguò tā kàn qǐlái hěn piàoliang.', meaning: 'Mình vừa gặp bạn gái cũ, nhưng cô ấy trông rất xinh.' },
      { speaker: 'A', hanzi: '进来吧，我们坐着聊一会儿。', pinyin: 'Jìnlái ba, wǒmen zuò zhe liáo yíhuìr.', meaning: 'Vào đi, chúng ta ngồi nói chuyện một lát.' }
    ],
    vocabulary: [
      v(18,'guniang','姑娘','gūniang','cô gái','danh từ','那个姑娘是我的同事。','Nà ge gūniang shì wǒ de tóngshì.','Cô gái kia là đồng nghiệp của tôi.'),
      v(18,'buguo','不过','búguò','nhưng, tuy nhiên','liên từ','今天很忙，不过我有时间。','Jīntiān hěn máng, búguò wǒ yǒu shíjiān.','Hôm nay rất bận, nhưng tôi có thời gian.'),
      v(18,'kanqilai','看起来','kàn qǐlái','trông có vẻ','cụm động từ','这件衣服看起来很漂亮。','Zhè jiàn yīfu kàn qǐlái hěn piàoliang.','Bộ quần áo này trông rất đẹp.'),
      v(18,'piaoliang','漂亮','piàoliang','xinh đẹp','tính từ','她今天穿得很漂亮。','Tā jīntiān chuān de hěn piàoliang.','Hôm nay cô ấy ăn mặc rất đẹp.'),
      v(18,'shou','手','shǒu','bàn tay','danh từ','他的手很冷。','Tā de shǒu hěn lěng.','Tay anh ấy rất lạnh.'),
      v(18,'na','拿','ná','cầm, lấy','động từ','她拿着一本词典。','Tā ná zhe yì běn cídiǎn.','Cô ấy đang cầm một quyển từ điển.'),
      v(18,'zhe','着','zhe','trợ từ chỉ trạng thái tiếp diễn','trợ từ','他坐着看书。','Tā zuò zhe kàn shū.','Anh ấy đang ngồi đọc sách.'),
      v(18,'qiannvyou','前女友','qián nǚyǒu','bạn gái cũ','danh từ','他昨天见了前女友。','Tā zuótiān jiàn le qián nǚyǒu.','Hôm qua anh ấy gặp bạn gái cũ.'),
      v(18,'haojiubujian','好久不见','hǎo jiǔ bú jiàn','lâu lắm không gặp','cụm chào hỏi','好久不见，你最近好吗？','Hǎo jiǔ bú jiàn, nǐ zuìjìn hǎo ma?','Lâu lắm không gặp, dạo này bạn khỏe không?'),
      v(18,'jiu','久','jiǔ','lâu','tính từ','我们很久没见面了。','Wǒmen hěn jiǔ méi jiànmiàn le.','Chúng tôi lâu rồi không gặp nhau.'),
      v(18,'shangge-xingqi','上个星期','shàng ge xīngqī','tuần trước','danh từ thời gian','上个星期我去朋友家。','Shàng ge xīngqī wǒ qù péngyou jiā.','Tuần trước tôi đến nhà bạn.'),
      v(18,'shihou','时候','shíhou','lúc, khi','danh từ thời gian','你来的时候给我打电话。','Nǐ lái de shíhou gěi wǒ dǎ diànhuà.','Khi bạn đến thì gọi điện cho tôi.'),
      v(18,'qianbi','铅笔','qiānbǐ','bút chì','danh từ','桌子上有一支铅笔。','Zhuōzi shàng yǒu yì zhī qiānbǐ.','Trên bàn có một chiếc bút chì.'),
      v(18,'cidian','词典','cídiǎn','từ điển','danh từ','这本词典是我的。','Zhè běn cídiǎn shì wǒ de.','Quyển từ điển này là của tôi.'),
      v(18,'fang','放','fàng','đặt, để','động từ','请把书放在桌子上。','Qǐng bǎ shū fàng zài zhuōzi shàng.','Hãy đặt sách lên bàn.'),
      v(18,'yizi','椅子','yǐzi','ghế','danh từ','房间里有两把椅子。','Fángjiān lǐ yǒu liǎng bǎ yǐzi.','Trong phòng có hai chiếc ghế.'),
      v(18,'tang','躺','tǎng','nằm','động từ','他躺在沙发上休息。','Tā tǎng zài shāfā shàng xiūxi.','Anh ấy nằm nghỉ trên ghế sofa.'),
      v(18,'jinzhang','紧张','jǐnzhāng','căng thẳng, hồi hộp','tính từ','第一次见面，我有点儿紧张。','Dì-yī cì jiànmiàn, wǒ yǒudiǎnr jǐnzhāng.','Lần đầu gặp mặt, tôi hơi hồi hộp.'),
      v(18,'de','地','de','trợ từ nối trạng ngữ với động từ','trợ từ','她认真地看书。','Tā rènzhēn de kàn shū.','Cô ấy chăm chú đọc sách.'),
      v(18,'zuqiusai','足球赛','zúqiúsài','trận đấu bóng đá','danh từ','我们晚上看足球赛。','Wǒmen wǎnshang kàn zúqiúsài.','Tối nay chúng tôi xem bóng đá.')
    ],
    grammar: [
      { title: '18.1 Nhận xét với 看起来', pattern: 'Chủ ngữ + 看起来 + tính từ', explanation: '看起来 dùng để nêu ấn tượng hoặc nhận xét dựa trên điều nhìn thấy.', example: '他看起来很累。', examplePinyin: 'Tā kàn qǐlái hěn lèi.', exampleMeaning: 'Anh ấy trông có vẻ rất mệt.' },
      { title: '18.2 Trạng thái tiếp diễn với 着', pattern: 'Động từ + 着', explanation: '着 theo sau động từ để diễn tả trạng thái đang duy trì hoặc hành động nền.', example: '她拿着词典站在门口。', examplePinyin: 'Tā ná zhe cídiǎn zhàn zài ménkǒu.', exampleMeaning: 'Cô ấy cầm từ điển đứng ở cửa.' },
      { title: '18.3 Trạng ngữ với 地', pattern: 'Tính từ / cụm miêu tả + 地 + động từ', explanation: '地 biến phần miêu tả thành trạng ngữ đứng trước động từ.', example: '他紧张地走进房间。', examplePinyin: 'Tā jǐnzhāng de zǒu jìn fángjiān.', exampleMeaning: 'Anh ấy căng thẳng bước vào phòng.' },
      { title: '18.4 Mốc thời gian với 的时候', pattern: 'Động từ / mệnh đề + 的时候', explanation: '的时候 theo sau cụm chỉ sự việc để nói “khi/lúc”.', example: '我看足球赛的时候，他来了。', examplePinyin: 'Wǒ kàn zúqiúsài de shíhou, tā lái le.', exampleMeaning: 'Khi tôi đang xem bóng đá thì anh ấy đến.' }
    ],
    questions: [
      q(18,'impression-kanqilai','她 ___ 很漂亮。','Tā ___ hěn piàoliang.',['看起来','着','时候'],'看起来','看起来 dùng để nêu ấn tượng.'),
      q(18,'ongoing-zhe','他坐 ___ 看书。','Tā zuò ___ kàn shū.',['着','地','久'],'着','着 theo sau động từ để chỉ trạng thái tiếp diễn.'),
      q(18,'adverbial-de','她认真 ___ 看词典。','Tā rènzhēn ___ kàn cídiǎn.',['地','得','的'],'地','地 nối trạng ngữ miêu tả với động từ.'),
      q(18,'when-shihou','我回家的 ___，他正在看书。','Wǒ huí jiā de ___, tā zhèngzài kàn shū.',['时候','看起来','不过'],'时候','的 + 时候 tạo cụm “khi/lúc”.'),
      q(18,'contrast-buguo','我有点儿紧张，___ 我还是想见她。','Wǒ yǒudiǎnr jǐnzhāng, ___ wǒ háishi xiǎng jiàn tā.',['不过','着','地'],'不过','不过 nối hai ý tương phản nhẹ.')
    ]
  },
  19: {
    id: 'emotional-chinese-1-19', number: 19, title: 'Tôi mới chỉ đến Trung Quốc một lần', titleChinese: '我才去过一次中国', topic: 'Du lịch và trải nghiệm',
    objectives: ['Trò chuyện về chuyến du lịch và địa điểm đã đến.', 'Nói số lần thực hiện một hành động.', 'Ước lượng số lượng hoặc khoảng cách.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 157–165 (PDF 176–184); workbook trang in 55–57 (PDF 60–62).
    dialogue: [
      { speaker: 'A', hanzi: '你去过中国吗？', pinyin: 'Nǐ qù guo Zhōngguó ma?', meaning: 'Bạn từng đến Trung Quốc chưa?' },
      { speaker: 'B', hanzi: '我才去过一次，去年去了北京。', pinyin: 'Wǒ cái qù guo yí cì, qùnián qù le Běijīng.', meaning: 'Mình mới đến một lần, năm ngoái đã đi Bắc Kinh.' },
      { speaker: 'A', hanzi: '北方冬天会下雪吗？', pinyin: 'Běifāng dōngtiān huì xiàxuě ma?', meaning: 'Mùa đông ở miền Bắc có tuyết không?' },
      { speaker: 'B', hanzi: '会，天气特别冷。', pinyin: 'Huì, tiānqì tèbié lěng.', meaning: 'Có, thời tiết đặc biệt lạnh.' },
      { speaker: 'A', hanzi: '你坐飞机去的吗？', pinyin: 'Nǐ zuò fēijī qù de ma?', meaning: 'Bạn đi bằng máy bay à?' }
    ],
    vocabulary: [
      v(19,'lvyou','旅游','lǚyóu','du lịch','động từ','我们暑假去中国旅游。','Wǒmen shǔjià qù Zhōngguó lǚyóu.','Nghỉ hè chúng tôi đi du lịch Trung Quốc.'),
      v(19,'nian','年','nián','năm','danh từ thời gian','我在北京住了一年。','Wǒ zài Běijīng zhù le yì nián.','Tôi đã sống ở Bắc Kinh một năm.'),
      v(19,'butong','不同','bùtóng','khác nhau','tính từ','南方和北方的天气不同。','Nánfāng hé běifāng de tiānqì bùtóng.','Thời tiết miền Nam và miền Bắc khác nhau.'),
      v(19,'guojia','国家','guójiā','đất nước, quốc gia','danh từ','你去过几个国家？','Nǐ qù guo jǐ ge guójiā?','Bạn từng đến mấy nước rồi?'),
      v(19,'qunian','去年','qùnián','năm ngoái','danh từ thời gian','去年我去了上海。','Qùnián wǒ qù le Shànghǎi.','Năm ngoái tôi đã đến Thượng Hải.'),
      v(19,'guo','过','guo','đánh dấu trải nghiệm đã từng','trợ từ động thái','我坐过火车去旅行。','Wǒ zuò guo huǒchē qù lǚxíng.','Tôi từng đi du lịch bằng tàu hỏa.'),
      v(19,'beifang','北方','běifāng','miền Bắc','danh từ chỉ nơi chốn','北方冬天常常下雪。','Běifāng dōngtiān chángcháng xiàxuě.','Miền Bắc mùa đông thường có tuyết.'),
      v(19,'xiaxue','下雪','xiàxuě','tuyết rơi','động từ','明天北方会下雪。','Míngtiān běifāng huì xiàxuě.','Ngày mai miền Bắc sẽ có tuyết.'),
      v(19,'tebie','特别','tèbié','đặc biệt, rất','phó từ / tính từ','那里冬天特别冷。','Nàlǐ dōngtiān tèbié lěng.','Mùa đông ở đó rất lạnh.'),
      v(19,'feiji','飞机','fēijī','máy bay','danh từ','我们坐飞机去广州。','Wǒmen zuò fēijī qù Guǎngzhōu.','Chúng tôi đi Quảng Châu bằng máy bay.'),
      v(19,'huoche','火车','huǒchē','tàu hỏa','danh từ','火车站离宾馆很近。','Huǒchēzhàn lí bīnguǎn hěn jìn.','Ga tàu cách khách sạn rất gần.'),
      v(19,'binguan','宾馆','bīnguǎn','khách sạn','danh từ','我已经订好宾馆了。','Wǒ yǐjīng dìng hǎo bīnguǎn le.','Tôi đã đặt khách sạn xong rồi.'),
      v(19,'ding','订','dìng','đặt, đặt trước','động từ','她订了两张火车票。','Tā dìng le liǎng zhāng huǒchē piào.','Cô ấy đặt hai vé tàu.'),
      v(19,'chuzuche','出租车','chūzūchē','taxi','danh từ','我们坐出租车去机场。','Wǒmen zuò chūzūchē qù jīchǎng.','Chúng tôi đi taxi đến sân bay.'),
      v(19,'jichang','机场','jīchǎng','sân bay','danh từ','机场离市中心很远。','Jīchǎng lí shì zhōngxīn hěn yuǎn.','Sân bay cách trung tâm thành phố rất xa.')
    ],
    grammar: [
      { title: '19.1 Câu hỏi phản vấn với 不是…吗', pattern: '不是 + mệnh đề + 吗？', explanation: 'Dùng để hỏi lại điều người nói cho rằng đã biết hoặc đã xảy ra.', example: '你不是去过北京吗？', examplePinyin: 'Nǐ bú shì qù guo Běijīng ma?', exampleMeaning: 'Chẳng phải bạn từng đến Bắc Kinh rồi sao?' },
      { title: '19.2 Trải nghiệm với 过 và 了', pattern: 'Động từ + 过 + tân ngữ + 了', explanation: '过 đánh dấu trải nghiệm đã từng; 了 cuối câu có thể nhấn mạnh tình huống hiện tại liên quan.', example: '我去过一次中国了。', examplePinyin: 'Wǒ qù guo yí cì Zhōngguó le.', exampleMeaning: 'Tôi từng đến Trung Quốc một lần rồi.' },
      { title: '19.3 才 chỉ mức độ ít hoặc thời điểm muộn', pattern: '才 + số lượng / động từ', explanation: '才 có thể nhấn mạnh số lượng ít hoặc việc xảy ra muộn hơn dự kiến.', example: '我才去过一次中国。', examplePinyin: 'Wǒ cái qù guo yí cì Zhōngguó.', exampleMeaning: 'Tôi mới chỉ đến Trung Quốc một lần.' },
      { title: '19.4 Bổ ngữ động lượng', pattern: 'Động từ + số + 次 / 趟', explanation: 'Lượng từ động lượng đứng sau động từ để đếm số lần hoặc chuyến thực hiện hành động.', example: '我去过中国两次。', examplePinyin: 'Wǒ qù guo Zhōngguó liǎng cì.', exampleMeaning: 'Tôi từng đến Trung Quốc hai lần.' },
      { title: '19.5 Ước lượng hai số liền kề', pattern: 'Số + số liền kề + lượng từ', explanation: 'Hai số đứng cạnh nhau biểu thị khoảng ước lượng giữa hai số đó.', example: '从机场到宾馆要四五十分钟。', examplePinyin: 'Cóng jīchǎng dào bīnguǎn yào sì wǔ shí fēnzhōng.', exampleMeaning: 'Từ sân bay đến khách sạn mất khoảng bốn, năm mươi phút.' }
    ],
    questions: [
      q(19,'rhetorical-bushi','你 ___ 去过中国吗？','Nǐ ___ qù guo Zhōngguó ma?',['不是','才','特别'],'不是','不是…吗 dùng để hỏi phản vấn.'),
      q(19,'experience-guo','我去 ___ 北京。','Wǒ qù ___ Běijīng.',['过','了','才'],'过','过 đánh dấu trải nghiệm đã từng.'),
      q(19,'only-cai','我 ___ 去过一次。','Wǒ ___ qù guo yí cì.',['才','特别','去年'],'才','才 nhấn mạnh số lần ít.'),
      q(19,'count-ci','我坐飞机去过中国两 ___。','Wǒ zuò fēijī qù guo Zhōngguó liǎng ___.',['次','年','个'],'次','次 là lượng từ đếm số lần.'),
      q(19,'approximate','从机场到市区要四 ___ 分钟。','Cóng jīchǎng dào shìqū yào sì ___ fēnzhōng.',['五十','一次','特别'],'五十','Hai số liền nhau tạo lượng ước chừng.')
    ]
  },
  20: {
    id: 'emotional-chinese-1-20', number: 20, title: 'Đã 9 giờ rồi, sao còn chưa đến lớp?', titleChinese: '都九点了，怎么还没来上课？', topic: 'Sức khỏe và đi khám bệnh',
    objectives: ['Hỏi thăm sức khỏe và trao đổi khi đi khám.', 'Nói các hành động diễn ra nối tiếp nhau.', 'Dùng 都…了, 怎么 và 一…就… trong ngữ cảnh phù hợp.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 166–173 (PDF 185–192); workbook trang in 58–60 (PDF 63–65).
    dialogue: [
      { speaker: 'A', hanzi: '你怎么还没来上课？都九点了。', pinyin: 'Nǐ zěnme hái méi lái shàngkè? Dōu jiǔ diǎn le.', meaning: 'Sao bạn còn chưa đến lớp? Đã chín giờ rồi.' },
      { speaker: 'B', hanzi: '我孩子发烧了，我得带他去看医生。', pinyin: 'Wǒ háizi fāshāo le, wǒ děi dài tā qù kàn yīshēng.', meaning: 'Con tôi bị sốt, tôi phải đưa con đi khám.' },
      { speaker: 'A', hanzi: '医生怎么说？', pinyin: 'Yīshēng zěnme shuō?', meaning: 'Bác sĩ nói sao?' },
      { speaker: 'B', hanzi: '量了体温，开了药，我们一回家就吃药。', pinyin: 'Liáng le tǐwēn, kāi le yào, wǒmen yì huí jiā jiù chī yào.', meaning: 'Đo thân nhiệt, kê thuốc xong, vừa về nhà là chúng tôi uống thuốc.' },
      { speaker: 'A', hanzi: '希望孩子很快就好。', pinyin: 'Xīwàng háizi hěn kuài jiù hǎo.', meaning: 'Mong con bạn sớm khỏe lại.' }
    ],
    vocabulary: [
      v(20,'nin','您','nín','ngài, ông/bà (lịch sự)','đại từ','您好，请坐。','Nín hǎo, qǐng zuò.','Xin chào ông/bà, mời ngồi.'),
      v(20,'haizi','孩子','háizi','con, đứa trẻ','danh từ','孩子今天不舒服。','Háizi jīntiān bù shūfu.','Hôm nay đứa trẻ không khỏe.'),
      v(20,'youyong','游泳','yóuyǒng','bơi','động từ','我弟弟会游泳。','Wǒ dìdi huì yóuyǒng.','Em trai tôi biết bơi.'),
      v(20,'shui','水','shuǐ','nước','danh từ','请喝点儿水。','Qǐng hē diǎnr shuǐ.','Mời uống chút nước.'),
      v(20,'yanjing','眼睛','yǎnjing','đôi mắt','danh từ','我的眼睛有点儿疼。','Wǒ de yǎnjing yǒudiǎnr téng.','Mắt tôi hơi đau.'),
      v(20,'bian','变','biàn','biến đổi, thay đổi','động từ','天气变冷了。','Tiānqì biàn lěng le.','Thời tiết trở lạnh rồi.'),
      v(20,'yisheng','医生','yīshēng','bác sĩ','danh từ','医生正在看病人。','Yīshēng zhèngzài kàn bìngrén.','Bác sĩ đang khám bệnh nhân.'),
      v(20,'qizi','妻子','qīzi','vợ','danh từ','他的妻子是医生。','Tā de qīzi shì yīshēng.','Vợ anh ấy là bác sĩ.'),
      v(20,'didi','弟弟','dìdi','em trai','danh từ','我弟弟今天去学校。','Wǒ dìdi jīntiān qù xuéxiào.','Em trai tôi hôm nay đi học.'),
      v(20,'jieshao','介绍','jièshào','giới thiệu','động từ','我给您介绍一下医生。','Wǒ gěi nín jièshào yíxià yīshēng.','Tôi xin giới thiệu bác sĩ với ông/bà.'),
      v(20,'fashao','发烧','fāshāo','sốt','động từ','孩子昨天晚上发烧了。','Háizi zuótiān wǎnshang fāshāo le.','Tối qua đứa trẻ bị sốt.'),
      v(20,'shengbing','生病','shēngbìng','bị ốm, mắc bệnh','động từ','他生病了，今天没上班。','Tā shēngbìng le, jīntiān méi shàngbān.','Anh ấy bị ốm nên hôm nay không đi làm.'),
      v(20,'bing','病','bìng','bệnh, ốm','danh từ / động từ','她病了，正在家休息。','Tā bìng le, zhèngzài jiā xiūxi.','Cô ấy bị ốm và đang nghỉ ở nhà.'),
      v(20,'kesou','咳嗽','késou','ho','động từ','他晚上一直咳嗽。','Tā wǎnshang yìzhí késou.','Buổi tối anh ấy ho mãi.'),
      v(20,'tou','头','tóu','đầu','danh từ','我头疼，想休息。','Wǒ tóu téng, xiǎng xiūxi.','Tôi đau đầu, muốn nghỉ.'),
      v(20,'teng','疼','téng','đau','tính từ / động từ','我的腿有点儿疼。','Wǒ de tuǐ yǒudiǎnr téng.','Chân tôi hơi đau.'),
      v(20,'liang','量','liáng','đo','động từ','护士给孩子量体温。','Hùshi gěi háizi liáng tǐwēn.','Y tá đo thân nhiệt cho đứa trẻ.'),
      v(20,'tiwen','体温','tǐwēn','thân nhiệt','danh từ','孩子的体温不高。','Háizi de tǐwēn bù gāo.','Thân nhiệt của đứa trẻ không cao.'),
      v(20,'zheme','这么','zhème','thế này, như vậy','đại từ chỉ mức độ','这么冷，你多穿一点儿。','Zhème lěng, nǐ duō chuān yìdiǎnr.','Lạnh thế này, bạn mặc thêm một chút.'),
      v(20,'kaiyao','开药','kāi yào','kê đơn thuốc','động từ','医生给我开了三种药。','Yīshēng gěi wǒ kāi le sān zhǒng yào.','Bác sĩ kê cho tôi ba loại thuốc.'),
      v(20,'zhong','种','zhǒng','loại','lượng từ','这种药一天吃三次。','Zhè zhǒng yào yì tiān chī sān cì.','Loại thuốc này uống ba lần một ngày.'),
      v(20,'pian','片','piàn','viên (thuốc); miếng','lượng từ','每次吃两片。','Měi cì chī liǎng piàn.','Mỗi lần uống hai viên.')
    ],
    grammar: [
      { title: '20.1 都…了 diễn tả tình huống đã đến mức', pattern: '都 + thời gian / số lượng + 了', explanation: 'Dùng 都…了 để nhấn mạnh thời điểm hoặc tình huống đã đến mà việc mong đợi chưa xảy ra.', example: '都九点了，他怎么还没来？', examplePinyin: 'Dōu jiǔ diǎn le, tā zěnme hái méi lái?', exampleMeaning: 'Đã chín giờ rồi, sao anh ấy vẫn chưa đến?' },
      { title: '20.2 怎么 hỏi nguyên nhân', pattern: '怎么 + mệnh đề？', explanation: '怎么 ở đây hỏi lý do, dịch là “sao/tại sao”.', example: '你怎么没去看医生？', examplePinyin: 'Nǐ zěnme méi qù kàn yīshēng?', exampleMeaning: 'Sao bạn không đi khám bác sĩ?' },
      { title: '20.3 Hai việc nối tiếp với 一…就…', pattern: '一 + hành động 1 + 就 + hành động 2', explanation: 'Cấu trúc nêu việc thứ hai xảy ra ngay sau việc thứ nhất.', example: '我一回家就给孩子吃药。', examplePinyin: 'Wǒ yì huí jiā jiù gěi háizi chī yào.', exampleMeaning: 'Vừa về nhà là tôi cho con uống thuốc.' }
    ],
    questions: [
      q(20,'already-dou','___九点了，他怎么还没来？','___ jiǔ diǎn le, tā zěnme hái méi lái?',['都','才','每'],'都','都…了 nhấn mạnh thời gian đã đến.'),
      q(20,'why-zenme','你 ___ 没去看医生？','Nǐ ___ méi qù kàn yīshēng?',['怎么','这么','一会儿'],'怎么','怎么 có thể hỏi lý do.'),
      q(20,'immediate-jiu','我一回家 ___ 吃药。','Wǒ yì huí jiā ___ chī yào.',['就','才','又'],'就','一…就… diễn tả hành động nối tiếp ngay.'),
      q(20,'measure-temperature','护士给孩子 ___ 体温。','Hùshi gěi háizi ___ tǐwēn.',['量','发烧','疼'],'量','量体温 nghĩa là đo thân nhiệt.'),
      q(20,'medicine-counter','每次吃两 ___。','Měi cì chī liǎng ___.',['片','种','位'],'片','片 là lượng từ cho viên thuốc.')
    ]
  },
  21: {
    id: 'emotional-chinese-1-21', number: 21, title: 'Tôi muốn mua hai vé đi Quảng Châu', titleChinese: '我要买两张去广州的票', topic: 'Mua vé và đi lại',
    objectives: ['Hỏi mua vé tàu hoặc vé máy bay.', 'Nói cách thanh toán/đổi trả vé trong tình huống giao dịch.', 'Dùng 虽然…但是… và các cách ước lượng.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 174–183 (PDF 193–202); workbook trang in 61–63 (PDF 66–68).
    dialogue: [
      { speaker: 'A', hanzi: '您好，我要买两张去广州的高铁票。', pinyin: 'Nín hǎo, wǒ yào mǎi liǎng zhāng qù Guǎngzhōu de gāotiě piào.', meaning: 'Xin chào, tôi muốn mua hai vé tàu cao tốc đi Quảng Châu.' },
      { speaker: 'B', hanzi: '您想坐几点的车？', pinyin: 'Nín xiǎng zuò jǐ diǎn de chē?', meaning: 'Ông/bà muốn đi chuyến mấy giờ?' },
      { speaker: 'A', hanzi: '虽然今天的票贵一点儿，但是时间很合适。', pinyin: 'Suīrán jīntiān de piào guì yìdiǎnr, dànshì shíjiān hěn héshì.', meaning: 'Tuy vé hôm nay đắt hơn một chút nhưng giờ đi rất phù hợp.' },
      { speaker: 'B', hanzi: '好的，两张票一共五百多块。', pinyin: 'Hǎo de, liǎng zhāng piào yígòng wǔbǎi duō kuài.', meaning: 'Được, hai vé tổng cộng hơn năm trăm tệ.' },
      { speaker: 'A', hanzi: '我应该几点到车站？', pinyin: 'Wǒ yīnggāi jǐ diǎn dào chēzhàn?', meaning: 'Tôi nên đến nhà ga lúc mấy giờ?' }
    ],
    vocabulary: [
      v(21,'gaotie','高铁','gāotiě','tàu cao tốc','danh từ','我们坐高铁去广州。','Wǒmen zuò gāotiě qù Guǎngzhōu.','Chúng tôi đi Quảng Châu bằng tàu cao tốc.'),
      v(21,'mai','卖','mài','bán','động từ','窗口卖火车票。','Chuāngkǒu mài huǒchē piào.','Quầy bán vé tàu.'),
      v(21,'kuaisu','快速','kuàisù','nhanh chóng','tính từ / phó từ','高铁快速开往广州。','Gāotiě kuàisù kāiwǎng Guǎngzhōu.','Tàu cao tốc nhanh chóng đi về phía Quảng Châu.'),
      v(21,'suiran-danshi','虽然…但是…','suīrán…dànshì…','mặc dù… nhưng…','liên từ','虽然票贵，但是很方便。','Suīrán piào guì, dànshì hěn fāngbiàn.','Tuy vé đắt nhưng rất tiện.'),
      v(21,'kai','开','kāi','lái, điều khiển','động từ','他会开车去车站。','Tā huì kāi chē qù chēzhàn.','Anh ấy biết lái xe đến nhà ga.'),
      v(21,'jiage','价格','jiàgé','giá cả','danh từ','这张票的价格不高。','Zhè zhāng piào de jiàgé bù gāo.','Giá vé này không cao.'),
      v(21,'tang','趟','tàng','chuyến (lượng từ)','lượng từ động lượng','我去过广州两趟。','Wǒ qù guo Guǎngzhōu liǎng tàng.','Tôi đã đến Quảng Châu hai chuyến.'),
      v(21,'yingzuo','硬座','yìngzuò','ghế cứng','danh từ','硬座便宜一些。','Yìngzuò piányi yìxiē.','Ghế cứng rẻ hơn một chút.'),
      v(21,'ruanzuo','软座','ruǎnzuò','ghế mềm','danh từ','我想买软座票。','Wǒ xiǎng mǎi ruǎnzuò piào.','Tôi muốn mua vé ghế mềm.'),
      v(21,'yinei','以内','yǐnèi','trong vòng, trong phạm vi','từ chỉ phạm vi','车站在五公里以内。','Chēzhàn zài wǔ gōnglǐ yǐnèi.','Nhà ga nằm trong phạm vi năm ki-lô-mét.'),
      v(21,'yinggai','应该','yīnggāi','nên, cần','động từ năng nguyện','你应该早点儿买票。','Nǐ yīnggāi zǎodiǎnr mǎi piào.','Bạn nên mua vé sớm.'),
      v(21,'yuding','预订','yùdìng','đặt trước','động từ','我在网上预订了车票。','Wǒ zài wǎngshàng yùdìng le chēpiào.','Tôi đã đặt vé tàu trên mạng.'),
      v(21,'jishi','急事','jíshì','việc gấp','danh từ','他有急事，先走了。','Tā yǒu jíshì, xiān zǒu le.','Anh ấy có việc gấp nên đi trước.'),
      v(21,'bangmang','帮忙','bāngmáng','giúp đỡ','động từ','请你帮忙买两张票。','Qǐng nǐ bāngmáng mǎi liǎng zhāng piào.','Làm ơn giúp mua hai vé.')
    ],
    grammar: [
      { title: '21.1 Nhượng bộ với 虽然…但是…', pattern: '虽然 + ý 1，但是 + ý tương phản', explanation: 'Cặp liên từ nêu một sự việc trước rồi đưa ra ý trái chiều sau.', example: '虽然票贵，但是时间很合适。', examplePinyin: 'Suīrán piào guì, dànshì shíjiān hěn héshì.', exampleMeaning: 'Tuy vé đắt nhưng giờ đi rất phù hợp.' },
      { title: '21.2 Giới hạn với 以内', pattern: 'Số lượng / phạm vi + 以内', explanation: '以内 đặt sau số hoặc phạm vi để chỉ giới hạn “trong vòng”.', example: '车站在十公里以内。', examplePinyin: 'Chēzhàn zài shí gōnglǐ yǐnèi.', exampleMeaning: 'Nhà ga ở trong vòng mười ki-lô-mét.' },
      { title: '21.3 Ước lượng với 多', pattern: 'Số + lượng từ + 多', explanation: '多 đứng sau số và lượng từ để chỉ nhiều hơn mức đó nhưng chưa xác định chính xác.', example: '两张票五百多块。', examplePinyin: 'Liǎng zhāng piào wǔbǎi duō kuài.', exampleMeaning: 'Hai vé hơn năm trăm tệ.' },
      { title: '21.4 Khuyên hoặc dự đoán với 应该', pattern: '应该 + động từ / tính từ', explanation: '应该 thường diễn tả điều nên làm hoặc điều có khả năng đúng.', example: '你应该提前到车站。', examplePinyin: 'Nǐ yīnggāi tíqián dào chēzhàn.', exampleMeaning: 'Bạn nên đến nhà ga trước.' }
    ],
    questions: [
      q(21,'although-suiran','___票贵，但是时间合适。','___ piào guì, dànshì shíjiān héshì.',['虽然','因为','如果'],'虽然','虽然 mở vế nhượng bộ trước 但是.'),
      q(21,'within-yinei','车站在五公里 ___。','Chēzhàn zài wǔ gōnglǐ ___.',['以内','以前','以后'],'以内','以内 diễn tả giới hạn trong phạm vi.'),
      q(21,'estimate-duo','两张票要五百 ___ 块。','Liǎng zhāng piào yào wǔbǎi ___ kuài.',['多','趟','以内'],'多','多 sau số và lượng từ diễn tả số ước lượng.'),
      q(21,'should-yinggai','你 ___ 提前买票。','Nǐ ___ tíqián mǎi piào.',['应该','虽然','快速'],'应该','应该 diễn tả điều nên làm.'),
      q(21,'trip-counter','我去过广州两 ___。','Wǒ qù guo Guǎngzhōu liǎng ___.',['趟','张','以内'],'趟','趟 là lượng từ đếm chuyến đi.')
    ]
  },
  22: {
    id: 'emotional-chinese-1-22', number: 22, title: 'Một phòng đơn giá ba trăm tệ một ngày', titleChinese: '一间单人房三百块一天', topic: 'Đặt phòng khách sạn',
    objectives: ['Hỏi giá và đặt loại phòng ở khách sạn.', 'Nói về check-in, check-out và dịch vụ.', 'Dùng bổ ngữ xu hướng để diễn tả hướng chuyển động.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 184–192 (PDF 203–211); workbook trang in 64–66 (PDF 69–71).
    dialogue: [
      { speaker: 'A', hanzi: '您好，请问还有单人房吗？', pinyin: 'Nín hǎo, qǐngwèn hái yǒu dānrénfáng ma?', meaning: 'Xin chào, cho hỏi còn phòng đơn không?' },
      { speaker: 'B', hanzi: '有，一间三百块一天。', pinyin: 'Yǒu, yì jiān sān bǎi kuài yì tiān.', meaning: 'Còn, một phòng ba trăm tệ một ngày.' },
      { speaker: 'A', hanzi: '我从今天起住三天。', pinyin: 'Wǒ cóng jīntiān qǐ zhù sān tiān.', meaning: 'Tôi ở ba ngày kể từ hôm nay.' },
      { speaker: 'B', hanzi: '请把护照和表填好，再拿房卡上去。', pinyin: 'Qǐng bǎ hùzhào hé biǎo tián hǎo, zài ná fángkǎ shàngqù.', meaning: 'Xin điền hộ chiếu và mẫu đơn xong, rồi cầm thẻ phòng đi lên.' },
      { speaker: 'A', hanzi: '电梯在哪儿？', pinyin: 'Diàntī zài nǎr?', meaning: 'Thang máy ở đâu?' }
    ],
    vocabulary: [
      v(22,'huanghe','黄河','Huánghé','sông Hoàng Hà','danh từ riêng','黄河很有名。','Huánghé hěn yǒumíng.','Sông Hoàng Hà rất nổi tiếng.'),
      v(22,'jiudian','酒店','jiǔdiàn','khách sạn','danh từ','这家酒店离车站很近。','Zhè jiā jiǔdiàn lí chēzhàn hěn jìn.','Khách sạn này gần nhà ga.'),
      v(22,'wei','位','wèi','vị (lượng từ lịch sự cho người)','lượng từ','我们酒店有三位客人。','Wǒmen jiǔdiàn yǒu sān wèi kèrén.','Khách sạn chúng tôi có ba vị khách.'),
      v(22,'biaozhun','标准','biāozhǔn','tiêu chuẩn','danh từ / tính từ','这间房符合标准。','Zhè jiān fáng fúhé biāozhǔn.','Phòng này đạt tiêu chuẩn.'),
      v(22,'shuangrenjian','双人间','shuāngrénjiān','phòng đôi','danh từ','我想订一间双人间。','Wǒ xiǎng dìng yì jiān shuāngrénjiān.','Tôi muốn đặt một phòng đôi.'),
      v(22,'ruzhu','入住','rùzhù','nhận phòng, check-in','động từ','客人下午三点入住。','Kèrén xiàwǔ sān diǎn rùzhù.','Khách nhận phòng lúc ba giờ chiều.'),
      v(22,'congqi','从…起','cóng…qǐ','kể từ, bắt đầu từ','cấu trúc giới từ','从今天起，我住三天。','Cóng jīntiān qǐ, wǒ zhù sān tiān.','Kể từ hôm nay, tôi ở ba ngày.'),
      v(22,'kong','空','kōng','trống','tính từ','还有空房间吗？','Hái yǒu kòng fángjiān ma?','Còn phòng trống không?'),
      v(22,'buhaoyisi','不好意思','bù hǎoyìsi','xin lỗi, ngại quá','cụm từ','不好意思，我来晚了。','Bù hǎoyìsi, wǒ lái wǎn le.','Xin lỗi, tôi đến muộn.'),
      v(22,'jian','间','jiān','gian, phòng (lượng từ)','lượng từ','这间房很安静。','Zhè jiān fáng hěn ānjìng.','Phòng này rất yên tĩnh.'),
      v(22,'dachuangjian','大床间','dàchuángjiān','phòng có giường lớn','danh từ','大床间一天多少钱？','Dàchuángjiān yì tiān duōshao qián?','Phòng giường lớn giá bao nhiêu một ngày?'),
      v(22,'mianfei','免费','miǎnfèi','miễn phí','tính từ / động từ','早餐是免费的。','Zǎocān shì miǎnfèi de.','Bữa sáng được miễn phí.'),
      v(22,'quxiao','取消','qǔxiāo','hủy bỏ','động từ','我想取消预订。','Wǒ xiǎng qǔxiāo yùdìng.','Tôi muốn hủy đặt phòng.'),
      v(22,'tuifang','退房','tuìfáng','trả phòng, check-out','động từ','我们明天上午退房。','Wǒmen míngtiān shàngwǔ tuìfáng.','Sáng mai chúng tôi trả phòng.'),
      v(22,'huzhao','护照','hùzhào','hộ chiếu','danh từ','请出示您的护照。','Qǐng chūshì nín de hùzhào.','Xin xuất trình hộ chiếu.'),
      v(22,'tian','填','tián','điền','động từ','请填一下这张表。','Qǐng tián yíxià zhè zhāng biǎo.','Làm ơn điền mẫu đơn này.'),
      v(22,'biao','表','biǎo','bảng, biểu mẫu','danh từ','表在前台。','Biǎo zài qiántái.','Mẫu đơn ở quầy lễ tân.'),
      v(22,'fangka','房卡','fángkǎ','thẻ vào phòng','danh từ','这是您的房卡。','Zhè shì nín de fángkǎ.','Đây là thẻ phòng của ông/bà.'),
      v(22,'dianti','电梯','diàntī','thang máy','danh từ','电梯在前面。','Diàntī zài qiánmiàn.','Thang máy ở phía trước.')
    ],
    grammar: [
      { title: '22.1 Phủ định toàn phần với 一…也/都不/没…', pattern: '一 + lượng từ + danh từ + 也/都 + 不 / 没(有) + động từ', explanation: 'Cấu trúc nhấn mạnh hoàn toàn không có hoặc không làm việc gì; 没有 thường dùng khi nói không có sự vật nào.', example: '今天一间空房也没有。', examplePinyin: 'Jīntiān yì jiān kōng fáng yě méiyǒu.', exampleMeaning: 'Hôm nay không còn một phòng trống nào.' },
      { title: '22.2 Mốc bắt đầu với 从…起', pattern: '从 + mốc thời gian + 起', explanation: '从…起 diễn tả “kể từ” một mốc thời gian hoặc địa điểm.', example: '从今天起，我住三天。', examplePinyin: 'Cóng jīntiān qǐ, wǒ zhù sān tiān.', exampleMeaning: 'Kể từ hôm nay, tôi ở ba ngày.' },
      { title: '22.3 Bổ ngữ xu hướng đơn', pattern: 'Động từ + 来 / 去', explanation: '来 và 去 đứng sau động từ để chỉ hướng về phía người nói hoặc đi xa người nói.', example: '请把护照拿出来。', examplePinyin: 'Qǐng bǎ hùzhào ná chūlái.', exampleMeaning: 'Xin lấy hộ chiếu ra.' },
      { title: '22.4 吧 để đề nghị nhẹ nhàng', pattern: 'Câu đề nghị + 吧', explanation: '吧 ở cuối câu làm lời gợi ý hoặc đề nghị nhẹ hơn.', example: '我们先入住吧。', examplePinyin: 'Wǒmen xiān rùzhù ba.', exampleMeaning: 'Chúng ta nhận phòng trước nhé.' }
    ],
    questions: [
      q(22,'total-negation','今天 ___ 间空房也没有。','Jīntiān ___ jiān kōng fáng yě méiyǒu.',['一','多','每'],'一','一…也不/没有 nhấn mạnh không còn chút nào.'),
      q(22,'starting-cong','___ 明天起，房价会便宜一点儿。','___ míngtiān qǐ, fángjià huì piányi yìdiǎnr.',['从','对','到'],'从','从…起 chỉ mốc bắt đầu.'),
      q(22,'direction-out','请把护照拿 ___。','Qǐng bǎ hùzhào ná ___.',['出来','好吗','因为'],'出来','拿出来 dùng bổ ngữ xu hướng chỉ đi ra.'),
      q(22,'suggest-ba','我们先办理入住 ___。','Wǒmen xiān bànlǐ rùzhù ___.',['吧','起','也'],'吧','吧 làm đề nghị nhẹ nhàng.'),
      q(22,'hotel-form','请先填这张 ___。','Qǐng xiān tián zhè zhāng ___.',['表','位','空'],'表','填表 nghĩa là điền biểu mẫu.')
    ]
  },
  23: {
    id: 'emotional-chinese-1-23', number: 23, title: 'Người trẻ phải tập thể dục nhiều hơn', titleChinese: '年轻人得多运动运动', topic: 'Thói quen tập luyện và sức khỏe',
    objectives: ['Hỏi và đáp về thói quen rèn luyện sức khỏe.', 'Dùng 哪有时间 để nói không có thời gian.', 'Dùng 不是A，就是B và 再 để nói lựa chọn/thời điểm.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 193–200 (PDF 212–219); workbook trang in 67–69 (PDF 72–74).
    dialogue: [
      { speaker: 'A', hanzi: '你平时做什么运动？', pinyin: 'Nǐ píngshí zuò shénme yùndòng?', meaning: 'Bình thường bạn tập môn gì?' },
      { speaker: 'B', hanzi: '我常常打篮球，也喜欢跑步。', pinyin: 'Wǒ chángcháng dǎ lánqiú, yě xǐhuan pǎobù.', meaning: 'Tôi thường chơi bóng rổ, cũng thích chạy bộ.' },
      { speaker: 'A', hanzi: '你每天都运动吗？', pinyin: 'Nǐ měitiān dōu yùndòng ma?', meaning: 'Ngày nào bạn cũng tập à?' },
      { speaker: 'B', hanzi: '有时候考试，有时候复习，哪有时间运动？', pinyin: 'Yǒushíhou kǎoshì, yǒushíhou fùxí, nǎ yǒu shíjiān yùndòng?', meaning: 'Lúc thì thi, lúc thì ôn bài, đâu có thời gian tập.' },
      { speaker: 'A', hanzi: '年轻人还是得多运动运动。', pinyin: 'Niánqīngrén háishi děi duō yùndòng yùndòng.', meaning: 'Người trẻ vẫn nên tập thể dục nhiều hơn.' }
    ],
    vocabulary: [
      v(23,'laopo','老婆','lǎopó','vợ (cách gọi thân mật)','danh từ','我老婆喜欢运动。','Wǒ lǎopó xǐhuan yùndòng.','Vợ tôi thích tập thể dục.'),
      v(23,'erzi','儿子','érzi','con trai','danh từ','他儿子在学校打篮球。','Tā érzi zài xuéxiào dǎ lánqiú.','Con trai anh ấy chơi bóng rổ ở trường.'),
      v(23,'pang','胖','pàng','béo','tính từ','他最近胖了一点儿。','Tā zuìjìn pàng le yìdiǎnr.','Dạo này anh ấy béo lên một chút.'),
      v(23,'kaoshi','考试','kǎoshì','thi, kỳ thi','động từ / danh từ','明天我们有考试。','Míngtiān wǒmen yǒu kǎoshì.','Ngày mai chúng tôi có bài thi.'),
      v(23,'yundong','运动','yùndòng','vận động, tập thể dục','động từ / danh từ','年轻人应该多运动。','Niánqīngrén yīnggāi duō yùndòng.','Người trẻ nên vận động nhiều.'),
      v(23,'renjia','人家','rénjiā','người ta','đại từ','人家已经回家了。','Rénjiā yǐjīng huí jiā le.','Người ta đã về nhà rồi.'),
      v(23,'dalanqiu','打篮球','dǎ lánqiú','chơi bóng rổ','động từ','我们星期天打篮球。','Wǒmen xīngqītiān dǎ lánqiú.','Chủ nhật chúng tôi chơi bóng rổ.'),
      v(23,'tizuqui','踢足球','tī zúqiú','đá bóng','động từ','弟弟喜欢踢足球。','Dìdi xǐhuan tī zúqiú.','Em trai thích đá bóng.'),
      v(23,'paobu','跑步','pǎobù','chạy bộ','động từ','我每天早上跑步。','Wǒ měitiān zǎoshang pǎobù.','Sáng nào tôi cũng chạy bộ.'),
      v(23,'pao','跑','pǎo','chạy','động từ','他跑得很快。','Tā pǎo de hěn kuài.','Anh ấy chạy rất nhanh.'),
      v(23,'xuexiao','学校','xuéxiào','trường học','danh từ','学校有一个篮球场。','Xuéxiào yǒu yí ge lánqiúchǎng.','Trường có một sân bóng rổ.'),
      v(23,'fuxi','复习','fùxí','ôn tập','động từ','我晚上复习中文。','Wǒ wǎnshang fùxí Zhōngwén.','Buổi tối tôi ôn tiếng Trung.'),
      v(23,'yingyu','英语','Yīngyǔ','tiếng Anh','danh từ','她每天复习英语。','Tā měitiān fùxí Yīngyǔ.','Ngày nào cô ấy cũng ôn tiếng Anh.'),
      v(23,'bao','抱','bào','ôm','động từ','爸爸抱着儿子。','Bàba bào zhe érzi.','Bố đang ôm con trai.'),
      v(23,'waimian','外面','wàimiàn','bên ngoài','danh từ chỉ nơi chốn','外面下雨了。','Wàimiàn xiàyǔ le.','Bên ngoài mưa rồi.'),
      v(23,'nianqing','年轻','niánqīng','trẻ trung','tính từ','她很年轻，也很有活力。','Tā hěn niánqīng, yě hěn yǒu huólì.','Cô ấy trẻ và rất năng động.'),
      v(23,'mi','米','mǐ','mét','danh từ đơn vị đo','这个游泳池有二十米长。','Zhège yóuyǒngchí yǒu èrshí mǐ cháng.','Bể bơi này dài hai mươi mét.'),
      v(23,'juede','觉得','juéde','cảm thấy, cho rằng','động từ','我觉得跑步很有意思。','Wǒ juéde pǎobù hěn yǒuyìsi.','Tôi thấy chạy bộ rất thú vị.'),
      v(23,'buru','不如','bùrú','không bằng, hay là','động từ / liên từ','你不如先休息一下。','Nǐ bùrú xiān xiūxi yíxià.','Hay là bạn nghỉ một chút trước đi.')
    ],
    grammar: [
      { title: '23.1 哪有时间', pattern: '哪有 + danh từ / thời gian', explanation: 'Câu hỏi tu từ này có nghĩa “đâu có/ làm gì có”.', example: '今天要考试，我哪有时间跑步？', examplePinyin: 'Jīntiān yào kǎoshì, wǒ nǎ yǒu shíjiān pǎobù?', exampleMeaning: 'Hôm nay phải thi, tôi đâu có thời gian chạy bộ?' },
      { title: '23.2 Lựa chọn với 不是A，就是B', pattern: '不是 A，就是 B', explanation: 'Dùng để nói thường rơi vào một trong hai khả năng.', example: '他不是在学校，就是在家复习。', examplePinyin: 'Tā bú shì zài xuéxiào, jiù shì zài jiā fùxí.', exampleMeaning: 'Anh ấy hoặc ở trường, hoặc ở nhà ôn bài.' },
      { title: '23.3 再 chỉ hành động về sau', pattern: 'Thời gian / điều kiện + 再 + động từ', explanation: '再 đặt trước hành động sẽ làm sau một mốc hoặc sau khi điều kiện đã đủ.', example: '考完试以后，我们再去跑步。', examplePinyin: 'Kǎo wán shì yǐhòu, wǒmen zài qù pǎobù.', exampleMeaning: 'Thi xong rồi chúng ta đi chạy bộ.' }
    ],
    questions: [
      q(23,'no-time-nayou','今天要考试，我 ___ 时间运动？','Jīntiān yào kǎoshì, wǒ ___ shíjiān yùndòng?',['哪有','不如','再'],'哪有','哪有时间 nghĩa là đâu có thời gian.'),
      q(23,'either-jiushi','他 ___ 在学校，___ 在家复习。','Tā ___ zài xuéxiào, ___ zài jiā fùxí.',['不是 / 就是','虽然 / 但是','一 / 就'],'不是 / 就是','不是A，就是B nêu hai khả năng.'),
      q(23,'later-zai','吃完饭 ___ 去跑步。','Chī wán fàn ___ qù pǎobù.',['再','又','哪'],'再','再 diễn tả hành động sẽ làm sau.'),
      q(23,'basketball','他周末喜欢 ___。','Tā zhōumò xǐhuan ___.',['打篮球','复习','抱'],'打篮球','打篮球 nghĩa là chơi bóng rổ.'),
      q(23,'not-as-good','跑步不 ___ 游泳有意思。','Pǎobù bù ___ yóuyǒng yǒuyìsi.',['如','跑','米'],'如','不如 diễn tả không bằng.')
    ]
  },
  24: {
    id: 'emotional-chinese-1-24', number: 24, title: 'Cô ấy làm việc vừa chăm chỉ lại nhiệt tình', titleChinese: '她工作又认真又热情', topic: 'Nhận xét và miêu tả tính cách',
    objectives: ['Đưa ra nhận xét về người khác.', 'Miêu tả hai đặc điểm cùng tồn tại.', 'Phân biệt 刚 và 刚才 trong câu.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 201–207 (PDF 220–226); workbook trang in 70–72 (PDF 75–77).
    dialogue: [
      { speaker: 'A', hanzi: '你刚才见到新同事了吗？', pinyin: 'Nǐ gāngcái jiàndào xīn tóngshì le ma?', meaning: 'Lúc nãy bạn gặp đồng nghiệp mới chưa?' },
      { speaker: 'B', hanzi: '见到了，她刚进办公室。', pinyin: 'Jiàndào le, tā gāng jìn bàngōngshì.', meaning: 'Gặp rồi, cô ấy vừa vào văn phòng.' },
      { speaker: 'A', hanzi: '她怎么样？', pinyin: 'Tā zěnmeyàng?', meaning: 'Cô ấy thế nào?' },
      { speaker: 'B', hanzi: '她又认真又热情，做事也很聪明。', pinyin: 'Tā yòu rènzhēn yòu rèqíng, zuòshì yě hěn cōngming.', meaning: 'Cô ấy vừa chăm chỉ vừa nhiệt tình, xử lý công việc cũng rất khéo.' },
      { speaker: 'A', hanzi: '她刚才还笑着跟大家见面。', pinyin: 'Tā gāngcái hái xiào zhe gēn dàjiā jiànmiàn.', meaning: 'Lúc nãy cô ấy còn cười chào hỏi mọi người.' }
    ],
    vocabulary: [
      v(24,'gangcai','刚才','gāngcái','vừa lúc nãy','danh từ thời gian','我刚才在会议室。','Wǒ gāngcái zài huìyìshì.','Lúc nãy tôi ở phòng họp.'),
      v(24,'chuan','穿','chuān','mặc','động từ','她今天穿白色的衣服。','Tā jīntiān chuān báisè de yīfu.','Hôm nay cô ấy mặc quần áo màu trắng.'),
      v(24,'hei','黑','hēi','đen','tính từ','他穿着黑裤子。','Tā chuān zhe hēi kùzi.','Anh ấy đang mặc quần đen.'),
      v(24,'kuzi','裤子','kùzi','quần','danh từ','这条裤子很舒服。','Zhè tiáo kùzi hěn shūfu.','Chiếc quần này rất thoải mái.'),
      v(24,'bai','白','bái','trắng','tính từ','她喜欢白色的杯子。','Tā xǐhuan báisè de bēizi.','Cô ấy thích chiếc cốc màu trắng.'),
      v(24,'beizi','杯子','bēizi','cốc, ly','danh từ','杯子在桌子上。','Bēizi zài zhuōzi shàng.','Cốc ở trên bàn.'),
      v(24,'xiaojie','小姐','xiǎojiě','cô, tiểu thư (cách xưng hô)','danh từ / xưng hô','那位小姐是新同事。','Nà wèi xiǎojiě shì xīn tóngshì.','Cô ấy là đồng nghiệp mới.'),
      v(24,'huiyi','会议','huìyì','họp, cuộc họp','danh từ','会议九点开始。','Huìyì jiǔ diǎn kāishǐ.','Cuộc họp bắt đầu lúc chín giờ.'),
      v(24,'jianmian','见面','jiànmiàn','gặp mặt','động từ','我们明天见面。','Wǒmen míngtiān jiànmiàn.','Ngày mai chúng ta gặp nhau.'),
      v(24,'xiao','笑','xiào','cười','động từ','她笑着跟我说话。','Tā xiào zhe gēn wǒ shuōhuà.','Cô ấy cười nói chuyện với tôi.'),
      v(24,'shuohua','说话','shuōhuà','nói chuyện','động từ','请小声说话。','Qǐng xiǎoshēng shuōhuà.','Xin hãy nói nhỏ.'),
      v(24,'gang','刚','gāng','vừa mới','phó từ','她刚进办公室。','Tā gāng jìn bàngōngshì.','Cô ấy vừa vào văn phòng.'),
      v(24,'jin','进','jìn','tiến vào','động từ','请进会议室。','Qǐng jìn huìyìshì.','Mời vào phòng họp.'),
      v(24,'congming','聪明','cōngming','thông minh','tính từ','她又聪明又认真。','Tā yòu cōngming yòu rènzhēn.','Cô ấy vừa thông minh vừa chăm chỉ.'),
      v(24,'you-you','又…又…','yòu…yòu…','vừa…vừa…','cấu trúc liên kết','他又高又热情。','Tā yòu gāo yòu rèqíng.','Anh ấy vừa cao vừa nhiệt tình.'),
      v(24,'renzhen','认真','rènzhēn','chăm chỉ, nghiêm túc','tính từ','她工作很认真。','Tā gōngzuò hěn rènzhēn.','Cô ấy làm việc rất nghiêm túc.'),
      v(24,'reqing','热情','rèqíng','nhiệt tình','tính từ','新同事对大家很热情。','Xīn tóngshì duì dàjiā hěn rèqíng.','Đồng nghiệp mới rất nhiệt tình với mọi người.'),
      v(24,'zhishi','只是','zhǐshì','chỉ là','liên từ / phó từ','我只是问一下。','Wǒ zhǐshì wèn yíxià.','Tôi chỉ hỏi một chút thôi.'),
      v(24,'jiehun','结婚','jiéhūn','kết hôn','động từ','他们明年结婚。','Tāmen míngnián jiéhūn.','Năm sau họ kết hôn.')
    ],
    grammar: [
      { title: '24.1 Phân biệt 刚 và 刚才', pattern: '刚 + động từ; 刚才 + mốc thời gian', explanation: '刚 là phó từ đứng trước động từ, nghĩa là vừa mới; 刚才 là danh từ thời gian, thường đứng trước chủ ngữ hoặc động từ.', example: '我刚才见到她，她刚进办公室。', examplePinyin: 'Wǒ gāngcái jiàndào tā, tā gāng jìn bàngōngshì.', exampleMeaning: 'Lúc nãy tôi gặp cô ấy, cô ấy vừa vào văn phòng.' },
      { title: '24.2 Hai đặc điểm với 又…又…', pattern: 'Chủ ngữ + 又 + đặc điểm 1 + 又 + đặc điểm 2', explanation: 'Cấu trúc kết hợp hai tính chất cùng có ở một người hoặc sự vật.', example: '她又认真又热情。', examplePinyin: 'Tā yòu rènzhēn yòu rèqíng.', exampleMeaning: 'Cô ấy vừa chăm chỉ vừa nhiệt tình.' }
    ],
    questions: [
      q(24,'just-now-gangcai','___我见到她了。','___ wǒ jiàndào tā le.',['刚才','刚','又'],'刚才','刚才 là mốc thời gian “lúc nãy”.'),
      q(24,'just-gang','她 ___ 进办公室。','Tā ___ jìn bàngōngshì.',['刚','刚才','又'],'刚','刚 là phó từ đứng trước động từ.'),
      q(24,'both-you','她 ___ 认真 ___ 热情。','Tā ___ rènzhēn ___ rèqíng.',['又 / 又','刚 / 才','虽然 / 但是'],'又 / 又','又…又… nối hai đặc điểm cùng tồn tại.'),
      q(24,'clothes-chuan','她今天 ___ 白色的裤子。','Tā jīntiān ___ báisè de kùzi.',['穿','见面','笑'],'穿','穿 nghĩa là mặc quần áo.'),
      q(24,'meeting-huiyi','我们九点开 ___。','Wǒmen jiǔ diǎn kāi ___.',['会议','杯子','只是'],'会议','开会议 là tổ chức cuộc họp.')
    ]
  },
  25: {
    id: 'emotional-chinese-1-25', number: 25, title: 'Thời gian trôi thật nhanh', titleChinese: '时间过得真快', topic: 'Công việc và việc sắp xảy ra',
    objectives: ['Trao đổi về công việc với đồng nghiệp hoặc quản lý.', 'Nói về hành động sắp xảy ra.', 'Dùng 更 để so sánh mức độ và 来…去 để miêu tả chuyển động lặp lại.'],
    // Nguồn tham chiếu: Lý thuyết Tập 1, trang in 208–215 (PDF 227–234); workbook trang in 73–75 (PDF 78–80).
    dialogue: [
      { speaker: 'A', hanzi: '时间过得真快，春节快要到了。', pinyin: 'Shíjiān guò de zhēn kuài, Chūnjié kuàiyào dào le.', meaning: 'Thời gian trôi thật nhanh, Tết sắp đến rồi.' },
      { speaker: 'B', hanzi: '你打算什么时候回家？', pinyin: 'Nǐ dǎsuàn shénme shíhou huí jiā?', meaning: 'Bạn định khi nào về nhà?' },
      { speaker: 'A', hanzi: '我明天就要买票，马上回去。', pinyin: 'Wǒ míngtiān jiù yào mǎi piào, mǎshàng huíqù.', meaning: 'Ngày mai tôi sẽ mua vé, rồi về ngay.' },
      { speaker: 'B', hanzi: '你工作这么努力，应该早点儿休息。', pinyin: 'Nǐ gōngzuò zhème nǔlì, yīnggāi zǎodiǎnr xiūxi.', meaning: 'Bạn làm việc chăm chỉ thế, nên nghỉ sớm một chút.' },
      { speaker: 'A', hanzi: '好，我送你到车站吧。', pinyin: 'Hǎo, wǒ sòng nǐ dào chēzhàn ba.', meaning: 'Được, tôi tiễn bạn đến nhà ga nhé.' }
    ],
    vocabulary: [
      v(25,'guo','过','guò','trôi qua, đi qua','động từ','时间过得很快。','Shíjiān guò de hěn kuài.','Thời gian trôi rất nhanh.'),
      v(25,'dajia','大家','dàjiā','mọi người','đại từ','大家都在办公室。','Dàjiā dōu zài bàngōngshì.','Mọi người đều ở văn phòng.'),
      v(25,'geng','更','gèng','càng, hơn nữa','phó từ','今年工作更忙。','Jīnnián gōngzuò gèng máng.','Năm nay công việc càng bận hơn.'),
      v(25,'beng','甭','béng','không cần','phó từ khẩu ngữ','甭担心，大家都会来。','Béng dānxīn, dàjiā dōu huì lái.','Đừng lo, mọi người đều sẽ đến.'),
      v(25,'dasuan','打算','dǎsuàn','dự định','động từ / danh từ','你打算什么时候回家？','Nǐ dǎsuàn shénme shíhou huí jiā?','Bạn định khi nào về nhà?'),
      v(25,'chunjie','春节','Chūnjié','Tết âm lịch, Tết Nguyên đán','danh từ riêng','春节我们一起吃饭。','Chūnjié wǒmen yìqǐ chīfàn.','Tết chúng tôi ăn cơm cùng nhau.'),
      v(25,'qingkuang','情况','qíngkuàng','tình hình, tình huống','danh từ','我想了解一下情况。','Wǒ xiǎng liǎojiě yíxià qíngkuàng.','Tôi muốn tìm hiểu tình hình.'),
      v(25,'nongli','农历','nónglì','lịch âm','danh từ','春节按农历计算。','Chūnjié àn nónglì jìsuàn.','Tết được tính theo lịch âm.'),
      v(25,'nuli','努力','nǔlì','nỗ lực, cố gắng','động từ / tính từ','他工作很努力。','Tā gōngzuò hěn nǔlì.','Anh ấy làm việc rất nỗ lực.'),
      v(25,'ma','嘛','ma','trợ từ ngữ khí','trợ từ','别着急嘛，我们马上走。','Bié zháojí ma, wǒmen mǎshàng zǒu.','Đừng sốt ruột mà, chúng ta đi ngay.'),
      v(25,'mashang','马上','mǎshàng','lập tức, ngay','phó từ','经理马上回来。','Jīnglǐ mǎshàng huílái.','Quản lý sắp quay lại ngay.'),
      v(25,'zhan','站','zhàn','trạm, bến tàu/xe','danh từ','我们在车站见面。','Wǒmen zài chēzhàn jiànmiàn.','Chúng ta gặp nhau ở nhà ga.'),
      v(25,'yin','阴','yīn','âm u, nhiều mây','tính từ','今天阴，可能要下雨。','Jīntiān yīn, kěnéng yào xiàyǔ.','Hôm nay trời âm u, có thể sắp mưa.'),
      v(25,'likai','离开','líkāi','rời khỏi','động từ','他下午离开办公室。','Tā xiàwǔ líkāi bàngōngshì.','Chiều nay anh ấy rời văn phòng.'),
      v(25,'bangongshi','办公室','bàngōngshì','văn phòng làm việc','danh từ','经理在办公室开会。','Jīnglǐ zài bàngōngshì kāihuì.','Quản lý đang họp trong văn phòng.'),
      v(25,'gongzuokuang','工作狂','gōngzuòkuáng','người cuồng công việc','danh từ','他是个工作狂。','Tā shì ge gōngzuòkuáng.','Anh ấy là người cuồng công việc.'),
      v(25,'zheng','整','zhěng','cả, trọn','định từ / tính từ','我等了整一个小时。','Wǒ děng le zhěng yí ge xiǎoshí.','Tôi đã đợi trọn một tiếng.'),
      v(25,'song','送','sòng','tiễn, đưa; tặng','động từ','我送同事到车站。','Wǒ sòng tóngshì dào chēzhàn.','Tôi tiễn đồng nghiệp đến nhà ga.'),
      v(25,'liang','辆','liàng','lượng từ cho xe cộ','lượng từ','路上有两辆出租车。','Lùshang yǒu liǎng liàng chūzūchē.','Trên đường có hai chiếc taxi.'),
      v(25,'lu','路','lù','đường','danh từ','这条路很长。','Zhè tiáo lù hěn cháng.','Con đường này rất dài.'),
      v(25,'xiaoxin','小心','xiǎoxīn','cẩn thận','tính từ / động từ','路上小心。','Lùshang xiǎoxīn.','Đi đường cẩn thận.')
    ],
    grammar: [
      { title: '25.1 Hành động sắp xảy ra', pattern: '快 / 要 / 快要 / 就要 + động từ + 了', explanation: 'Các cấu trúc này báo hiệu việc sắp xảy ra; 就要 thường nhấn mạnh thời điểm gần.', example: '春节快要到了。', examplePinyin: 'Chūnjié kuàiyào dào le.', exampleMeaning: 'Tết sắp đến rồi.' },
      { title: '25.2 So sánh tăng tiến với 更', pattern: '更 + tính từ', explanation: '更 đặt trước tính từ để nói mức độ cao hơn so với mốc đã nêu hoặc ngầm hiểu.', example: '今年的工作更忙。', examplePinyin: 'Jīnnián de gōngzuò gèng máng.', exampleMeaning: 'Năm nay công việc còn bận hơn.' },
      { title: '25.3 Chuyển động lặp lại với 来…去', pattern: 'Động từ + 来 + Động từ + 去', explanation: 'Lặp động từ với 来…去 miêu tả chuyển động qua lại hoặc liên tục.', example: '他在办公室走来走去。', examplePinyin: 'Tā zài bàngōngshì zǒu lái zǒu qù.', exampleMeaning: 'Anh ấy đi đi lại lại trong văn phòng.' }
    ],
    questions: [
      q(25,'soon-kuaiyao','春节 ___ 到了。','Chūnjié ___ dào le.',['快要','更','过'],'快要','快要…了 diễn tả việc sắp xảy ra.'),
      q(25,'more-geng','今年的工作 ___ 忙。','Jīnnián de gōngzuò ___ máng.',['更','马上','甭'],'更','更 đứng trước tính từ để so sánh tăng tiến.'),
      q(25,'back-forth','他在办公室走 ___ 走 ___。','Tā zài bàngōngshì zǒu ___ zǒu ___.',['来 / 去','更 / 快','又 / 又'],'来 / 去','Động từ lặp với 来…去 miêu tả đi qua lại.'),
      q(25,'plan-dasuan','你 ___ 什么时候回家？','Nǐ ___ shénme shíhou huí jiā?',['打算','辆','阴'],'打算','打算 hỏi về dự định.'),
      q(25,'vehicle-liang','路边有两 ___ 汽车。','Lùbiān yǒu liǎng ___ qìchē.',['辆','站','整'],'辆','辆 là lượng từ cho xe cộ.')
    ]
  }
};
