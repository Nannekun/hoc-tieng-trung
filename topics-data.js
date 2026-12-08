// Ngân hàng Từ vựng, Câu giao tiếp & Hội thoại theo 5 Chủ đề thực chiến
const TOPICS = [
{
  id: 'school',
  icon: '🎓',
  title: 'Đi học & Trường lớp',
  sub: 'Giảng đường, bài tập, thí nghiệm & thực tập',
  color: '#0284C7',
  bg: '#E0F2FE',
  border: '#7DD3FC',
  words: [
    ["专业","zhuānyè","chuyên ngành"],
    ["课程","kèchéng","môn học, chương trình học"],
    ["学分","xuéfēn","tín chỉ"],
    ["课表","kèbiǎo","thời khóa biểu"],
    ["教室","jiàoshì","phòng học, giảng đường"],
    ["实验室","shíyànshì","phòng thí nghiệm"],
    ["图书馆","túshūguǎn","thư viện"],
    ["讲义","jiǎngyì","tài liệu bài giảng"],
    ["课件","kèjiàn","slide bài giảng"],
    ["笔记","bǐjì","ghi chép, vở ghi"],
    ["作业","zuòyè","bài tập"],
    ["报告","bàogào","báo cáo"],
    ["论文","lùnwén","luận văn, tiểu luận"],
    ["答辩","dábiàn","bảo vệ đồ án / luận văn"],
    ["演讲","yǎnjiǎng","thuyết trình, diễn thuyết"],
    ["小组","xiǎozǔ","nhóm học tập"],
    ["讨论","tǎolùn","thảo luận"],
    ["预习","yùxí","chuẩn bị bài trước"],
    ["复习","fùxí","ôn tập"],
    ["及格","jígé","đạt, qua môn"],
    ["挂科","guàkē","trượt môn"],
    ["学霸","xuébà","học giỏi, 'mọt sách'"],
    ["导师","dǎoshī","giáo viên hướng dẫn"],
    ["教授","jiàoshòu","giáo sư"],
    ["班长","bānzhǎng","lớp trưởng"],
    ["同学","tóngxué","bạn học"],
    ["请假","qǐngjià","xin nghỉ phép"],
    ["缺勤","quēqín","vắng mặt, cúp học"],
    ["迟到","chídào","đến muộn"],
    ["奖学金","jiǎngxuéjīn","học bổng"],
    ["毕业","bìyè","tốt nghiệp"],
    ["实习","shíxí","thực tập"],
    ["重点","zhòngdiǎn","trọng tâm, ý chính"],
    ["听懂","tīngdǒng","nghe hiểu"]
  ],
  sents: [
    ["老师 您 好 这个 重点 我 没 听懂 能 再 讲 一遍 吗","Lǎoshī nín hǎo zhège zhòngdiǎn wǒ méi tīngdǒng néng zài jiǎng yíbiàn ma","Thưa thầy/cô, phần trọng tâm này em nghe chưa hiểu, thầy/cô giảng lại một lần nữa được không ạ?","Hỏi bài giảng viên"],
    ["老师 我 今天 发烧 了 想 请假 一 天","Lǎoshī wǒ jīntiān fāshāo le xiǎng qǐngjià yì tiān","Thưa thầy/cô, hôm nay em bị sốt, em xin phép nghỉ một ngày ạ.","Xin nghỉ học"],
    ["今天 下午 两点 我们 在 图书馆 讨论 小组 报告","Jīntiān xiàwǔ liǎng diǎn wǒmen zài túshūguǎn tǎolùn xiǎozǔ bàogào","Hai giờ chiều nay chúng ta thảo luận báo cáo nhóm ở thư viện nhé.","Họp nhóm"],
    ["请 大家 把 这 周 的 实验 报告 发 到 我 邮箱","Qǐng dàjiā bǎ zhè zhōu de shíyàn bàogào fā dào wǒ yóuxiāng","Mời mọi người gửi báo cáo thí nghiệm tuần này vào email của tôi.","Nộp bài"],
    ["这 学期 我 选 了 电气 自动化 专业 课程","Zhè xuéqī wǒ xuǎn le diànqì zìdònghuà zhuānyè kèchéng","Học kỳ này tôi chọn môn chuyên ngành Tự động hóa điện.","Đăng ký môn"],
    ["能 把 今天 上课 的 课件 发 给 我 吗","Néng bǎ jīntiān shàngkè de kèjiàn fā gěi wǒ ma","Bạn gửi cho mình slide bài giảng hôm nay được không?","Xin tài liệu"],
    ["下 个 月 我 要 准备 毕业 论文 答辩 了","Xià gè yuè wǒ yào zhǔnbèi bìyè lùnwén dábiàn le","Tháng sau tôi phải chuẩn bị bảo vệ luận văn tốt nghiệp rồi.","Đồ án tốt nghiệp"],
    ["只要 认真 预习 和 复习 就 不会 挂科","Zhǐyào rènzhēn yùxí hé fùxí jiù búhuì guàkē","Chỉ cần chuẩn bị bài trước và ôn tập nghiêm túc thì sẽ không bị trượt môn.","Kinh nghiệm học"],
    ["导师 建议 我 去 工厂 实习 三 个 月","Dǎoshī jiànyì wǒ qù gōngchǎng shíxí sān gè yuè","Giảng viên hướng dẫn khuyên tôi đi thực tập ở nhà máy ba tháng.","Đi thực tập"],
    ["进 实验室 之前 必须 穿 好 实验 服","Jìn shíyànshì zhīqián bìxū chuān hǎo shíyàn fú","Trước khi vào phòng thí nghiệm phải mặc gọn áo thí nghiệm.","Nội quy phòng lab"]
  ],
  dialogues: [
    {
      title: "Hỏi bài thầy giáo sau giờ học",
      lines: [
        ["Bạn", "老师您好，刚才讲的电路计算公式，我有一点没听懂。", "Lǎoshī nínhǎo, gāngcái jiǎng de diànlù jìsuàn gōngshì, wǒ yǒu yìdiǎn méi tīngdǒng.", "Em chào thầy, công thức tính mạch điện vừa nãy thầy giảng có chỗ em chưa hiểu lắm."],
        ["Thầy giáo", "哪一步不懂？你把笔记拿过来我看看。", "Nǎ yí bù bù dǒng? Nǐ bǎ bǐjì ná guòlái wǒ kànkan.", "Em không hiểu bước nào? Đem vở ghi lại đây thầy xem."],
        ["Bạn", "就是这里，电流和电压的关系怎么换算？", "Jiùshì zhèlǐ, diànliú hé diànyā de guānxì zěnme huànsuàn?", "Chính là chỗ này ạ, mối quan hệ giữa dòng điện và điện áp quy đổi thế nào ạ?"],
        ["Thầy giáo", "先看这个重点，我发一份课件到群里，回去再复习一下。", "Xiān kàn zhège zhòngdiǎn, wǒ fā yí fèn kèjiàn dào qún lǐ, huíqù zài fùxí yíxià.", "Em xem phần trọng tâm này trước, thầy gửi một bản slide vào nhóm, về nhà ôn lại nhé."],
        ["Bạn", "谢谢老师，我明白了！", "Xièxie lǎoshī, wǒ míngbai le!", "Em cảm ơn thầy, em hiểu rồi ạ!"]
      ]
    },
    {
      title: "Trao đổi bài tập nhóm tại thư viện",
      lines: [
        ["Bạn học", "明天要交小组报告了，你的部分写完了吗？", "Míngtiān yào jiāo xiǎozǔ bàogào le, nǐ de bùfen xiěwán le ma?", "Ngày mai phải nộp báo cáo nhóm rồi, phần của bạn viết xong chưa?"],
        ["Bạn", "数据已经整理好了，还差总结和演讲的课件。", "Shùjù yǐjīng zhěnglǐ hǎo le, hái chà zǒngjié hé yǎnjiǎng de kèjiàn.", "Số liệu mình sắp xếp xong rồi, còn thiếu phần tổng kết và slide thuyết trình."],
        ["Bạn học", "没关系，我帮你做课件，你负责明天上台讲解。", "Méi guānxi, wǒ bāng nǐ zuò kèjiàn, nǐ fùzé míngtiān shàngtái jiǎngjiě.", "Không sao, mình giúp bạn làm slide, bạn phụ trách ngày mai lên bục trình bày nhé."],
        ["Bạn", "太好了，那我们再核对一遍重点内容吧。", "Tài hǎo le, nà wǒmen zài héduì yíbiàn zhòngdiǎn nèiróng ba.", "Tuyệt quá, vậy chúng ta đối chiếu lại nội dung trọng tâm một lượt đi."]
      ]
    }
  ]
},
{
  id: 'work',
  icon: '💼',
  title: 'Đi làm & Quản lý xưởng',
  sub: 'Ca kíp, bàn giao ca, SOP, QC & an toàn xưởng',
  color: '#2563EB',
  bg: '#DBEAFE',
  border: '#93C5FD',
  words: [
    ["打卡","dǎkǎ","chấm công"],
    ["白班","báibān","ca ngày"],
    ["夜班","yèbān","ca đêm"],
    ["加班","jiābān","tăng ca"],
    ["调休","tiáoxiū","nghỉ bù"],
    ["交接班","jiāojiēbān","bàn giao ca"],
    ["早会","zǎohuì","họp đầu ca"],
    ["车间","chējiān","phân xưởng"],
    ["产线","chǎnxiàn","dây chuyền sản xuất"],
    ["班长","bānzhǎng","tổ trưởng"],
    ["主管","zhǔguǎn","chủ quản, giám sát"],
    ["工程师","gōngchéngshī","kỹ sư"],
    ["技术员","jìshùyuán","kỹ thuật viên"],
    ["操作员","cāozuòyuán","công nhân vận hành"],
    ["作业指导书","zuòyè zhǐdǎoshū","hướng dẫn thao tác (SOP)"],
    ["工艺","gōngyì","quy trình công nghệ"],
    ["产量","chǎnliàng","sản lượng"],
    ["效率","xiàolǜ","hiệu suất"],
    ["品质","pǐnzhì","chất lượng (QC)"],
    ["不良品","bùliángpǐn","hàng lỗi (NG)"],
    ["报废","bàofèi","phế phẩm, hủy bỏ"],
    ["返工","fǎngōng","làm lại, sửa hàng lỗi"],
    ["物料","wùliào","nguyên vật liệu"],
    ["库存","kùcún","tồn kho"],
    ["备件","bèijiàn","phụ tùng dự phòng"],
    ["盘点","pándiǎn","kiểm kê"],
    ["安全帽","ānquánmào","mũ bảo hộ"],
    ["劳保鞋","láobǎoxié","giày bảo hộ"],
    ["安全第一","ānquán dì-yī","an toàn là trên hết"],
    ["隐患","yǐnhuàn","nguy cơ mất an toàn"],
    ["签字","qiānzì","ký tên xác nhận"],
    ["汇报","huìbào","báo cáo lên cấp trên"],
    ["培训","péixùn","đào tạo, huấn luyện"],
    ["进度","jìndù","tiến độ"]
  ],
  sents: [
    ["早会 开始 之前 请 大家 先 打卡 穿好 劳保用品","Zǎohuì kāishǐ zhīqián qǐng dàjiā xiān dǎkǎ chuānhǎo láobǎo yòngpǐn","Trước khi họp đầu ca xin mọi người chấm công và mặc đầy đủ đồ bảo hộ.","Họp đầu ca"],
    ["今天 产量 任务 很 重 晚上 需要 加班 两 小时","Jīntiān chǎnliàng rènwu hěn zhòng wǎnshang xūyào jiābān liǎng xiǎoshí","Hôm nay chỉ tiêu sản lượng rất nặng, buổi tối cần tăng ca hai tiếng.","Thông báo tăng ca"],
    ["请 严格 按照 作业指导书 的 步骤 操作","Qǐng yángé ànzhào zuòyè zhǐdǎoshū de bùzhòu cāozuò","Xin hãy thao tác nghiêm ngặt theo các bước trong SOP.","Tuân thủ quy trình"],
    ["交接班 时 要 把 设备 状态 和 异常 写 清楚","Jiāojiēbān shí yào bǎ shèbèi zhuàngtài hé yìcháng xiě qīngchu","Khi bàn giao ca phải ghi rõ trạng thái thiết bị và các bất thường.","Bàn giao ca"],
    ["这 批 物料 品质 不 合格 需要 马上 返工","Zhè pī wùliào pǐnzhì bù hégé xūyào mǎshàng fǎngōng","Lô vật liệu này chất lượng không đạt, cần lập tức sửa lại.","Kiểm tra chất lượng"],
    ["进 车间 必须 戴 安全帽 和 穿 劳保鞋","Jìn chējiān bìxū dài ānquánmào hé chuān láobǎoxié","Vào phân xưởng bắt buộc phải đội mũ bảo hộ và đi giày bảo hộ.","An toàn xưởng"],
    ["请 主管 过来 确认 一下 样品 并 签字","Qǐng zhǔguǎn guòlái确认 yíxià yàngpǐn bìng qiānzì","Mời chủ quản qua xác nhận mẫu thử và ký tên ạ.","Xin xác nhận"],
    ["三号 线 的 备件 库存 不 够 了 要 提前 申请","Sān hào xiàn de bèijiàn kùcún bú gòu le yào tíqián shēnqǐng","Phụ tùng dự phòng của chuyền 3 không đủ nữa rồi, phải đề xuất trước.","Báo thiếu vật tư"],
    ["发现 安全 隐患 时 请 立即 向 班长 汇报","Fāxiàn ānquán yǐnhuàn shí qǐng lìjí xiàng bānzhǎng huìbào","Khi phát hiện nguy cơ mất an toàn xin hãy báo ngay cho tổ trưởng.","Xử lý rủi ro"],
    ["我们 今天 的 目标 是 减少 不良品 提高 效率","Wǒmen jīntiān de mùbiāo shì jiǎnshǎo bùliángpǐn tígāo xiàolǜ","Mục tiêu hôm nay của chúng ta là giảm hàng lỗi và nâng cao hiệu suất.","Mục tiêu sản xuất"]
  ],
  dialogues: [
    {
      title: "Bàn giao ca giữa ca ngày và ca đêm",
      lines: [
        ["Ca ngày", "小阮，今晚你们夜班主要生产A系列产品，产量目标是八百件。", "Xiǎo Ruǎn, jīnwǎn nǐmen yèbān zhǔyào shēngchǎn A xìliè chǎnpǐn, chǎnliàng mùbiāo shì bābǎi jiàn.", "Tiểu Nguyễn, tối nay ca đêm các bạn chủ yếu sản xuất dòng sản phẩm A, mục tiêu sản lượng là 800 chiếc."],
        ["Bạn", "好的，白班产线运行正常吗？有没有不良品？", "Hǎo de, báibān chǎnxiàn yùnxíng zhèngcháng ma? Yǒu méiyǒu bùliángpǐn?", "Vâng, ca ngày dây chuyền chạy bình thường chứ ạ? Có hàng lỗi nào không?"],
        ["Ca ngày", "二号机下午有点小异常，技术员已经修好了。记得多检查品质。", "Èr hào jī xiàwǔ yǒudiǎn xiǎo yìcháng, jìshùyuán yǐjīng xiūhǎo le. Jìde duō jiǎnchá pǐnzhì.", "Máy số 2 buổi chiều hơi có chút bất thường, kỹ thuật viên đã sửa xong rồi. Nhớ kiểm tra kỹ chất lượng nhé."],
        ["Bạn", "明白，交接单我核对好了，现在签字确认。", "Míngbai, jiāojiēdān wǒ héduì hǎo le, xiànzài qiānzì quèrèn.", "Tôi hiểu rồi, phiếu bàn giao tôi đã đối chiếu xong, giờ ký xác nhận ạ."]
      ]
    },
    {
      title: "Báo cáo chủ quản khi phát hiện lỗi chất lượng",
      lines: [
        ["Bạn", "主管，刚才QC抽检时发现这批零件尺寸超差了。", "Zhǔguǎn, gāngcái QC chōujiǎn shí fāxiàn zhè pī língjiàn chǐcùn chāochā le.", "Chủ quản ơi, vừa nãy QC kiểm tra xác suất phát hiện lô linh kiện này bị vượt dung sai kích thước rồi."],
        ["Chủ quản", "不良率高吗？先停线隔离，不要混进良品里。", "Bùliánglǜ gāo ma? Xiān tíngxiàn gélí, búyào hùnjìn liángpǐn lǐ.", "Tỷ lệ lỗi có cao không? Tạm dừng chuyền cách ly trước, đừng để lẫn vào hàng đạt."],
        ["Bạn", "大约有十几个，我已经标上红色标签，安排返工还是报废？", "Dàyuē yǒu shí jǐ gè, wǒ yǐjīng biāoshàng hóngsè biāoqiān, ānpái fǎngōng háishi bàofèi?", "Khoảng hơn mười cái ạ, em đã dán nhãn đỏ rồi, mình sắp xếp sửa lại hay hủy bỏ ạ?"],
        ["Chủ quản", "我先看看工艺参数，能返工的尽量返工，顺便查一下原因。", "Wǒ xiān kànkan gōngyì cānshù, néng fǎngōng de jǐnliàng fǎngōng, shùnbiàn chá yíxià yuányīn.", "Để tôi xem thông số công nghệ trước, cái nào sửa được thì cố gắng sửa, tiện thể kiểm tra nguyên nhân luôn."]
      ]
    }
  ]
},
{
  id: 'mech',
  icon: '⚙️',
  title: 'Kỹ thuật Cơ khí',
  sub: 'Bản vẽ, CNC, khuôn mẫu, khí nén & bảo trì máy',
  color: '#D97706',
  bg: '#FEF3C7',
  border: '#FCD34D',
  words: [
    ["图纸","túzhǐ","bản vẽ kỹ thuật"],
    ["尺寸","chǐcùn","kích thước"],
    ["公差","gōngchā","dung sai"],
    ["游标卡尺","yóubiāo kǎchǐ","thước cặp (panme/kẹp)"],
    ["千分尺","qiānfēnchǐ","thước panme"],
    ["加工","jiāgōng","gia công"],
    ["数控机床","shùkòng jīchuáng","máy gia công CNC"],
    ["车床","chēchuáng","máy tiện"],
    ["铣床","xǐchuáng","máy phay"],
    ["磨床","móchuáng","máy mài"],
    ["钻孔","zuànkǒng","khoan lỗ"],
    ["切割","qiēgē","cắt"],
    ["焊接","hànjiē","hàn"],
    ["打磨","dǎmó","mài, đánh bóng"],
    ["模具","mújù","khuôn mẫu"],
    ["夹具","jiājù","đồ gá"],
    ["零件","língjiàn","linh kiện, chi tiết máy"],
    ["主轴","zhǔzhóu","trục chính"],
    ["轴承","zhóuchéng","ổ bi, bạc đạn"],
    ["齿轮","chǐlún","bánh răng"],
    ["皮带","pídài","dây đai, curoa"],
    ["链条","liàntiáo","xích truyền động"],
    ["螺栓","luóshuān","bu-lông"],
    ["螺母","luómǔ","đai ốc"],
    ["垫片","diànpiàn","long đền, vòng đệm"],
    ["密封圈","mìfēngquān","gioăng phớt làm kín"],
    ["气缸","qìgāng","xi-lanh khí nén"],
    ["电磁阀","diàncífá","van điện từ"],
    ["气压","qìyā","áp suất khí nén"],
    ["液压","yèyā","thủy lực"],
    ["润滑油","rùnhuáyóu","dầu bôi trơn"],
    ["漏油","lòuyóu","rò rỉ dầu"],
    ["磨损","mósǔn","mài mòn"],
    ["拆装","chāizhuāng","tháo lắp"],
    ["校准","jiàozhǔn","hiệu chuẩn, căn chỉnh"],
    ["保养","bǎoyǎng","bảo dưỡng"]
  ],
  sents: [
    ["请 按 图纸 上 的 尺寸 和 公差 进行 加工","Qǐng àn túzhǐ shàng de chǐcùn hé gōngchā jìnxíng jiāgōng","Xin hãy gia công đúng theo kích thước và dung sai trên bản vẽ.","Đọc bản vẽ"],
    ["用 游标卡尺 量 一下 这个 零件 的 外径","Yòng yóubiāo kǎchǐ liáng yíxià zhège língjiàn de wàijìng","Dùng thước cặp đo thử đường kính ngoài của chi tiết này xem.","Đo kiểm"],
    ["这 台 车床 的 轴承 磨损 严重 需要 更换","Zhè tái chēchuáng de zhóuchéng mósǔn yánzhòng xūyào gēnghuàn","Ổ bi của máy tiện này bị mòn nghiêm trọng rồi, cần thay mới.","Thay bạc đạn"],
    ["气缸 动作 太 慢 请 检查 气压 和 电磁阀","Qìgāng dòngzuò tài màn qǐng jiǎnchá qìyā hé diàncífá","Xi-lanh khí chạy chậm quá, hãy kiểm tra áp suất khí và van điện từ.","Kiểm tra khí nén"],
    ["液压 系统 有点 漏油 可能 是 密封圈 老化 了","Yèyā xìtǒng yǒudiǎn lòuyóu kěnéng shì mìfēngquān lǎohuà le","Hệ thống thủy lực hơi bị rò dầu, có thể gioăng phớt bị lão hóa rồi.","Xử lý rò dầu"],
    ["主轴 温度 太 高 要 及时 加 润滑油","Zhǔzhóu wēndù tài gāo yào jíshí jiā rùnhuáyóu","Nhiệt độ trục chính cao quá, phải châm thêm dầu bôi trơn kịp thời.","Bôi trơn máy"],
    ["先把 模具 拆 下来 清理 干净 再 重新 校准","Xiān bǎ mújù chāi xiàlái qīnglǐ gānjìng zài chóngxīn jiàozhǔn","Tháo khuôn xuống vệ sinh sạch sẽ trước rồi căn chỉnh lại.","Vệ sinh khuôn"],
    ["皮带 松 了 导致 齿轮 传动 出现 异响","Pídài sōng le dǎozhì chǐlún chuándòng chūxiàn yìxiǎng","Dây curoa bị chùng dẫn đến bộ truyền bánh răng phát ra tiếng kêu lạ.","Sửa truyền động"],
    ["拧紧 螺栓 的 时候 注意 不要 忘记 放 垫片","Nǐngjǐn luóshuān de shíhou zhùyì búyào wàngjì fàng diànpiàn","Khi siết chặt bu-lông chú ý đừng quên đặt long đền nhé.","Lắp ráp cơ khí"],
    ["每周 五 下午 我们 对 数控机床 进行 定期 保养","Měi zhōu wǔ xiàwǔ wǒmen duì shùkòng jīchuáng jìnxíng dìngqī bǎoyǎng","Chiều thứ Sáu hàng tuần chúng tôi tiến hành bảo dưỡng định kỳ máy CNC.","Lịch bảo dưỡng"]
  ],
  dialogues: [
    {
      title: "Xử lý máy kêu to và kẹt xi-lanh khí nén",
      lines: [
        ["Công nhân", "师傅，三号压机的气缸突然卡住了，退不回来！", "Shīfu, sān hào yājī de qìgāng tūrán kǎzhù le, tuì bù huílái!", "Anh thợ ơi, xi-lanh của máy ép số 3 tự dưng bị kẹt cứng, không lùi về được!"],
        ["Bạn", "先按急停把气源关掉，我看看气压表和电磁阀。", "Xiān àn jítíng bǎ qìyuán guāndiào, wǒ kànkan qìyābiǎo hé diàncífá.", "Bấm dừng khẩn cấp rồi khóa nguồn khí trước đi, để tôi kiểm tra đồng hồ áp suất và van điện từ."],
        ["Công nhân", "气压表显示只有0.3兆帕，平时是0.6。", "Qìyābiǎo xiǎnshì zhǐyǒu líng diǎn sān zhàopà, píngshí shì líng diǎn liù.", "Đồng hồ khí chỉ báo có 0.3 MPa, bình thường là 0.6 ạ."],
        ["Bạn", "原来是气管漏气加上润滑不足，换个密封圈再加点油就好了。", "Yuánlái shì qìguǎn lòuqì jiāshàng rùnhuá bùzú, huàn gè mìfēngquān zài jiā diǎn yóu jiù hǎo le.", "Hóa ra là ống khí bị xì cộng thêm thiếu bôi trơn, thay cái phớt rồi châm thêm dầu là ổn."]
      ]
    },
    {
      title: "Kiểm tra kích thước gia công CNC theo bản vẽ",
      lines: [
        ["Kỹ sư", "小陈，这批CNC加工的轴，你用千分尺抽检过了吗？", "Xiǎo Chén, zhè pī CNC jiāgōng de zhóu, nǐ yòng qiānfēnchǐ chōujiǎn guò le ma?", "Tiểu Trần, lô trục gia công CNC này bạn đã dùng panme kiểm tra xác suất chưa?"],
        ["Bạn", "量过了，大部分都在公差范围内，只有两根偏大了0.02毫米。", "Liáng guò le, dàbùfen dōu zài gōngchā fànwéi nèi, zhǐyǒu liǎng gēn piāndà le líng diǎn líng èr háomǐ.", "Đo rồi anh, phần lớn đều nằm trong phạm vi dung sai, chỉ có hai cây bị dương 0.02 mm."],
        ["Kỹ sư", "检查一下是不是夹具松了或者刀具磨损了。", "Jiǎnchá yíxià shì búshì jiājù sōng le huòzhě dāojù mósǔn le.", "Kiểm tra xem có phải đồ gá bị lỏng hoặc dao cắt bị mòn rồi không."],
        ["Bạn", "好的，我马上拆下来校准一下，再试切一件。", "Hǎo de, wǒ mǎshàng chāi xiàlái jiàozhǔn yíxià, zài shìqiē yí jiàn.", "Vâng, em tháo xuống căn chỉnh lại ngay rồi cắt thử một chi tiết ạ."]
      ]
    }
  ]
},
{
  id: 'elec',
  icon: '⚡',
  title: 'Kỹ thuật Điện công nghiệp',
  sub: 'Tủ điện, mạch 3 pha, bảo vệ quá tải & đo kiểm',
  color: '#DC2626',
  bg: '#FEE2E2',
  border: '#FCA5A5',
  words: [
    ["电路图","diànlùtú","sơ đồ mạch điện"],
    ["配电柜","pèidiànguì","tủ phân phối điện"],
    ["电控柜","diànkòngguì","tủ điện điều khiển"],
    ["三相电","sānxiàngdiàn","điện 3 pha"],
    ["火线","huǒxiàn","dây pha (dây nóng)"],
    ["零线","língxiàn","dây trung tính (dây nguội)"],
    ["接地线","jiēdìxiàn","dây tiếp địa"],
    ["电压","diànyā","điện áp (V)"],
    ["电流","diànliú","dòng điện (A)"],
    ["电阻","diànzǔ","điện trở (Ω)"],
    ["功率","gōnglǜ","công suất (W/kW)"],
    ["交流电","jiāoliúdiàn","điện xoay chiều (AC)"],
    ["直流电","zhíliúdiàn","điện một chiều (DC)"],
    ["电源","diànyuán","nguồn điện"],
    ["开关电源","kāiguān diànyuán","bộ nguồn xung (24VDC)"],
    ["断路器","duànlùqì","aptomat, CB"],
    ["空开","kōngkāi","aptomat tép (MCB)"],
    ["漏电保护器","lòudiàn bǎohùqì","aptomat chống giật (RCCB)"],
    ["接触器","jiēchùqì","khởi động từ (Contactor)"],
    ["继电器","jìdiànqì","rơ-le trung gian (Relay)"],
    ["热继电器","rè jìdiànqì","rơ-le nhiệt bảo vệ quá tải"],
    ["变压器","biànyāqì","máy biến áp"],
    ["保险丝","bǎoxiǎnsī","cầu chì"],
    ["接线端子","jiēxiàn duānzǐ","cầu đấu dây (Terminal)"],
    ["急停按钮","jítíng ànniǔ","nút dừng khẩn cấp (E-Stop)"],
    ["指示灯","zhǐshìdēng","đèn báo"],
    ["万用表","wànyòngbiǎo","đồng hồ vạn năng"],
    ["钳形表","qiánxíngbiǎo","ampe kìm"],
    ["绝缘","juéyuán","cách điện"],
    ["短路","duǎnlù","đoản mạch, chập điện"],
    ["断路","duànlù","đứt mạch, hở mạch"],
    ["过载","guòzài","quá tải"],
    ["缺相","quēxiàng","mất pha"],
    ["跳闸","tiàozhá","nhảy aptomat"],
    ["断电","duàndiàn","ngắt điện, cúp điện"],
    ["送电","sòngdiàn","cấp điện, đóng điện"]
  ],
  sents: [
    ["维修 电控柜 之前 必须 先 断电 并 挂上 警示牌","Wéixiū diànkòngguì zhīqián bìxū xiān duàndiàn bìng guàshàng jǐngshìpái","Trước khi sửa tủ điện điều khiển bắt buộc phải ngắt điện và treo biển cảnh báo.","An toàn điện"],
    ["电机 刚 启动 就 跳闸 了 可能 是 过载 或 短路","Diànjī gāng qǐdòng jiù tiàozhá le kěnéng shì guòzài huò duǎnlù","Động cơ vừa khởi động đã nhảy aptomat, có thể bị quá tải hoặc chập mạch.","Tìm lỗi nhảy CB"],
    ["请 用 万用表 测 一下 三相电 有没有 缺相","Qǐng yòng wànyòngbiǎo cè yíxià sānxiàngdiàn yǒu méiyǒu quēxiàng","Hãy dùng đồng hồ vạn năng đo xem nguồn 3 pha có bị mất pha không.","Đo nguồn 3 pha"],
    ["这 个 接触器 吸合 不 好 触点 已经 烧黑 了","Zhège jiēchùqì xīhé bù hǎo chùdiǎn yǐjīng shāohēi le","Khởi động từ này hút không tốt, tiếp điểm bị cháy đen rồi.","Kiểm tra Contactor"],
    ["先 核对 电路图 再 把 线 接到 接线端子 上","Xiān héduì diànlùtú zài bǎ xiàn jiē dào jiēxiàn duānzǐ shàng","Đối chiếu sơ đồ mạch điện trước rồi mới đấu dây vào cầu đấu.","Đấu nối tủ điện"],
    ["开关电源 输出 二十四伏 直流电 正常 吗","Kāiguān diànyuán shūchū èrshísì fú zhíliúdiàn zhèngcháng ma","Bộ nguồn xung xuất ra 24V DC có bình thường không?","Kiểm tra nguồn DC"],
    ["热继电器 报警 了 请 按 复位 按钮 检查 电流","Rè jìdiànqì bào jǐng le qǐng àn fùwèi ànniǔ jiǎnchá diànliú","Rơ-le nhiệt báo lỗi quá tải rồi, hãy nhấn reset và dùng ampe kìm kiểm tra dòng.","Quá tải nhiệt"],
    ["所有 金属 机壳 都 必须 接好 接地线 防止 漏电","Suǒyǒu jīnshǔ jīké dōu bìxū jiēhǎo jiēdìxiàn fángzhǐ lòudiàn","Tất cả vỏ máy kim loại đều phải nối dây tiếp địa để chống rò điện.","Nối đất an toàn"],
    ["检查 急停按钮 是否 复位 否则 无法 送电","Jiǎnchá jítíng ànniǔ shìfǒu fùwèi fǒuzé wúfǎ sòngdiàn","Kiểm tra xem nút dừng khẩn cấp đã nhả ra chưa, nếu không sẽ không đóng điện được.","Kiểm tra E-Stop"],
    ["这 条 电缆 绝缘 层 破损 要 马上 更换","Zhè tiáo diànlǎn juéyuáncéng pòsǔn yào mǎshàng gēnghuàn","Sợi cáp điện này bị rách lớp cách điện rồi, phải thay ngay lập tức.","Kiểm tra cách điện"]
  ],
  dialogues: [
    {
      title: "Kiểm tra sự cố nhảy Aptomat động cơ băng tải",
      lines: [
        ["Tổ trưởng", "阿明，二号传送带的空开一合闸就跳闸，你快过来查一下！", "Ā Míng, èr hào chuánsòngdài de kōngkāi yì hézhá jiù tiàozhá, nǐ kuài guòlái chá yíxià!", "A Minh, aptomat băng tải số 2 cứ đóng lên là nhảy ngay, qua kiểm tra giúp tôi với!"],
        ["Bạn", "好，先把总电源断电。我拿万用表测一下电机绝缘和三相电阻。", "Hǎo, xiān bǎ zǒng diànyuán duàndiàn. Wǒ ná wànyòngbiǎo cè yíxià diànjī juéyuán hé sānxiàng diànzǔ.", "Vâng, ngắt nguồn tổng trước đã. Em lấy đồng hồ vạn năng đo cách điện motor và điện trở 3 pha."],
        ["Tổ trưởng", "刚才还闻到配电柜里有一点焦味。", "Gāngcái hái wéndào pèidiànguì lǐ yǒu yìdiǎn jiāowèi.", "Vừa nãy còn ngửi thấy trong tủ điện có hơi mùi khét nữa."],
        ["Bạn", "找到了，是接触器下端火线短路，保险丝也烧断了。我换新件再送电测试。", "Zhǎodào le, shì jiēchùqì xiàduān huǒxiàn duǎnlù, bǎoxiǎnsī yě shāoduàn le. Wǒ huàn xīn jiàn zài sòngdiàn cèshì.", "Tìm ra rồi, dây pha phía dưới khởi động từ bị chập, cầu chì cũng đứt rồi. Em thay đồ mới rồi đóng điện thử lại."]
      ]
    },
    {
      title: "Đo kiểm tra tủ điều khiển mới đấu nối",
      lines: [
        ["Kỹ sư điện", "控制柜里的线都按照电路图接好了吗？", "Kòngzhìguì lǐ de xiàn dōu ànzhào diànlùtú jiēhǎo le ma?", "Dây trong tủ điều khiển đều đấu theo đúng sơ đồ mạch điện hết chưa?"],
        ["Bạn", "接好了，所有接线端子都拧紧了，接地线也全部压好。", "Jiēhǎo le, suǒyǒu jiēxiàn duānzǐ dōu nǐngjǐn le, jiēdìxiàn yě quánbù yāhǎo.", "Đấu xong rồi ạ, các cầu đấu dây đều siết chặt, dây tiếp địa cũng bấm cốt hết rồi."],
        ["Kỹ sư điện", "送电前再用万用表通断档测一遍，确认24V直流和零火线没接反。", "Sòngdiàn qián zài yòng wànyòngbiǎo tōngduàndǎng cè yíbiàn, quèrèn èrshísì fú zhíliú hé líng huǒxiàn méi jiēfǎn.", "Trước khi cấp điện dùng thang thông mạch đo lại một lượt, chắc chắn 24VDC và dây nóng/nguội không đấu ngược."],
        ["Bạn", "确认无误，现在可以上电看指示灯和电压了。", "Quèrèn wúwù, xiànzài kěyǐ shàngdiàn kàn zhǐshìdēng hé diànyā le.", "Xác nhận không sai sót ạ, giờ có thể cấp nguồn xem đèn báo và điện áp được rồi."]
      ]
    }
  ]
},
{
  id: 'auto',
  icon: '🤖',
  title: 'Tự động hóa Nhà xưởng',
  sub: 'PLC, HMI, Biến tần, Servo, Cảm biến & Robot',
  color: '#7C3AED',
  bg: '#EDE9FE',
  border: '#C4B5FD',
  words: [
    ["自动化","zìdònghuà","tự động hóa"],
    ["PLC","PLC (可编程控制器)","bộ điều khiển lập trình PLC"],
    ["触摸屏","chùmōpíng","màn hình cảm ứng HMI"],
    ["变频器","biànpínqì","biến tần"],
    ["伺服电机","sìfú diànjī","động cơ Servo"],
    ["步进电机","bùjìn diànjī","động cơ bước"],
    ["编码器","biānmǎqì","bộ mã hóa Encoder"],
    ["传感器","chuángǎnqì","cảm biến (Sensor)"],
    ["光电开关","guāngdiàn kāiguān","cảm biến quang"],
    ["接近开关","jiējìn kāiguān","cảm biến tiệm cận"],
    ["限位开关","xiànwèi kāiguān","công tắc hành trình"],
    ["机械手","jīxièshǒu","cánh tay robot"],
    ["传送带","chuánsòngdài","băng tải"],
    ["信号","xìnhào","tín hiệu"],
    ["输入输出","shūrù shūchū","đầu vào / đầu ra (I/O)"],
    ["模拟量","mónǐliàng","tín hiệu tương tự (Analog)"],
    ["通讯","tōngxùn","truyền thông (RS485/Modbus/Profinet)"],
    ["参数","cānshù","thông số cài đặt"],
    ["频率","pínlǜ","tần số (Hz)"],
    ["转速","zhuànsù","tốc độ quay (RPM)"],
    ["节拍","jiépāi","nhịp chu kỳ máy (Cycle time)"],
    ["调试","tiáoshì","chạy thử, hiệu chỉnh (Debug)"],
    ["程序","chéngxù","chương trình điều khiển"],
    ["上传下载","shàngchuán xiàzài","tải lên / tải xuống chương trình"],
    ["监控","jiānkòng","giám sát trực tuyến"],
    ["手动模式","shǒudòng móshì","chế độ bằng tay (Manual)"],
    ["自动模式","zìdòng móshì","chế độ tự động (Auto)"],
    ["回原点","huí yuándiǎn","chạy về gốc (Home)"],
    ["报警","bàojǐng","cảnh báo lỗi (Alarm)"],
    ["故障代码","gùzhàng dàimǎ","mã lỗi"],
    ["复位","fùwèi","khởi tạo lại (Reset)"],
    ["屏蔽","píngbì","tạm khóa/bỏ qua tín hiệu (Bypass)"],
    ["同步","tóngbù","đồng bộ"],
    ["定位","dìngwèi","định vị tọa độ"],
    ["光电","guāngdiàn","quang điện"]
  ],
  sents: [
    ["触摸屏 上 出现 报警 了 请 查 一下 故障代码","Chùmōpíng shàng chūxiàn bàojǐng le qǐng chá yíxià gùzhàng dàimǎ","Trên màn hình HMI hiện cảnh báo lỗi rồi, hãy tra thử mã lỗi xem.","Xem lỗi trên HMI"],
    ["先 切换 到 手动模式 让 机械手 回原点","Xiān qiēhuàn dào shǒudòng móshì ràng jīxièshǒu huí yuándiǎn","Chuyển sang chế độ Bằng tay trước rồi cho cánh tay robot về gốc (Home).","Vận hành Robot"],
    ["这个 光电开关 没 反应 请 看 PLC 输入 灯 亮 不 亮","Zhège guāngdiàn kāiguān méi fǎnyìng qǐng kàn PLC shūrù dēng liàng bú liàng","Cảm biến quang này không phản hồi, hãy nhìn đèn Input trên PLC có sáng không.","Kiểm tra I/O"],
    ["把 变频器 频率 从 四十 赫兹 调 到 五十 赫兹","Bǎ biànpínqì pínlǜ cóng sìshí hèzī tiáo dào wǔshí hèzī","Chỉnh tần số biến tần từ 40 Hz lên 50 Hz để tăng tốc băng tải.","Chỉnh biến tần"],
    ["伺服电机 定位 不 准 可能 是 编码器 信号 受 干扰 了","Sìfú diànjī dìngwèi bù zhǔn kěnéng shì biānmǎqì xìnhào shòu gānrǎo le","Động cơ Servo định vị không chính xác, có thể tín hiệu Encoder bị nhiễu rồi.","Lỗi định vị Servo"],
    ["我们 今天 要 调试 新 产线 的 PLC 程序","Wǒmen jīntiān yào tiáoshì xīn chǎnxiàn de PLC chéngxù","Hôm nay chúng tôi phải debug và chạy thử chương trình PLC cho dây chuyền mới.","Chạy thử chuyền"],
    ["修改 完 参数 后 记得 保存 再 按 复位 启动","Xiūgǎi wán cānshù hòu jìde bǎocún zài àn fùwèi qǐdòng","Sau khi sửa xong thông số nhớ lưu lại rồi mới bấm Reset khởi động.","Cài đặt thông số"],
    ["PLC 和 触摸屏 通讯 中断 请 检查 网线","PLC hé chùmōpíng tōngxùn zhōngduàn qǐng jiǎnchá wǎngxiàn","PLC và màn hình cảm ứng bị mất truyền thông rồi, hãy kiểm tra dây mạng.","Lỗi truyền thông"],
    ["调试 的 时候 千万 不要 随便 屏蔽 安全 传感器","Tiáoshì de shíhou qiānwàn búyào suíbiàn píngbì ānquán chuángǎnqì","Lúc chạy thử tuyệt đối đừng tùy tiện tắt (bypass) cảm biến an toàn.","An toàn tự động"],
    ["现在 产线 节拍 很 稳定 可以 切换 自动模式 生产","Xiànzài chǎnxiàn jiépāi hěn wěndìng kěyǐ qiēhuàn zìdòng móshì shēngchǎn","Hiện tại nhịp chu kỳ chuyền rất ổn định, có thể chuyển sang chế độ Tự động sản xuất.","Chạy tự động"]
  ],
  dialogues: [
    {
      title: "Xử lý cảm biến và lỗi Servo trên dây chuyền tự động",
      lines: [
        ["Vận hành", "工程师，机械手抓完料以后停住了，触摸屏报故障代码E05！", "Gōngchéngshī, jīxièshǒu zhuāwán liào yǐhòu tíngzhù le, chùmōpíng bào gùzhàng dàimǎ E-líng-wǔ!", "Kỹ sư ơi, cánh tay robot gắp xong phôi thì đứng khựng lại, màn hình HMI báo mã lỗi E05!"],
        ["Bạn", "E05是定位超时报警。先打到手动模式，我看一下X轴限位开关和接近开关。", "E-líng-wǔ shì dìngwèi chāoshí bàojǐng. Xiān dǎdào shǒudòng móshì, wǒ kàn yíxià X zhóu xiànwèi kāiguān hé jiējìn kāiguān.", "E05 là báo quá thời gian định vị. Chuyển sang chế độ tay trước, để tôi xem công tắc hành trình trục X và cảm biến tiệm cận."],
        ["Vận hành", "刚看PLC输入点X12指示灯没亮。", "Gāng kàn PLC shūrùdiǎn X-yī-èr zhǐshìdēng méi liàng.", "Vừa nhìn đèn tín hiệu đầu vào X12 trên PLC không thấy sáng ạ."],
        ["Bạn", "接近开关感应距离偏了，我调近一点再监控信号，正常了就回原点重新自动运行。", "Jiējìn kāiguān gǎnyìng jùlí piān le, wǒ tiáojìn yìdiǎn zài jiānkòng xìnhào, zhèngcháng le jiù huí yuándiǎn chóngxīn zìdòng yùnxíng.", "Khoảng cách bắt của cảm biến tiệm cận bị lệch rồi, tôi chỉnh gần lại chút rồi giám sát tín hiệu, ổn rồi thì cho về gốc chạy tự động lại."]
      ]
    },
    {
      title: "Chỉnh tốc độ biến tần và tải chương trình PLC",
      lines: [
        ["Kỹ sư trưởng", "传送带和贴标机的节拍还不够同步，需要修改变频器参数。", "Chuánsòngdài hé tiēbiāojī de jiépāi hái búgòu tóngbù, xūyào xiūgǎi biànpínqì cānshù.", "Nhịp của băng tải và máy dán nhãn vẫn chưa đồng bộ lắm, cần sửa thông số biến tần."],
        ["Bạn", "明白，我先把现在的PLC程序上传备份，然后再调整变频器频率。", "Míngbai, wǒ xiān bǎ xiànzài de PLC chéngxù shàngchuán bèifèn, ránhòu zài tiáozhěng biànpínqì pínlǜ.", "Vâng, em upload sao lưu chương trình PLC hiện tại trước, rồi mới chỉnh tần số biến tần."],
        ["Kỹ sư trưởng", "顺便把光电开关的延时调成0.2秒试试。", "Shùnbiàn bǎ guāngdiàn kāiguān de yánshí tiáochéng líng diǎn èr miǎo shìshi.", "Tiện thể chỉnh độ trễ của cảm biến quang thành 0.2 giây thử xem."],
        ["Bạn", "调试好了，现在连续跑了二十个产品都很准确！", "Tiáoshì hǎo le, xiànzài liánxù pǎo le èrshí gè chǎnpǐn dōu hěn zhǔnquè!", "Chạy thử xong rồi anh, vừa chạy liên tục 20 sản phẩm đều rất chính xác!"]
      ]
    }
  ]
}
];
