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
["请 按时 完成 任务 千万 不要 迟到","Qǐng ànshí wánchéng rènwu qiānwàn búyào chídào","Xin hãy hoàn thành nhiệm vụ đúng giờ, nhất định đừng đến muộn","HSK4"],
["我 是 越南 人 我 爱 学习 汉语","Wǒ shì Yuènán rén wǒ ài xuéxí Hànyǔ","Tôi là người Việt Nam, tôi yêu thích học tiếng Hán","HSK1"],
["你 好 请问 你 叫 什么 名字","Nǐ hǎo qǐngwèn nǐ jiào shénme míngzi","Xin chào, xin hỏi bạn tên là gì","HSK1"],
["今天 天气 很 好 我们 去 商店 买 水果","Jīntiān tiānqì hěn hǎo wǒmen qù shāngdiàn mǎi shuǐguǒ","Hôm nay thời tiết rất đẹp, chúng ta đi cửa hàng mua trái cây","HSK1"],
["我 妈妈 是 医生 她 在 医院 工作","Wǒ māma shì yīshēng tā zài yīyuàn gōngzuò","Mẹ tôi là bác sĩ, bà ấy làm việc ở bệnh viện","HSK1"],
["现在 几 点 了 我 要 回 家 吃饭","Xiànzài jǐ diǎn le wǒ yào huí jiā chīfàn","Bây giờ mấy giờ rồi, tôi phải về nhà ăn cơm","HSK1"],
["这 本 书 十 块 钱 不 太 贵","Zhè běn shū shí kuài qián bú tài guì","Quyển sách này mười tệ, không đắt lắm","HSK1"],
["桌子上 有 一 个 杯子 和 三 个 苹果","Zhuōzi shàng yǒu yī gè bēizi hé sān gè píngguǒ","Trên bàn có một cái cốc và ba quả táo","HSK1"],
["昨天 下午 下雨 了 天气 很 冷","Zuótiān xiàwǔ xiàyǔ le tiānqì hěn lěng","Chiều hôm qua trời mưa, thời tiết rất lạnh","HSK1"],
["我 喜欢 喝 茶 不 喜欢 喝 咖啡","Wǒ xǐhuan hē chá bù xǐhuan hē kāfēi","Tôi thích uống trà, không thích uống cà phê","HSK1"],
["明天 上午 我 想 去 北京 看 朋友","Míngtiān shàngwǔ wǒ xiǎng qù Běijīng kàn péngyou","Sáng mai tôi muốn đi Bắc Kinh thăm bạn","HSK1"],
["他 的 女儿 今年 五 岁 了 很 漂亮","Tā de nǚ'ér jīnnián wǔ suì le hěn piàoliang","Con gái anh ấy năm nay năm tuổi rồi, rất xinh đẹp","HSK1"],
["请 坐 你 想 吃 什么 菜","Qǐng zuò nǐ xiǎng chī shénme cài","Mời ngồi, bạn muốn ăn món gì","HSK1"],
["我 会 说 汉语 也 会 写 汉字","Wǒ huì shuō Hànyǔ yě huì xiě Hànzì","Tôi biết nói tiếng Hán, cũng biết viết chữ Hán","HSK1"],
["老师 在 学校 里 教 学生 读 书","Lǎoshī zài xuéxiào lǐ jiāo xuéshēng dú shū","Giáo viên dạy học sinh đọc sách ở trong trường","HSK1"],
["我们 坐 出租车 去 饭馆 好 吗","Wǒmen zuò chūzūchē qù fànguǎn hǎo ma","Chúng ta đi taxi đến quán ăn được không","HSK1"],
["喂 请问 张 先生 在 家 吗","Wèi qǐngwèn Zhāng xiānsheng zài jiā ma","A lô, xin hỏi ông Trương có ở nhà không","HSK1"],
["我 每天 晚上 十 点 睡觉","Wǒ měitiān wǎnshang shí diǎn shuìjiào","Mỗi tối tôi đi ngủ lúc mười giờ","HSK1"],
["对不起 我 没 看见 你 的 小 猫","Duìbuqǐ wǒ méi kànjiàn nǐ de xiǎo māo","Xin lỗi, tôi không nhìn thấy con mèo nhỏ của bạn","HSK1"],
["认识 你 我 很 高兴 再见","Rènshi nǐ wǒ hěn gāoxìng zàijiàn","Rất vui được quen biết bạn, tạm biệt","HSK1"],
["你 爸爸 妈妈 身体 怎么样","Nǐ bàba māma shēntǐ zěnmeyàng","Sức khỏe bố mẹ bạn thế nào","HSK1"],
["面对 困难 时 我们 不必 悲观 要 充满 信心","Miànduì kùnnan shí wǒmen búbì bēiguān yào chōngmǎn xìnxīn","Khi đối mặt khó khăn chúng ta không cần bi quan, phải tràn đầy tự tin","HSK5"],
["经过 不断 努力 他 终于 取得 了 出色 的 成就","Jīngguò búduàn nǔlì tā zhōngyú qǔdé le chūsè de chéngjiù","Trải qua nỗ lực không ngừng, anh ấy cuối cùng đã đạt được thành tựu xuất sắc","HSK5"],
["为了 避免 迟到 他 提前 办理 了 登记 手续","Wèile bìmiǎn chídào tā tíqián bànlǐ le dēngjì shǒuxù","Để tránh đến muộn, anh ấy đã làm thủ tục đăng ký trước","HSK5"],
["这 家 公司 决定 采取 新 措施 促进 产品 出口","Zhè jiā gōngsī juédìng cǎiqǔ xīn cuòshī cùjìn chǎnpǐn chūkǒu","Công ty này quyết định áp dụng biện pháp mới để thúc đẩy xuất khẩu sản phẩm","HSK5"],
["她 在 大学 本科 期间 就 担任 了 部门 负责人","Tā zài dàxué běnkē qījiān jiù dānrèn le bùmén fùzérén","Cô ấy ngay từ thời đại học đã đảm nhiệm vị trí phụ trách phòng ban","HSK5"],
["虽然 两人 观点 不同 但 没有 必要 吵架","Suīrán liǎngrén guāndiǎn bùtóng dàn méiyǒu bìyào chǎojià","Tuy quan điểm hai người khác nhau nhưng không cần thiết phải cãi nhau","HSK5"],
["雨 停 以后 天空 出现 了 一 道 美丽 的 彩虹","Yǔ tíng yǐhòu tiānkōng chūxiàn le yī dào měilì de cǎihóng","Sau khi mưa tạnh, trên bầu trời xuất hiện một chiếc cầu vồng tuyệt đẹp","HSK5"],
["记者 采访 了 这 位 著名 导演 请 他 分享 创作 背景","Jìzhě cǎifǎng le zhè wèi zhùmíng dǎoyǎn qǐng tā fēnxiǎng chuàngzuò bèijǐng","Phóng viên đã phỏng vấn vị đạo diễn nổi tiếng này, mời ông chia sẻ bối cảnh sáng tác","HSK5"],
["他 曾经 在 国外 从事 编辑 工作 积累 了 丰富 经验","Tā céngjīng zài guówài cóngshì biānjí gōngzuò jīlěi le fēngfù jīngyàn","Anh ấy từng làm công việc biên tập ở nước ngoài, tích lũy được nhiều kinh nghiệm","HSK5"],
["大家 对 他 的 演讲 表示 称赞 认为 内容 十分 充分","Dàjiā duì tā de yǎnjiǎng biǎoshì chēngzàn rènwéi nèiróng shífēn chōngfèn","Mọi người đều khen ngợi bài diễn thuyết của anh ấy, cho rằng nội dung rất đầy đủ","HSK5"],
["天气 潮湿 时 要 当心 墙壁 和 窗帘 发霉","Tiānqì cháoshī shí yào dāngxīn qiángbì hé chuānglián fāméi","Khi thời tiết ẩm ướt phải cẩn thận tường và rèm cửa bị mốc","HSK5"],
["只要 彻底 改变 态度 问题 迟早 会 得到 处理","Zhǐyào chèdǐ gǎibiàn tàidu wèntí chízǎo huì dédào chǔlǐ","Chỉ cần thay đổi thái độ triệt để, vấn đề sớm muộn sẽ được xử lý","HSK5"],
["他 不仅 承认 了 错误 而且 主动 承担 了 责任","Tā bùjǐn chéngrèn le cuòwù érqiě zhǔdòng chéngdān le zérèn","Anh ấy không chỉ thừa nhận sai lầm mà còn chủ động gánh vác trách nhiệm","HSK5"],
["在 博物馆 参观 时 请 保持 安静 不要 触摸 玻璃","Zài bówùguǎn cānguān shí qǐng bǎochí ānjìng búyào chùmō bōli","Khi tham quan bảo tàng xin hãy giữ yên lặng, đừng chạm vào kính","HSK5"],
["这个 传统 节日 的 传说 一直 传播 到 今天","Zhège chuántǒng jiérì de chuánshuō yìzhí chuánbō dào jīntiān","Truyền thuyết về ngày lễ truyền thống này được truyền bá mãi đến hôm nay","HSK5"],
["她 从 抽屉 里 取出 一 册 书 递 给 我","Tā cóng chōuti lǐ qǔchū yī cè shū dì gěi wǒ","Cô ấy lấy ra một quyển sách từ trong ngăn kéo đưa cho tôi","HSK5"],
["尽管 遇到 很多 挫折 他 依然 持续 创造 新 成果","Jǐnguǎn yùdào hěnduō cuòzhé tā yīrán chíxù chuàngzào xīn chéngguǒ","Mặc dù gặp nhiều trắc trở nhưng anh ấy vẫn tiếp tục sáng tạo thành quả mới","HSK5"],
["请 把 手机 充电器 放在 包裹 里 寄 过去","Qǐng bǎ shǒujī chōngdiànqì fàngzài bāoguǒ lǐ jì guòqù","Xin hãy bỏ cục sạc điện thoại vào trong bưu kiện rồi gửi đi","HSK5"],
["朋友 失恋 时 我 尽量 安慰 她 希望 她 别 难过","Péngyou shīliàn shí wǒ jǐnliàng ānwèi tā xīwàng tā bié nánguò","Khi bạn thất tình tôi cố gắng an ủi cô ấy, mong cô ấy đừng buồn","HSK5"],
["学 好 成语 能 让 我们 的 表达 更加 地道","Xué hǎo chéngyǔ néng ràng wǒmen de biǎodá gèngjiā dìdao","Học tốt thành ngữ có thể giúp cách diễn đạt của chúng ta chuẩn xác tự nhiên hơn","HSK5"]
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
},
// --- HSK 1 ---
{
  lv:"HSK1",
  p:"我叫小王，今年二十岁，是大学生。我家有四口人：爸爸、妈妈、姐姐和我。爸爸是老师，妈妈在医院工作。",
  py:"Wǒ jiào Xiǎo Wáng, jīnnián èrshí suì, shì dàxuéshēng. Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Bàba shì lǎoshī, māma zài yīyuàn gōngzuò.",
  vi:"Tôi tên Tiểu Vương, năm nay 20 tuổi, là sinh viên đại học. Nhà tôi có 4 người: bố, mẹ, chị gái và tôi. Bố là giáo viên, mẹ làm việc ở bệnh viện.",
  q:"小王的妈妈在哪里工作？",
  opts:["学校","商店","医院","饭馆"],
  a:2
},
{
  lv:"HSK1",
  p:"今天天气很热，我不想去商店，想在家看电视、吃水果。桌子上有很多苹果，还有我喜欢喝的茶。",
  py:"Jīntiān tiānqì hěn rè, wǒ bù xiǎng qù shāngdiàn, xiǎng zài jiā kàn diànshì, chī shuǐguǒ. Zhuōzi shàng yǒu hěnduō píngguǒ, hái yǒu wǒ xǐhuan hē de chá.",
  vi:"Hôm nay thời tiết rất nóng, tôi không muốn đi cửa hàng, muốn ở nhà xem ti vi, ăn trái cây. Trên bàn có rất nhiều táo, còn có trà mà tôi thích uống.",
  q:"今天我为什么不想去商店？",
  opts:["下雨了","天气太冷","天气很热","要去医院"],
  a:2
},
{
  lv:"HSK1",
  p:"明天上午九点，我和朋友坐飞机去北京。我们在北京住三天，看电影，吃中国菜，星期六下午回家。",
  py:"Míngtiān shàngwǔ jiǔ diǎn, wǒ hé péngyou zuò fēijī qù Běijīng. Wǒmen zài Běijīng zhù sān tiān, kàn diànyǐng, chī Zhōngguó cài, Xīngqīliù xiàwǔ huíjiā.",
  vi:"9 giờ sáng mai, tôi và bạn đi máy bay đến Bắc Kinh. Chúng tôi ở Bắc Kinh ba ngày, xem phim, ăn món Trung Quốc, chiều thứ Bảy về nhà.",
  q:"他们怎么去北京？",
  opts:["坐出租车","坐飞机","走路","坐火车"],
  a:1
},
{
  lv:"HSK1",
  p:"这是我的好朋友李明。他会说汉语，也会写很多汉字。每天下午我们都在学校一起学习，五点以后去吃饭。",
  py:"Zhè shì wǒ de hǎo péngyou Lǐ Míng. Tā huì shuō Hànyǔ, yě huì xiě hěnduō Hànzì. Měitiān xiàwǔ wǒmen dōu zài xuéxiào yìqǐ xuéxí, wǔ diǎn yǐhòu qù chīfàn.",
  vi:"Đây là bạn thân của tôi Lý Minh. Anh ấy biết nói tiếng Hán, cũng biết viết rất nhiều chữ Hán. Mỗi chiều chúng tôi đều cùng học ở trường, sau năm giờ thì đi ăn cơm.",
  q:"他们每天下午在哪里学习？",
  opts:["医院","饭馆","学校","家里"],
  a:2
},
{
  lv:"HSK1",
  p:"昨天下午我去买衣服，那家商店的衣服很漂亮，也不太贵。我买了一件小衣服和两个杯子，一共花了八十块钱。",
  py:"Zuótiān xiàwǔ wǒ qù mǎi yīfu, nà jiā shāngdiàn de yīfu hěn piàoliang, yě bú tài guì. Wǒ mǎi le yī jiàn xiǎo yīfu hé liǎng gè bēizi, yígòng huā le bāshí kuài qián.",
  vi:"Chiều hôm qua tôi đi mua quần áo, quần áo ở cửa hàng đó rất đẹp lại không quá đắt. Tôi mua một cái áo nhỏ và hai cái cốc, tổng cộng hết tám mươi tệ.",
  q:"我昨天一共花了多少钱？",
  opts:["十块钱","五十块钱","八十块钱","一百块钱"],
  a:2
},
// --- HSK 5 ---
{
  lv:"HSK5",
  p:"现代人生活节奏快，工作压力大，很多人常常因为一点小事就感到不安或不耐烦。其实，遇到问题时先保持沉默，冷静思考几分钟，往往能找到更成熟的处理办法。",
  py:"Xiàndài rén shēnghuó jiézòu kuài, gōngzuò yālì dà, hěnduō rén chángcháng yīnwèi yìdiǎn xiǎoshì jiù gǎndào bù'ān huò búnàifán. Qíshí, yùdào wèntí shí xiān bǎochí chénmò, lěngjìng sīkǎo jǐ fēnzhōng, wǎngwǎng néng zhǎodào gèng chéngshú de chǔlǐ bànfǎ.",
  vi:"Nhịp sống người hiện đại nhanh, áp lực công việc lớn, nhiều người thường vì chuyện nhỏ mà cảm thấy bất an hoặc mất kiên nhẫn. Thực ra, khi gặp vấn đề hãy giữ im lặng và bình tĩnh suy nghĩ vài phút, thường sẽ tìm được cách xử lý chín chắn hơn.",
  q:"遇到问题时，作者建议先怎么做？",
  opts:["马上找人辩论","保持沉默冷静思考","直接辞职休息","向别人抱怨"],
  a:1
},
{
  lv:"HSK5",
  p:"这所博物馆不仅保留了大量传统艺术品，最近还补充了许多互动测验区，让观众在参观时可以亲自体验历史背景，因此吸引了越来越多年轻人前来出席文化活动。",
  py:"Zhè suǒ bówùguǎn bùjǐn bǎoliú le dàliàng chuántǒng yìshùpǐn, zuìjìn hái bǔchōng le xǔduō hùdòng cèyànqū, ràng guānzhòng zài cānguān shí kěyǐ qīnzì tǐyàn lìshǐ bèijǐng, yīncǐ xīyǐn le yuèláiyuè duō niánqīngrén qiánlái chūxí wénhuà huódòng.",
  vi:"Bảo tàng này không chỉ giữ lại số lượng lớn tác phẩm nghệ thuật truyền thống, gần đây còn bổ sung nhiều khu trắc nghiệm tương tác, giúp khách tham quan tự mình trải nghiệm bối cảnh lịch sử, nhờ đó thu hút ngày càng nhiều bạn trẻ tới dự các hoạt động văn hóa.",
  q:"博物馆最近补充了什么来吸引年轻人？",
  opts:["大型商场","互动测验区","免费电影票","传统小吃店"],
  a:1
},
{
  lv:"HSK5",
  p:"在工作中，每个人都有可能遇到失败或者吃亏的时候。真正优秀的人不会一直悲观，而是会总结差距，采取更有效的措施，从而不断成长，最终达到理想的目标。",
  py:"Zài gōngzuò zhōng, měi gè rén dōu yǒu kěnéng yùdào shībài huòzhě chīkuī de shíhou. Zhēnzhèng yōuxiù de rén búhuì yìzhí bēiguān, érshì huì zǒngjié chājù, cǎiqǔ gèng yǒuxiào de cuòshī, cóng'ér búduàn chéngzhǎng, zuìzhōng dádào lǐxiǎng de mùbiāo.",
  vi:"Trong công việc, ai cũng có lúc gặp thất bại hoặc chịu thiệt. Người thực sự xuất sắc sẽ không mãi bi quan, mà sẽ tổng kết khoảng cách thiếu sót, áp dụng biện pháp hiệu quả hơn, nhờ đó không ngừng trưởng thành và cuối cùng đạt tới mục tiêu lý tưởng.",
  q:"真正优秀的人遇到失败后会怎么做？",
  opts:["从此放弃努力","一直悲观抱怨","总结差距并采取措施","马上更换部门"],
  a:2
},
{
  lv:"HSK5",
  p:"随着环保意识的提高，越来越多消费者倾向于选择绿色产品。许多企业也开始改变传统生产程序，避免产生环境污染，事实表明，这种做法不仅保护了地球，还提升了企业形象。",
  py:"Suízhe huánbǎo yìshí de tígāo, yuèláiyuè duō xiāofèizhě qīngxiàng yú xuǎnzé lǜsè chǎnpǐn. Xǔduō qǐyè yě kāishǐ gǎibiàn chuántǒng shēngchǎn chéngxù, bìmiǎn chǎnshēng huánjìng wūrǎn, shìshí biǎomíng, zhè zhǒng zuòfǎ bùjǐn bǎohù le dìqiú, hái tíshēng le qǐyè xíngxiàng.",
  vi:"Cùng với sự nâng cao ý thức bảo vệ môi trường, ngày càng nhiều người tiêu dùng có xu hướng chọn sản phẩm xanh. Nhiều doanh nghiệp cũng bắt đầu thay đổi quy trình sản xuất truyền thống để tránh gây ô nhiễm môi trường; thực tế chứng tỏ cách làm này không chỉ bảo vệ Trái Đất mà còn nâng cao hình ảnh doanh nghiệp.",
  q:"企业改变传统生产程序带来了什么结果？",
  opts:["增加了成本和污染","保护地球并提升形象","减少了产品种类","降低了员工待遇"],
  a:1
},
{
  lv:"HSK5",
  p:"学习外语最重要的是坚持与积累。如果只是在考试前匆忙重复背诵，虽然短期内可能记住一些常识，但很快就会忘记。只有每天持续练习，才能真正掌握语言表达的规律。",
  py:"Xuéxí wàiyǔ zuì zhòngyào de shì jiānchí yǔ jīlěi. Rúguǒ zhǐshì zài kǎoshì qián cōngmáng chóngfù bèisòng, suīrán duǎnqī nèi kěnéng jìzhù yìxiē chángshí, dàn hěn kuài jiù huì wàngjì. Zhǐyǒu měitiān chíxù liànxí, cáinéng zhēnzhèng zhǎngwò yǔyán biǎodá de guīlǜ.",
  vi:"Học ngoại ngữ quan trọng nhất là kiên trì và tích lũy. Nếu chỉ vội vàng học thuộc lặp đi lặp lại trước kỳ thi, tuy trong ngắn hạn có thể nhớ vài kiến thức cơ bản nhưng sẽ nhanh chóng quên mất. Chỉ có luyện tập liên tục mỗi ngày mới thực sự nắm vững quy luật diễn đạt ngôn ngữ.",
  q:"作者认为学好外语的关键是什么？",
  opts:["考前匆忙背诵","只学语法规则","每天持续练习积累","多做抽象测验"],
  a:2
}
];
