// Ngân hàng câu chuẩn HSK 2–4: ["từ cách nhau bằng dấu cách", "pinyin", "nghĩa tiếng Việt", "HSK2|HSK3|HSK4"]
const SENTS = [
// --- HSK 2 (26 câu) ---
["我 每天 坐 公共汽车 去 公司","Wǒ měitiān zuò gōnggòng qìchē qù gōngsī","Mỗi ngày tôi đi xe buýt đến công ty","HSK2"],
["今天 比 昨天 冷","Jīntiān bǐ zuótiān lěng","Hôm nay lạnh hơn hôm qua","HSK2"],
["他 正在 跑步","Tā zhèngzài pǎobù","Anh ấy đang chạy bộ","HSK2"],
["请 你 告诉 我 你 的 名字","Qǐng nǐ gàosu wǒ nǐ de míngzi","Xin bạn cho tôi biết tên của bạn","HSK2"],
["我 已经 吃 完 早饭 了","Wǒ yǐjīng chī wán zǎofàn le","Tôi đã ăn xong bữa sáng rồi","HSK2"],
["妈妈 给 我 买 了 一 件 新 衣服","Māma gěi wǒ mǎi le yī jiàn xīn yīfu","Mẹ mua cho tôi một cái áo mới","HSK2"],
["火车站 离 这里 很 远","Huǒchēzhàn lí zhèlǐ hěn yuǎn","Ga tàu hỏa cách đây rất xa","HSK2"],
["你 想 喝 咖啡 还是 牛奶","Nǐ xiǎng hē kāfēi háishi niúnǎi","Bạn muốn uống cà phê hay sữa bò","HSK2"],
["别 忘 了 带 你 的 作业","Bié wàng le dài nǐ de zuòyè","Đừng quên mang bài tập của bạn","HSK2"],
["因为 下雨 所以 我 没 出去","Yīnwèi xiàyǔ suǒyǐ wǒ méi chūqù","Vì trời mưa nên tôi không ra ngoài","HSK2"],
["他 唱歌 唱 得 非常 好","Tā chàng gē chàng de fēicháng hǎo","Anh ấy hát rất hay","HSK2"],
["弟弟 在 教室 里 等 我","Dìdi zài jiàoshì lǐ děng wǒ","Em trai đang đợi tôi trong lớp học","HSK2"],
["这 件 衣服 太 贵 了","Zhè jiàn yīfu tài guì le","Cái áo này đắt quá rồi","HSK2"],
["我 觉得 游泳 很 有意思","Wǒ juéde yóuyǒng hěn yǒuyìsi","Tôi cảm thấy bơi lội rất thú vị","HSK2"],
["明天 是 哥哥 的 生日","Míngtiān shì gēge de shēngrì","Ngày mai là sinh nhật của anh trai","HSK2"],
["她 正在 房间 里 看 报纸","Tā zhèngzài fángjiān lǐ kàn bàozhǐ","Cô ấy đang đọc báo trong phòng","HSK2"],
["请问 机场 怎么 走","Qǐngwèn jīchǎng zěnme zǒu","Xin hỏi đi sân bay đường nào","HSK2"],
["我 早上 七点 起床","Wǒ zǎoshang qī diǎn qǐchuáng","Buổi sáng tôi thức dậy lúc 7 giờ","HSK2"],
["爸爸 每天 晚上 都 休息 得 很 晚","Bàba měitiān wǎnshang dōu xiūxi de hěn wǎn","Mỗi tối bố đều nghỉ ngơi rất muộn","HSK2"],
["你 可以 帮 我 找 一下 手机 吗","Nǐ kěyǐ bāng wǒ zhǎo yíxià shǒujī ma","Bạn có thể giúp tôi tìm điện thoại một chút không","HSK2"],
["姐姐 比 我 高 两 公分","Jiějie bǐ wǒ gāo liǎng gōngfēn","Chị gái cao hơn tôi hai xăng-ti-mét","HSK2"],
["我们 一起 去 踢足球 吧","Wǒmen yìqǐ qù tī zúqiú ba","Chúng ta cùng nhau đi đá bóng nhé","HSK2"],
["今天 天气 阴 可能会 下雪","Jīntiān tiānqì yīn kěnéng huì xiàxuě","Hôm nay trời âm u có thể sẽ có tuyết rơi","HSK2"],
["服务员 请 给 我 一 碗 面条","Fúwùyuán qǐng gěi wǒ yī wǎn miàntiáo","Phục vụ ơi, cho tôi một bát mì sợi","HSK2"],
["去年 我 去 过 北京 旅游","Qùnián wǒ qù guo Běijīng lǚyóu","Năm ngoái tôi đã từng đi Bắc Kinh du lịch","HSK2"],
["他 生病 了 要 吃 药","Tā shēngbìng le yào chī yào","Anh ấy bị ốm rồi, cần phải uống thuốc","HSK2"],

// --- HSK 3 (26 câu) ---
["我 打算 明年 去 北京 旅游","Wǒ dǎsuàn míngnián qù Běijīng lǚyóu","Tôi dự định năm sau đi Bắc Kinh du lịch","HSK3"],
["你 把 门 关 一下 好 吗","Nǐ bǎ mén guān yíxià hǎo ma","Bạn đóng cửa một chút được không","HSK3"],
["这个 问题 很 简单","Zhège wèntí hěn jiǎndān","Vấn đề này rất đơn giản","HSK3"],
["他 经常 去 超市 买 水果","Tā jīngcháng qù chāoshì mǎi shuǐguǒ","Anh ấy thường xuyên đi siêu thị mua trái cây","HSK3"],
["我 的 手机 被 弟弟 弄 坏 了","Wǒ de shǒujī bèi dìdi nòng huài le","Điện thoại của tôi bị em trai làm hỏng rồi","HSK3"],
["明天 的 会议 几点 开始","Míngtiān de huìyì jǐ diǎn kāishǐ","Cuộc họp ngày mai mấy giờ bắt đầu","HSK3"],
["虽然 很 累 但是 我 很 高兴","Suīrán hěn lèi dànshì wǒ hěn gāoxìng","Tuy rất mệt nhưng tôi rất vui","HSK3"],
["请 把 护照 带 来","Qǐng bǎ hùzhào dài lái","Xin hãy mang hộ chiếu đến","HSK3"],
["我 觉得 这 家 餐厅 的 菜 很 好吃","Wǒ juéde zhè jiā cāntīng de cài hěn hǎochī","Tôi thấy món ăn của nhà hàng này rất ngon","HSK3"],
["周末 我 常常 和 朋友 一起 锻炼","Zhōumò wǒ chángcháng hé péngyou yìqǐ duànliàn","Cuối tuần tôi thường tập thể dục cùng bạn bè","HSK3"],
["他 因为 堵车 迟到 了","Tā yīnwèi dǔchē chídào le","Anh ấy đến muộn vì kẹt xe","HSK3"],
["你 能 帮 我 检查 一下 吗","Nǐ néng bāng wǒ jiǎnchá yíxià ma","Bạn có thể giúp tôi kiểm tra một chút không","HSK3"],
["现在 的 天气 越来越 冷 了","Xiànzài de tiānqì yuèláiyuè lěng le","Thời tiết bây giờ càng ngày càng lạnh rồi","HSK3"],
["我 刚才 在 地铁 站 遇见 他 了","Wǒ gāngcái zài dìtiě zhàn yùjiàn tā le","Vừa nãy tôi gặp anh ấy ở ga tàu điện ngầm","HSK3"],
["请你 把 教室 打扫 干净","Qǐng nǐ bǎ jiàoshì dǎsǎo gānjìng","Xin bạn quét dọn lớp học cho sạch sẽ","HSK3"],
["她 对 音乐 非常 感兴趣","Tā duì yīnyuè fēicháng gǎn xìngqù","Cô ấy rất có hứng thú với âm nhạc","HSK3"],
["冰箱 里 还有 一些 果汁 和 蛋糕","Bīngxiāng lǐ hái yǒu yìxiē guǒzhī hé dàngāo","Trong tủ lạnh vẫn còn một ít nước ép và bánh ngọt","HSK3"],
["他 比 以前 更 关心 家人 了","Tā bǐ yǐqián gèng guānxīn jiārén le","Anh ấy quan tâm đến gia đình hơn trước đây rồi","HSK3"],
["我们 必须 努力 复习 功课","Wǒmen bìxū nǔlì fùxí gōngkè","Chúng ta phải chăm chỉ ôn tập bài vở","HSK3"],
["请 放心 我 会 帮 你 解决 这个 问题","Qǐng fàngxīn wǒ huì bāng nǐ jiějué zhège wèntí","Xin yên tâm, tôi sẽ giúp bạn giải quyết vấn đề này","HSK3"],
["这里 的 环境 又 安静 又 方便","Zhèlǐ de huánjìng yòu ānjìng yòu fāngbiàn","Môi trường ở đây vừa yên tĩnh vừa tiện lợi","HSK3"],
["哥哥 决定 下 个 月 结婚","Gēge juédìng xià gè yuè jiéhūn","Anh trai quyết định tháng sau kết hôn","HSK3"],
["她 感冒 发烧 了 今天 不 来 上班","Tā gǎnmào fāshāo le jīntiān bù lái shàngbān","Cô ấy bị cảm sốt rồi, hôm nay không đi làm","HSK3"],
["这个 故事 真 有趣 我 很 喜欢","Zhège gùshi zhēn yǒuqù wǒ hěn xǐhuan","Câu chuyện này thật thú vị, tôi rất thích","HSK3"],
["我 的 爱好 是 画画 和 旅游","Wǒ de àihào shì huàhuà hé lǚyóu","Sở thích của tôi là vẽ tranh và du lịch","HSK3"],
["外面 刮风 了 快 把 窗户 关上","Wàimiàn guāfēng le kuài bǎ chuānghu guānshàng","Bên ngoài gió thổi rồi, mau đóng cửa sổ lại","HSK3"],

// --- HSK 4 (26 câu) ---
["如果 你 有 时间 我们 可以 一起 讨论 这个 计划","Rúguǒ nǐ yǒu shíjiān wǒmen kěyǐ yìqǐ tǎolùn zhège jìhuà","Nếu bạn có thời gian, chúng ta có thể cùng thảo luận kế hoạch này","HSK4"],
["他 不但 工作 努力 而且 很 有 经验","Tā búdàn gōngzuò nǔlì érqiě hěn yǒu jīngyàn","Anh ấy không những làm việc chăm chỉ mà còn rất có kinh nghiệm","HSK4"],
["虽然 失败 了 但是 我 不 打算 放弃","Suīrán shībài le dànshì wǒ bù dǎsuàn fàngqì","Tuy thất bại nhưng tôi không định từ bỏ","HSK4"],
["这个 城市 的 环境 越来越 好 了","Zhège chéngshì de huánjìng yuèláiyuè hǎo le","Môi trường của thành phố này ngày càng tốt lên rồi","HSK4"],
["请 你 提前 通知 大家 明天 开会","Qǐng nǐ tíqián tōngzhī dàjiā míngtiān kāihuì","Xin bạn thông báo trước cho mọi người ngày mai họp","HSK4"],
["随着 经济 的 发展 人们 的 生活 提高 了","Suízhe jīngjì de fāzhǎn rénmen de shēnghuó tígāo le","Cùng với sự phát triển kinh tế, cuộc sống của mọi người được nâng cao","HSK4"],
["我 对 中国 文化 很 感兴趣","Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù","Tôi rất hứng thú với văn hóa Trung Quốc","HSK4"],
["只要 坚持 努力 就 一定 会 成功","Zhǐyào jiānchí nǔlì jiù yídìng huì chénggōng","Chỉ cần kiên trì cố gắng thì nhất định sẽ thành công","HSK4"],
["老师 建议 我们 多 练习 听力","Lǎoshī jiànyì wǒmen duō liànxí tīnglì","Thầy giáo đề nghị chúng tôi luyện nghe nhiều hơn","HSK4"],
["这次 旅行 给 我 留下 了 很 深 的 印象","Zhè cì lǚxíng gěi wǒ liúxià le hěn shēn de yìnxiàng","Chuyến du lịch này để lại cho tôi ấn tượng rất sâu sắc","HSK4"],
["他 是 一 位 著名 的 作家","Tā shì yī wèi zhùmíng de zuòjiā","Ông ấy là một nhà văn nổi tiếng","HSK4"],
["因为 堵车 所以 我们 不得不 改变 计划","Yīnwèi dǔchē suǒyǐ wǒmen bùdébù gǎibiàn jìhuà","Vì kẹt xe nên chúng tôi đành phải thay đổi kế hoạch","HSK4"],
["既然 你 已经 决定 了 我 就 支持 你","Jìrán nǐ yǐjīng juédìng le wǒ jiù zhīchí nǐ","Đã vậy bạn quyết định rồi thì tôi sẽ ủng hộ bạn","HSK4"],
["即使 遇到 困难 我们 也 不能 放弃","Jíshǐ yùdào kùnnan wǒmen yě bù néng fàngqì","Cho dù gặp khó khăn chúng ta cũng không thể từ bỏ","HSK4"],
["不管 天气 怎么样 他 都 坚持 跑步","Bùguǎn tiānqì zěnmeyàng tā dōu jiānchí pǎobù","Bất kể thời tiết thế nào anh ấy đều kiên trì chạy bộ","HSK4"],
["我们 应该 养成 节约 用水 的 好 习惯","Wǒmen yīnggāi yǎngchéng jiéyuē yòngshuǐ de hǎo xíguàn","Chúng ta nên hình thành thói quen tốt tiết kiệm nước","HSK4"],
["这 本 小说 的 内容 非常 丰富 有趣","Zhè běn xiǎoshuō de nèiróng fēicháng fēngfù yǒuqù","Nội dung của cuốn tiểu thuyết này vô cùng phong phú và thú vị","HSK4"],
["经过 仔细 调查 警察 终于 发现 了 真相","Jīngguò zǐxì diàochá jǐngchá zhōngyú fāxiàn le zhēnxiàng","Sau khi điều tra cẩn thận, cảnh sát cuối cùng đã phát hiện ra sự thật","HSK4"],
["他 不仅 会 说 汉语 而且 写 得 很 漂亮","Tā bùjǐn huì shuō Hànyǔ érqiě xiě de hěn piàoliang","Anh ấy không chỉ biết nói tiếng Hán mà viết còn rất đẹp","HSK4"],
["这 件 事 确实 是 我 弄 错 了 非常 抱歉","Zhè jiàn shì quèshí shì wǒ nòng cuò le fēicháng bàoqiàn","Chuyện này quả thật là tôi làm sai rồi, vô cùng xin lỗi","HSK4"],
["只有 互相 理解 友谊 才能 永远 保持","Zhǐyǒu hùxiāng lǐjiě yǒuyì cáinéng yǒngyuǎn bǎochí","Chỉ có thấu hiểu lẫn nhau thì tình bạn mới có thể giữ mãi","HSK4"],
["为了 提高 成绩 他 每天 都 认真 复习","Wèile tígāo chéngjì tā měitiān dōu rènzhēn fùxí","Để nâng cao thành tích, mỗi ngày anh ấy đều ôn tập nghiêm túc","HSK4"],
["大家 对 这个 新 规定 的 看法 都 不同","Dàjiā duì zhège xīn guīdìng de kànfǎ dōu bùtóng","Cách nhìn của mọi người về quy định mới này đều khác nhau","HSK4"],
["他 刚 毕业 就 找 到 了 一 份 理想 的 工作","Tā gāng bìyè jiù zhǎodào le yī fèn lǐxiǎng de gōngzuò","Anh ấy vừa tốt nghiệp đã tìm được một công việc lý tưởng","HSK4"],
["平时 多 积累 知识 考试 时 就 不会 紧张","Píngshí duō jīlěi zhīshi kǎoshì shí jiù búhuì jǐnzhāng","Ngày thường tích lũy nhiều kiến thức thì lúc thi sẽ không căng thẳng","HSK4"],
["请 按时 完成 任务 千万 不要 迟到","Qǐng ànshí wánchéng rènwu qiānwàn búyào chídào","Xin hãy hoàn thành nhiệm vụ đúng giờ, nhất định đừng đến muộn","HSK4"]
];

// Ngân hàng đoạn văn đọc hiểu HSK 2–4 (6 đoạn mỗi bậc = 18 đoạn)
const PASSAGES = [
// --- HSK 2 ---
{
  lv:"HSK2",
  p:"今天是星期天，天气很晴朗。我和弟弟一起去公园跑步。公园里人很多，大家都很开心。跑完步以后，我们去旁边的店喝牛奶。",
  py:"Jīntiān shì Xīngqītiān, tiānqì hěn qínglǎng. Wǒ hé dìdi yìqǐ qù gōngyuán pǎobù. Gōngyuán lǐ rén hěn duō, dàjiā dōu hěn kāixīn. Pǎo wán bù yǐhòu, wǒmen qù pángbiān de diàn hē niúnǎi.",
  vi:"Hôm nay là Chủ nhật, thời tiết rất nắng đẹp. Tôi và em trai cùng đi công viên chạy bộ. Trong công viên rất đông người, mọi người đều rất vui. Chạy xong, chúng tôi đến tiệm bên cạnh uống sữa bò.",
  q:"他们跑完步以后去做什么？",
  opts:["回家睡觉","去店里喝牛奶","去教室上课","去踢足球"],
  a:1
},
{
  lv:"HSK2",
  p:"王老师每天早上六点半起床，七点坐公共汽车去学校。他在学校教汉语，中午在学校吃饭，下午五点回家。他觉得工作虽然忙，但是很快乐。",
  py:"Wáng lǎoshī měitiān zǎoshang liù diǎn bàn qǐchuáng, qī diǎn zuò gōnggòng qìchē qù xuéxiào. Tā zài xuéxiào jiāo Hànyǔ, zhōngwǔ zài xuéxiào chīfàn, xiàwǔ wǔ diǎn huíjiā. Tā juéde gōngzuò suīrán máng, dànshì hěn kuàilè.",
  vi:"Thầy Vương mỗi sáng thức dậy lúc 6 giờ rưỡi, 7 giờ đi xe buýt đến trường. Thầy dạy tiếng Hán ở trường, buổi trưa ăn cơm ở trường, 5 giờ chiều về nhà. Thầy thấy công việc tuy bận nhưng rất vui.",
  q:"王老师怎么去学校？",
  opts:["坐火车","走路","坐公共汽车","骑自行车"],
  a:2
},
{
  lv:"HSK2",
  p:"明天是妹妹的生日，我想送她一件新衣服。今天我去商店看了很多衣服，红色的太贵了，白色的很漂亮也很便宜，所以我买了白色的。",
  py:"Míngtiān shì mèimei de shēngrì, wǒ xiǎng sòng tā yī jiàn xīn yīfu. Jīntiān wǒ qù shāngdiàn kàn le hěn duō yīfu, hóngsè de tài guì le, báisè de hěn piàoliang yě hěn piányi, suǒyǐ wǒ mǎi le báisè de.",
  vi:"Ngày mai là sinh nhật em gái, tôi muốn tặng em ấy một chiếc áo mới. Hôm nay tôi đi cửa hàng xem rất nhiều áo, cái màu đỏ đắt quá, cái màu trắng vừa đẹp vừa rẻ nên tôi đã mua cái màu trắng.",
  q:"我给妹妹买了什么颜色的衣服？",
  opts:["红色","黑色","白色","蓝色"],
  a:2
},
{
  lv:"HSK2",
  p:"昨天小李生病了，头很疼，没有去上班。他去医院看了医生，医生让他多喝水，按时吃药，好好休息两天。",
  py:"Zuótiān Xiǎo Lǐ shēngbìng le, tóu hěn téng, méiyǒu qù shàngbān. Tā qù yīyuàn kàn le yīshēng, yīshēng ràng tā duō hē shuǐ, ànshí chī yào, hǎohao xiūxi liǎng tiān.",
  vi:"Hôm qua Tiểu Lý bị ốm, đầu rất đau, không đi làm. Anh ấy đến bệnh viện khám bác sĩ, bác sĩ bảo anh ấy uống nhiều nước, uống thuốc đúng giờ, nghỉ ngơi thật tốt hai ngày.",
  q:"小李昨天为什么没有去上班？",
  opts:["去旅游了","生病了","起晚了","去机场接朋友"],
  a:1
},
{
  lv:"HSK2",
  p:"我最喜欢吃中国菜，特别是鸡蛋面条和西瓜。我家附近有一家小饭馆，那里的面条很好吃，而且不贵，我每个星期都去吃两次。",
  py:"Wǒ zuì xǐhuan chī Zhōngguó cài, tèbié shì jīdàn miàntiáo hé xīguā. Wǒ jiā fùjìn yǒu yī jiā xiǎo fànguǎn, nàlǐ de miàntiáo hěn hǎochī, érqiě bú guì, wǒ měi gè xīngqī dōu qù chī liǎng cì.",
  vi:"Tôi thích ăn món Trung Quốc nhất, đặc biệt là mì trứng gà và dưa hấu. Gần nhà tôi có một quán ăn nhỏ, mì ở đó rất ngon lại không đắt, mỗi tuần tôi đều đến ăn hai lần.",
  q:"我每个星期去那家饭馆吃几次？",
  opts:["一次","两次","三次","每天都去"],
  a:1
},
{
  lv:"HSK2",
  p:"下个星期五我们有汉语考试。这几天大家都在教室里认真准备，有问题就问老师。大家都希望这次能考得很好。",
  py:"Xià gè xīngqīwǔ wǒmen yǒu Hànyǔ kǎoshì. Zhè jǐ tiān dàjiā dōu zài jiàoshì lǐ rènzhēn zhǔnbèi, yǒu wèntí jiù wèn lǎoshī. Dàjiā dōu xīwàng zhè cì néng kǎo de hěn hǎo.",
  vi:"Thứ Sáu tuần sau chúng tôi có kỳ thi tiếng Hán. Mấy ngày nay mọi người đều ở trong lớp học chuẩn bị nghiêm túc, có vấn đề gì liền hỏi thầy cô. Mọi người đều hy vọng lần này có thể thi thật tốt.",
  q:"汉语考试是什么时候？",
  opts:["今天","明天","下个星期五","上个星期"],
  a:2
},

// --- HSK 3 ---
{
  lv:"HSK3",
  p:"上个月我搬家了，新房子虽然比以前的远一点儿，但是周围很安静，旁边还有地铁站和超市，买东西非常方便。我很喜欢这里。",
  py:"Shàng gè yuè wǒ bānjiā le, xīn fángzi suīrán bǐ yǐqián de yuǎn yìdiǎnr, dànshì zhōuwéi hěn ānjìng, pángbiān hái yǒu dìtiězhàn hé chāoshì, mǎi dōngxi fēicháng fāngbiàn. Wǒ hěn xǐhuan zhèlǐ.",
  vi:"Tháng trước tôi chuyển nhà, nhà mới tuy xa hơn trước một chút nhưng xung quanh rất yên tĩnh, bên cạnh còn có ga tàu điện ngầm và siêu thị, mua đồ rất tiện lợi. Tôi rất thích nơi này.",
  q:"新房子怎么样？",
  opts:["很吵不方便","离地铁站很远","既安静又方便","比以前小很多"],
  a:2
},
{
  lv:"HSK3",
  p:"今天早上刮大风，天气突然变冷了。妈妈提醒我出门时要多穿一件衬衫和外套，别感冒了。但是我忘了带伞，结果下午下雨了。",
  py:"Jīntiān zǎoshang guā dà fēng, tiānqì tūrán biàn lěng le. Māma tíxǐng wǒ chūmén shí yào duō chuān yī jiàn chènshān hé wàitào, bié gǎnmào le. Dànshì wǒ wàng le dài sǎn, jiéguǒ xiàwǔ xiàyǔ le.",
  vi:"Sáng nay gió to, thời tiết đột nhiên trở lạnh. Mẹ nhắc tôi khi ra ngoài phải mặc thêm một chiếc sơ mi và áo khoác, kẻo bị cảm. Nhưng tôi quên mang ô, kết quả buổi chiều trời mưa.",
  q:"我出门的时候忘了带什么？",
  opts:["手机","护照","雨伞","衬衫"],
  a:2
},
{
  lv:"HSK3",
  p:"小张很喜欢看书和旅游。每年放假，他都会带上笔记本和相机，坐火车去不同的城市看看。他说这样可以了解很多有趣的故事。",
  py:"Xiǎo Zhāng hěn xǐhuan kànshū hé lǚyóu. Měinián fàngjià, tā dōu huì dài shàng bǐjìběn hé xiàngjī, zuò huǒchē qù bùtóng de chéngshì kànkan. Tā shuō zhèyàng kěyǐ liǎojiě hěn duō yǒuqù de gùshi.",
  vi:"Tiểu Trương rất thích đọc sách và du lịch. Mỗi năm nghỉ lễ, anh ấy đều mang theo sổ ghi chép và máy ảnh, đi tàu hỏa đến các thành phố khác nhau tham quan. Anh ấy nói làm vậy có thể hiểu thêm nhiều câu chuyện thú vị.",
  q:"小张去旅游时常带什么？",
  opts:["词典和报纸","笔记本和相机","电脑和西瓜","地图和雨伞"],
  a:1
},
{
  lv:"HSK3",
  p:"我以前不太会做饭，最近开始跟妈妈学做菜。刚开始的时候总是把菜做咸了，现在已经越做越好了。周末我打算请朋友们来我家吃饭。",
  py:"Wǒ yǐqián bú tài huì zuòfàn, zuìjìn kāishǐ gēn māma xué zuòcài. Gāng kāishǐ de shíhou zǒngshì bǎ cài zuò xián le, xiànzài yǐjīng yuè zuò yuè hǎo le. Zhōumò wǒ dǎsuàn qǐng péngyoumen lái wǒ jiā chīfàn.",
  vi:"Trước đây tôi không biết nấu cơm lắm, gần đây bắt đầu học nấu ăn từ mẹ. Lúc mới bắt đầu toàn nấu mặn, bây giờ đã nấu ngày càng ngon rồi. Cuối tuần tôi định mời bạn bè đến nhà ăn cơm.",
  q:"关于作者做饭，下面哪个是对的？",
  opts:["他一直做得很好","他跟朋友学做菜","他现在越做越好了","周末他去餐厅吃饭"],
  a:2
},
{
  lv:"HSK3",
  p:"昨天下午三点公司有一个重要的会议，可是路上堵车非常严重，李经理迟到了二十分钟。他一进会议室就向大家表示抱歉。",
  py:"Zuótiān xiàwǔ sān diǎn gōngsī yǒu yī gè zhòngyào de huìyì, kěshì lùshang dǔchē fēicháng yánzhòng, Lǐ jīnglǐ chídào le èrshí fēnzhōng. Tā yī jìn huìyìshì jiù xiàng dàjiā biǎoshì bàoqiàn.",
  vi:"Ba giờ chiều hôm qua công ty có một cuộc họp quan trọng, nhưng trên đường kẹt xe rất nghiêm trọng, giám đốc Lý đến muộn hai mươi phút. Ông ấy vừa bước vào phòng họp liền xin lỗi mọi người.",
  q:"李经理昨天为什么迟到了？",
  opts:["他忘记时间了","路上堵车","他生病了","电梯坏了"],
  a:1
},
{
  lv:"HSK3",
  p:"锻炼身体对健康非常重要。爷爷今年七十岁了，他每天早上六点都会去公园打太极拳或者散步，所以他的身体一直很健康，很少感冒。",
  py:"Duànliàn shēntǐ duì jiànkāng fēicháng zhòngyào. Yéye jīnnián qīshí suì le, tā měitiān zǎoshang liù diǎn dōu huì qù gōngyuán dǎ tàijíquán huòzhě sànbù, suǒyǐ tā de shēntǐ yìzhí hěn jiànkāng, hěn shǎo gǎnmào.",
  vi:"Rèn luyện thân thể rất quan trọng đối với sức khỏe. Ông nội năm nay 70 tuổi rồi, mỗi sáng 6 giờ ông đều đi công viên tập thái cực quyền hoặc đi dạo, nên sức khỏe của ông luôn rất tốt, rất ít bị cảm.",
  q:"爷爷每天早上六点做什么？",
  opts:["在厨房做饭","去医院检查","去公园锻炼","在家看报纸"],
  a:2
},

// --- HSK 4 ---
{
  lv:"HSK4",
  p:"随着科技的发展，现在人们买东西越来越方便了。不管买衣服、买书还是买菜，只要在手机上点几下，几天后东西就会送到家里。不过，在网上买东西也有缺点，有时候收到的东西和照片上的不一样。",
  py:"Suízhe kējì de fāzhǎn, xiànzài rénmen mǎi dōngxi yuèláiyuè fāngbiàn le. Bùguǎn mǎi yīfu, mǎi shū háishi mǎi cài, zhǐyào zài shǒujī shàng diǎn jǐ xià, jǐ tiān hòu dōngxi jiù huì sòng dào jiālǐ. Búguò, zài wǎngshàng mǎi dōngxi yě yǒu quēdiǎn, yǒushíhou shōudào de dōngxi hé zhàopiàn shàng de bù yíyàng.",
  vi:"Cùng với sự phát triển của khoa học kỹ thuật, ngày nay mọi người mua sắm ngày càng tiện lợi. Bất kể mua quần áo, mua sách hay mua rau, chỉ cần bấm vài cái trên điện thoại, vài ngày sau đồ sẽ được giao đến tận nhà. Tuy nhiên, mua sắm trên mạng cũng có nhược điểm, đôi khi đồ nhận được không giống với trên ảnh.",
  q:"这段话认为网上买东西有什么缺点？",
  opts:["价格比商店贵","送货速度太慢","实物有时和照片不同","不能买衣服和书"],
  a:2
},
{
  lv:"HSK4",
  p:"许多人认为只要聪明就能成功，其实除了聪明以外，坚持和耐心也非常重要。如果遇到一点小困难就想放弃，那么再好的机会也会从你身边溜走。",
  py:"Xǔduō rén rènwéi zhǐyào cōngmíng jiù néng chénggōng, qíshí chúle cōngmíng yǐwài, jiānchí hé nàixīn yě fēicháng zhòngyào. Rúguǒ yùdào yìdiǎn xiǎo kùnnan jiù xiǎng fàngqì, nàme zài hǎo de jīhuì yě huì cóng nǐ shēnbiān liūzǒu.",
  vi:"Nhiều người cho rằng chỉ cần thông minh là có thể thành công, thực ra ngoài thông minh ra, sự kiên trì và nhẫn nại cũng vô cùng quan trọng. Nếu gặp một chút khó khăn nhỏ đã muốn từ bỏ, thì cơ hội tốt đến mấy cũng sẽ trôi qua mất.",
  q:"作者认为成功除了聪明还需要什么？",
  opts:["运气和金钱","坚持和耐心","很多朋友","丰富的学历"],
  a:1
},
{
  lv:"HSK4",
  p:"为了保护环境，减少塑料污染，这家超市从这个月开始不再免费提供塑料袋。顾客来买东西时，如果忘记自己带包，就需要花钱买环保袋。大家都非常支持这个规定。",
  py:"Wèile bǎohù huánjìng, jiǎnshǎo sùliào wūrǎn, zhè jiā chāoshì cóng zhège yuè kāishǐ búzài miǎnfèi tígōng sùliàodài. Gùkè lái mǎi dōngxi shí, rúguǒ wàngjì zìjǐ dài bāo, jiù xūyào huāqián mǎi huánbǎodài. Dàjiā dōu fēicháng zhīchí zhège guīdìng.",
  vi:"Để bảo vệ môi trường và giảm ô nhiễm rác thải nhựa, siêu thị này từ tháng này bắt đầu không cung cấp túi nhựa miễn phí nữa. Khi khách hàng đến mua đồ, nếu quên tự mang túi thì cần phải trả tiền mua túi bảo vệ môi trường. Mọi người đều rất ủng hộ quy định này.",
  q:"现在在这家超市买东西，塑料袋怎么算？",
  opts:["全部免费送","不再免费提供","买满一百元才送","禁止带自己的包"],
  a:1
},
{
  lv:"HSK4",
  p:"读书不仅可以增加我们的知识，还能让我们学会从不同的角度看问题。每当工作感到压力很大的时候，我就会泡一杯茶，安静地读几页小说，心情很快就能轻松下来。",
  py:"Dúshū bùjǐn kěyǐ zēngjiā wǒmen de zhīshi, hái néng ràng wǒmen xuéhuì cóng bùtóng de jiǎodù kàn wèntí. Měidāng gōngzuò gǎndào yālì hěn dà de shíhou, wǒ jiù huì pào yī bēi chá, ānjìng de dú jǐ yè xiǎoshuō, xīnqíng hěn kuài jiù néng qīngsōng xiàlái.",
  vi:"Đọc sách không chỉ giúp tăng thêm kiến thức cho chúng ta mà còn giúp chúng ta học cách nhìn nhận vấn đề từ nhiều góc độ khác nhau. Mỗi khi công việc cảm thấy áp lực lớn, tôi sẽ pha một tách trà, yên tĩnh đọc vài trang tiểu thuyết, tâm trạng rất nhanh có thể thoải mái trở lại.",
  q:"作者工作压力大时会怎么做？",
  opts:["去运动流汗","喝茶看小说","找朋友聊天","加班完成任务"],
  a:1
},
{
  lv:"HSK4",
  p:"准时是一种非常重要的好习惯。无论是参加面试还是和朋友见面，提前五到十分钟到达不仅能给自己留出准备时间，而且表示对别人的尊重。",
  py:"Zhǔnshí shì yī zhǒng fēicháng zhòngyào de hǎo xíguàn. Wúlùn shì cānjiā miànshì háishi hé péngyou jiànmiàn, tíqián wǔ dào shí fēnzhōng dàodá bùjǐn néng gěi zìjǐ liúchū zhǔnbèi shíjiān, érqiě biǎoshì duì biérén de zūnzhòng.",
  vi:"Đúng giờ là một thói quen tốt vô cùng quan trọng. Dù là tham gia phỏng vấn hay gặp mặt bạn bè, đến sớm từ 5 đến 10 phút không chỉ giúp bản thân có thời gian chuẩn bị mà còn thể hiện sự tôn trọng đối với người khác.",
  q:"提前几分钟到达有什么好处？",
  opts:["可以省下车费","表示对别人的尊重","不用排队","能拿到奖金"],
  a:1
},
{
  lv:"HSK4",
  p:"学好一门外语没有捷径，最重要的是多听、多说、多练习。平时如果遇到不懂的词语，可以先记在笔记本上，然后查词典并试着自己造几个句子。这样积累下去，水平一定会提高。",
  py:"Xuéhǎo yī mén wàiyǔ méiyǒu jiéjìng, zuì zhòngyào de shì duō tīng, duō shuō, duō liànxí. Píngshí rúguǒ yùdào bù dǒng de cíyǔ, kěyǐ xiān jì zài bǐjìběn shàng, ránhòu chá cídiǎn bìng shìzhe zìjǐ zào jǐ gè jùzi. Zhèyàng jīlěi xiàqù, shuǐpíng yídìng huì tígāo.",
  vi:"Học tốt một ngoại ngữ không có đường tắt, quan trọng nhất là nghe nhiều, nói nhiều, luyện tập nhiều. Ngày thường nếu gặp từ ngữ không hiểu, có thể ghi lại vào sổ trước, sau đó tra từ điển và thử tự đặt vài câu. Cứ tích lũy như vậy thì trình độ nhất định sẽ nâng cao.",
  q:"遇到不懂的词语时，作者建议怎么做？",
  opts:["直接跳过不看","记下来查词典并造句","只背拼音不写汉字","每天只学一个词"],
  a:1
}
];
