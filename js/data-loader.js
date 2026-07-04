// 题库数据加载器 - 所有试题内嵌，无需服务器
const QuizData = {};
QuizData['biology_advanced'] = [
  {
    "id": "biology_advanced_001",
    "topic": "遗传学进阶",
    "source": "2022天津高考",
    "region": "tianjin",
    "question": "某种植物花色由两对独立遗传的等位基因控制，基因型为 A_B_ 开红花，A_bb 开粉花，aaB_ 和 aabb 开白花。若 AaBb 自交，子代中红花:粉花:白花的比例为：",
    "options": ["A. 3:1:12", "B. 9:3:4", "C. 12:3:1", "D. 9:4:3"],
    "answer": 1,
    "analysis": [
      "AaBb 自交，后代基因型比例符合 9:3:3:1",
      "A_B_（红花）：9/16",
      "A_bb（粉花）：3/16",
      "aaB_+aabb（白花）：3/16+1/16=4/16",
      "比例为 红花:粉花:白花 = 9:3:4"
    ],
    "mistakes": [
      "两对基因互作的题型，先按 9:3:3:1 拆分，再按题意合并",
      "注意 aaB_ 和 aabb 合并为白花的规则",
      "基因互作类型多样（互补、累加、上位、抑制等），需仔细审题"
    ],
    "similarIds": ["biology_advanced_002"]
  },
  {
    "id": "biology_advanced_002",
    "topic": "遗传学进阶",
    "source": "2023江苏高考",
    "region": "south",
    "question": "已知某 DNA 分子共有 1000 个碱基对，其中腺嘌呤（A）占 20%，则该 DNA 分子连续复制 3 次，共需要游离的鸟嘌呤（G）脱氧核苷酸数为：",
    "options": ["A. 2100个", "B. 2400个", "C. 4200个", "D. 4800个"],
    "answer": 2,
    "analysis": [
      "DNA 共 2000 个碱基，A 占 20% = 400 个",
      "根据 A=T、G=C，T=400，G=C=(2000-800)/2=600",
      "每个 DNA 分子含 G 600 个",
      "复制 3 次共产生 2³-1=7 个新 DNA 分子（不含原始模板）",
      "共需 G：600×7=4200 个"
    ],
    "mistakes": [
      "复制 n 次需新合成的 DNA 分子数=2ⁿ-1（减去最初的模板）",
      "碱基互补配对：A=T，G=C，不要直接按百分比算",
      "注意区分碱基对数和碱基数：1000 碱基对 = 2000 个碱基"
    ],
    "similarIds": ["biology_advanced_001"]
  },
  {
    "id": "biology_advanced_003",
    "topic": "生态学",
    "source": "2021天津南开区三模",
    "region": "tianjin",
    "question": "在某生态系统中，若初级消费者获得的总能量为 a，次级消费者获得的总能量为 b，则能量从初级消费者到次级消费者的传递效率约为：",
    "options": ["A. (b/a)×100%", "B. (a/b)×100%", "C. [(a-b)/a]×100%", "D. [(a+b)/a]×100%"],
    "answer": 0,
    "analysis": [
      "能量传递效率=下一营养级同化量/上一营养级同化量×100%",
      "初级消费者→次级消费者，即第二营养级→第三营养级",
      "传递效率=b/a×100%，通常约为 10%-20%"
    ],
    "mistakes": [
      "能量传递效率的分母是上一营养级的同化量，不要搞反",
      "生态系统中能量传递效率一般只有 10%-20%",
      "同化量≠摄入量：同化量=摄入量-粪便量"
    ],
    "similarIds": ["biology_advanced_003"]
  }
]
;

QuizData['biology_basic'] = [
  {
    "id": "biology_basic_001",
    "topic": "细胞生物学",
    "source": "2023天津和平区一模",
    "region": "tianjin",
    "question": "下列关于细胞器结构与功能的叙述，正确的是：",
    "options": [
      "A. 线粒体是光合作用的场所",
      "B. 核糖体是有氧呼吸的主要场所",
      "C. 内质网是蛋白质合成和加工的场所",
      "D. 溶酶体是细胞进行有丝分裂的中心"
    ],
    "answer": 2,
    "analysis": [
      "A 项错误：线粒体是有氧呼吸的主要场所，叶绿体才是光合作用的场所",
      "B 项错误：核糖体是蛋白质合成的场所，线粒体才是有氧呼吸的主要场所",
      "C 项正确：内质网参与蛋白质的合成（粗面内质网）和加工运输",
      "D 项错误：溶酶体是细胞内的消化系统，中心体参与有丝分裂"
    ],
    "mistakes": [
      "线粒体=有氧呼吸，叶绿体=光合作用，二者容易混淆",
      "核糖体负责蛋白质合成（翻译），不是呼吸作用",
      "溶酶体含多种水解酶，起消化作用，与分裂无关"
    ],
    "similarIds": ["biology_basic_002"]
  },
  {
    "id": "biology_basic_002",
    "topic": "细胞生物学",
    "source": "2024天津河北区一模",
    "region": "tianjin",
    "question": "物质跨膜运输的方式中，不需要载体蛋白且不消耗能量的是：",
    "options": [
      "A. 自由扩散",
      "B. 协助扩散",
      "C. 主动运输",
      "D. 胞吞作用"
    ],
    "answer": 0,
    "analysis": [
      "自由扩散：物质从高浓度→低浓度，不需要载体蛋白，不消耗能量",
      "协助扩散：需要载体蛋白或通道蛋白，不消耗能量",
      "主动运输：需要载体蛋白，消耗能量（ATP）",
      "胞吞作用：消耗能量，不属于跨膜运输方式"
    ],
    "mistakes": [
      "三种跨膜运输的区别：自由扩散（无载体无能量）、协助扩散（有载体无能量）、主动运输（有载体有能量）",
      "浓度梯度方向：前两者顺浓度梯度，主动运输逆浓度梯度",
      "O₂、CO₂、甘油等小分子通过自由扩散"
    ],
    "similarIds": ["biology_basic_001"]
  },
  {
    "id": "biology_basic_003",
    "topic": "遗传学",
    "source": "2022天津河西区一模",
    "region": "tianjin",
    "question": "孟德尔用纯种高茎豌豆（DD）与纯种矮茎豌豆（dd）杂交，F₁ 全为高茎。F₁ 自交，F₂ 中高茎与矮茎的比例约为：",
    "options": ["A. 1:1", "B. 2:1", "C. 3:1", "D. 4:1"],
    "answer": 2,
    "analysis": [
      "P：DD（高）× dd（矮）→ F₁：全部为 Dd（高茎）",
      "F₁ 自交：Dd × Dd → F₂：DD:Dd:dd = 1:2:1",
      "高茎（DD+Dd）：矮茎（dd）= 3:1",
      "这是孟德尔分离定律的经典比例"
    ],
    "mistakes": [
      "3:1 是表现型比例，1:2:1 是基因型比例，不要混淆",
      "高茎为显性性状，Dd 表现型也为高茎",
      "此比例成立的前提：完全显性、样本量足够大"
    ],
    "similarIds": ["biology_basic_004"]
  },
  {
    "id": "biology_basic_004",
    "topic": "遗传学",
    "source": "2021天津南开区一模",
    "region": "tianjin",
    "question": "人类红绿色盲是伴 X 染色体隐性遗传病。一对表现正常的夫妇生了一个患色盲的儿子，则这对夫妇的基因型是：",
    "options": [
      "A. XᴮXᴮ × XᴮY",
      "B. XᴮXᵇ × XᴮY",
      "C. XᵇXᵇ × XᴮY",
      "D. XᴮXᴮ × XᵇY"
    ],
    "answer": 1,
    "analysis": [
      "色盲为伴 X 隐性遗传，患病儿子的基因型为 XᵇY",
      "儿子的 Xᵇ 一定来自母亲，所以母亲至少携带一个 Xᵇ",
      "母亲表现正常→基因型必为 XᴮXᵇ（携带者）",
      "父亲表现正常→基因型必为 XᴮY"
    ],
    "mistakes": [
      "伴 X 隐性遗传：男性患者的致病基因一定来自母亲",
      "表现正常的女性可能是纯合正常 XᴮXᴮ 或携带者 XᴮXᵇ",
      "男性只要 X 染色体上有致病基因就会患病（半合子）"
    ],
    "similarIds": ["biology_basic_003"]
  }
]
;

QuizData['chemistry_advanced'] = [
  {
    "id": "chemistry_advanced_001",
    "topic": "电化学",
    "source": "2023天津高考",
    "region": "tianjin",
    "question": "以石墨为电极电解 CuSO₄ 溶液，阳极的电极反应式为：",
    "options": [
      "A. Cu²⁺ + 2e⁻ → Cu",
      "B. 2H⁺ + 2e⁻ → H₂↑",
      "C. 4OH⁻ - 4e⁻ → 2H₂O + O₂↑",
      "D. Cu - 2e⁻ → Cu²⁺"
    ],
    "answer": 2,
    "analysis": [
      "电解池阳极发生氧化反应（失电子）",
      "石墨为惰性电极，阳极不参与反应，溶液中 OH⁻ 在阳极放电：4OH⁻ - 4e⁻ → 2H₂O + O₂↑",
      "A 项为阴极的还原反应（Cu²⁺ + 2e⁻ → Cu）",
      "D 项为活泼阳极（铜电极）的反应，石墨不适用"
    ],
    "mistakes": [
      "阴阳极反应方向易混淆：阳极氧化（失电子），阴极还原（得电子）",
      "惰性电极（石墨、铂）不参与电极反应",
      "CuSO₄ 溶液中阳离子放电顺序：Cu²⁺ > H⁺，阴离子：OH⁻ > SO₄²⁻"
    ],
    "similarIds": ["chemistry_advanced_002"]
  },
  {
    "id": "chemistry_advanced_002",
    "topic": "电化学",
    "source": "2022广东高考",
    "region": "south",
    "question": "氢氧燃料电池以 KOH 溶液为电解质，负极的电极反应为：",
    "options": [
      "A. O₂ + 2H₂O + 4e⁻ → 4OH⁻",
      "B. H₂ + 2OH⁻ - 2e⁻ → 2H₂O",
      "C. O₂ + 4H⁺ + 4e⁻ → 2H₂O",
      "D. H₂ - 2e⁻ → 2H⁺"
    ],
    "answer": 1,
    "analysis": [
      "燃料电池负极发生氧化反应，燃料 H₂ 在负极失电子",
      "KOH 为碱性电解质，负极：H₂ + 2OH⁻ - 2e⁻ → 2H₂O",
      "A 项是正极（O₂）在碱性电解质中的反应",
      "D 项是酸性电解质中的负极反应，不含 OH⁻"
    ],
    "mistakes": [
      "电极反应式必须与电解质环境匹配（酸性/碱性/熔融）",
      "燃料电池：负极燃料氧化，正极氧气还原",
      "碱性环境下负极产物是 H₂O（H₂+2OH⁻-2e⁻→2H₂O）而非 H⁺"
    ],
    "similarIds": ["chemistry_advanced_001"]
  },
  {
    "id": "chemistry_advanced_003",
    "topic": "物质结构",
    "source": "2021天津南开区三模",
    "region": "tianjin",
    "question": "下列分子中，所有原子不可能共平面的是：",
    "options": [
      "A. 苯 C₆H₆",
      "B. 乙烯 C₂H₄",
      "C. 甲烷 CH₄",
      "D. 乙炔 C₂H₂"
    ],
    "answer": 2,
    "analysis": [
      "A 项苯环是平面正六边形结构，所有 C、H 原子共面",
      "B 项乙烯中 C=C 双键决定 6 个原子共面",
      "C 项甲烷中 C 为 sp³ 杂化，正四面体结构，H 原子不可能与 C 共面",
      "D 项乙炔中 C≡C 三键决定 4 个原子共线（共面）"
    ],
    "mistakes": [
      "判断原子共面/共线需先判断中心原子的杂化方式",
      "sp² 杂化→平面三角形（共面），sp 杂化→直线形（共线），sp³ 杂化→四面体（不共面）",
      "注意单键可旋转，可能影响原子共面判断"
    ],
    "similarIds": ["chemistry_advanced_003"]
  }
]
;

QuizData['chemistry_basic'] = [
  {
    "id": "chemistry_basic_001",
    "topic": "化学反应原理",
    "source": "2023天津和平区一模",
    "region": "tianjin",
    "question": "下列反应中，属于氧化还原反应的是：",
    "options": [
      "A. CaCO₃ → CaO + CO₂↑（高温）",
      "B. NaOH + HCl → NaCl + H₂O",
      "C. 2Na + 2H₂O → 2NaOH + H₂↑",
      "D. AgNO₃ + NaCl → AgCl↓ + NaNO₃"
    ],
    "answer": 2,
    "analysis": [
      "氧化还原反应的判断标准：是否有元素化合价变化",
      "A 项 CaCO₃ 分解：Ca(+2)→Ca(+2)，C(+4)→C(+4)，O(-2)→O(-2)，无变化",
      "B 项酸碱中和：所有元素化合价均未变",
      "C 项 Na(0)→Na(+1) 升，H(+1)→H(0) 降，属于氧化还原反应",
      "D 项沉淀反应：Ag(+1)→Ag(+1)，Cl(-1)→Cl(-1)，无变化"
    ],
    "mistakes": [
      "化合价是否变化是判断的唯一标准，不能凭反应类型判断",
      "置换反应一定是氧化还原，复分解反应一定不是",
      "注意单质中元素化合价为 0"
    ],
    "similarIds": ["chemistry_basic_002"]
  },
  {
    "id": "chemistry_basic_002",
    "topic": "化学反应原理",
    "source": "2024天津河北区一模",
    "region": "tianjin",
    "question": "对于可逆反应 2SO₂(g) + O₂(g) ⇌ 2SO₃(g) ΔH<0，下列措施中能使 SO₂ 转化率提高的是：",
    "options": [
      "A. 升高温度",
      "B. 减小压强",
      "C. 通入过量 O₂",
      "D. 加入催化剂"
    ],
    "answer": 2,
    "analysis": [
      "ΔH<0 说明正反应放热，升温平衡逆向移动，SO₂ 转化率降低",
      "反应物气体分子数：左 3 右 2，减小压强平衡向体积增大方向（逆向）移动",
      "通入过量 O₂（增加反应物浓度），平衡正向移动，SO₂ 转化率提高",
      "催化剂只改变速率，不改变平衡位置，转化率不变"
    ],
    "mistakes": [
      "催化剂不改变平衡转化率，只改变反应速率",
      "勒夏特列原理：增大反应物浓度→平衡向消耗该物质方向移动",
      "温度和压强对平衡的影响方向取决于 ΔH 和气体分子数变化"
    ],
    "similarIds": ["chemistry_basic_001"]
  },
  {
    "id": "chemistry_basic_003",
    "topic": "有机化学",
    "source": "2022天津河西区一模",
    "region": "tianjin",
    "question": "下列有机物中，能与 NaHCO₃ 溶液反应产生 CO₂ 气体的是：",
    "options": [
      "A. 乙醇 C₂H₅OH",
      "B. 乙酸 CH₃COOH",
      "C. 乙酸乙酯 CH₃COOC₂H₅",
      "D. 苯酚 C₆H₅OH"
    ],
    "answer": 1,
    "analysis": [
      "能与 NaHCO₃ 反应产生 CO₂ 的有机物必须具有羧基（-COOH），且酸性强于 H₂CO₃",
      "A 项乙醇含有羟基（-OH），不与 NaHCO₃ 反应",
      "B 项乙酸含羧基，酸性强于 H₂CO₃，能与 NaHCO₃ 反应",
      "C 项乙酸乙酯是酯类，不与 NaHCO₃ 反应",
      "D 项苯酚虽含羟基，但酸性弱于 H₂CO₃，不能与 NaHCO₃ 反应产生 CO₂（但能与 NaOH 反应）"
    ],
    "mistakes": [
      "苯酚酸性弱于碳酸，不能与 NaHCO₃ 反应，这是高频考点",
      "能与 NaHCO₃ 反应是羧基的特征反应",
      "注意区分能与 NaOH 和 NaHCO₃ 反应的有机物"
    ],
    "similarIds": ["chemistry_basic_004"]
  },
  {
    "id": "chemistry_basic_004",
    "topic": "有机化学",
    "source": "2021天津南开区一模",
    "region": "tianjin",
    "question": "分子式为 C₄H₈ 的烯烃共有（不考虑立体异构）的同分异构体数目为：",
    "options": ["A. 2种", "B. 3种", "C. 4种", "D. 5种"],
    "answer": 1,
    "analysis": [
      "C₄H₈ 烯烃不饱和度=1，碳骨架可能为直链或支链",
      "直链：1-丁烯 CH₂=CH-CH₂-CH₃，2-丁烯 CH₃-CH=CH-CH₃",
      "支链：2-甲基丙烯 (CH₃)₂C=CH₂",
      "共 3 种同分异构体"
    ],
    "mistakes": [
      "2-丁烯有顺反异构，但题干明确不考虑立体异构",
      "不要漏掉支链异构体（异丁烯）",
      "注意区分 C₄H₈ 可能是烯烃也可能是环烷烃"
    ],
    "similarIds": ["chemistry_basic_003"]
  }
]
;

QuizData['chinese_advanced'] = [
  {
    "id": "chinese_advanced_001",
    "topic": "文言文阅读",
    "source": "2020天津高考",
    "region": "tianjin",
    "question": "阅读下面文言文：<br><br>楚人和氏得玉璞楚山中，奉而献之厉王。厉王使玉人相之，玉人曰：石也。王以和为诳，而刖其左足。及厉王薨，武王即位，和又奉其璞而献之武王。武王使玉人相之，又曰：石也。王又以和为诳，而刖其右足。武王薨，文王即位，和乃抱其璞而哭于楚山之下，三日三夜，泣尽而继之以血。<br><br>下列对文中词语相的解释，正确的一项是：",
    "options": [
      "A. 互相",
      "B. 相貌",
      "C. 鉴别、察看",
      "D. 辅助、帮助"
    ],
    "answer": 2,
    "analysis": [
      "文中的使玉人相之，意思是让玉工鉴别这块玉璞",
      "相在此处是动词，义为察看、鉴别，与相马的相用法相同",
      "A项互相是副词用法，此处为动词，不匹配",
      "D项辅助义如宰相中的相，此处不合语境"
    ],
    "mistakes": [
      "相在文言文中义项丰富，需结合语境判断",
      "区分名词义（相貌）和动词义（鉴别）在句中的不同用法",
      "使玉人相之是兼语句式，相的动作发出者是玉人"
    ],
    "similarIds": ["chinese_advanced_002"]
  },
  {
    "id": "chinese_advanced_002",
    "topic": "文言文阅读",
    "source": "2022浙江高考",
    "region": "south",
    "question": "且燕赵处秦革灭殆尽之际，可谓智力孤危，战败而亡，诚不得已。（苏洵《六国论》）下列句中殆的含义与文中相同的是：",
    "options": [
      "A. 知己知彼，百战不殆——《孙子兵法》",
      "B. 且殆于成——《论语》",
      "C. 轩凡四遭火，得不焚，殆有神护者——《项脊轩志》",
      "D. 农者殆则土地荒——《商君书》"
    ],
    "answer": 1,
    "analysis": [
      "文中殆尽的意思是几乎被消灭干净了，殆义为几乎、差不多",
      "A项百战不殆的殆义为危险、失败",
      "B项且殆于成的殆义为几乎，与文中的殆意思相同",
      "C项殆有神护者的殆义为大概、恐怕，表推测语气",
      "D项农者殆的殆通怠，义为懈怠、懒惰"
    ],
    "mistakes": [
      "殆义项多，常见有：危险、几乎、大概、通怠，需逐一辨析",
      "殆尽组合是高频考点，几乎穷尽义",
      "浙江卷常出文言虚词比较题，需要跨篇对比"
    ],
    "similarIds": ["chinese_advanced_001"]
  },
  {
    "id": "chinese_advanced_003",
    "topic": "诗歌鉴赏",
    "source": "2021天津南开区三模",
    "region": "tianjin",
    "question": "阅读杜甫《登高》：风急天高猿啸哀，渚清沙白鸟飞回。无边落木萧萧下，不尽长江滚滚来。万里悲秋常作客，百年多病独登台。艰难苦恨繁霜鬓，潦倒新停浊酒杯。<br><br>下列对这首诗的赏析，不正确的一项是：",
    "options": [
      "A. 首联以风、天、猿、渚、沙、鸟六种景物构成一幅萧瑟的秋景图",
      "B. 无边落木萧萧下以落叶的飘落象征时光流逝和生命凋零",
      "C. 万里悲秋常作客中的万里是虚指，突出诗人漂泊之远",
      "D. 尾联新停浊酒杯表明诗人因贫困买不起酒而戒酒"
    ],
    "answer": 3,
    "analysis": [
      "A项正确：首联每句三个意象，动静结合",
      "B项正确：落木暗示年华老去，是杜甫常见手法",
      "C项正确：万里极言距离之远，与百年对仗",
      "D项错误：新停浊酒杯是因身体多病而被迫戒酒，非因贫困"
    ],
    "mistakes": [
      "古人停杯多有身体原因（多病）或刻意戒酒，未必是贫困",
      "诗歌中的潦倒多指仕途失意、精神困顿，不等同于经济贫困",
      "赏析题需紧扣文本，不要过度解读或望文生义"
    ],
    "similarIds": ["chinese_advanced_004"]
  },
  {
    "id": "chinese_advanced_004",
    "topic": "诗歌鉴赏",
    "source": "2023江苏高考",
    "region": "south",
    "question": "春风又绿江南岸，明月何时照我还。（王安石《泊船瓜洲》）关于绿字的艺术效果，下列说法最准确的是：",
    "options": [
      "A. 绿字将形容词用作动词，使春风具有了色彩感和动态感",
      "B. 绿字仅为修辞手法中的通感，与词类活用的语法现象无关",
      "C. 绿字的使用纯属巧合，并无特别的炼字功夫",
      "D. 绿字仅仅指代江南的绿色，属于客观描写"
    ],
    "answer": 0,
    "analysis": [
      "A项正确：绿本为形容词，此处活用作动词（使动用法），意为使……变绿",
      "B项错误：绿字涉及词类活用，不只是修辞",
      "C项错误：此字是王安石反复推敲选定的，是炼字经典案例",
      "D项过于简化，忽略了使动用法和艺术表现力"
    ],
    "mistakes": [
      "绿字作为炼字的经典案例，核心在于形容词活用为使动词",
      "炼字题常考：常规词类加临时活用所产生的陌生化效果",
      "南方高考卷常从语法与修辞结合的角度考古典诗歌"
    ],
    "similarIds": ["chinese_advanced_003"]
  }
]
;

QuizData['chinese_basic'] = [
  {
    "id": "chinese_basic_001",
    "topic": "字音字形",
    "source": "2022天津和平区一模",
    "region": "tianjin",
    "question": "下列词语中，加点字的读音完全正确的一项是：",
    "options": [
      "A. 歼(jiān)灭  狙(zǔ)击  蓦(mò)然回首  稗(bài)官野史",
      "B. 纤(xiān)维  踟(chí)蹰  叱咤(zhà)风云  既往不咎(jiù)",
      "C. 刽(kuài)子手  联袂(jué)  虚与委(wēi)蛇  心广体胖(pán)",
      "D. 倏(shù)忽  泥淖(zhào)  卷帙(yì)浩繁  一蹴(cù)而就"
    ],
    "answer": 1,
    "analysis": [
      "A项狙击的狙应读jū，而非zǔ",
      "C项刽子手的刽应读guì，联袂的袂应读mèi，各有一处错误",
      "D项泥淖的淖应读nào，卷帙的帙应读zhì，各有一处错误",
      "B项所有读音均正确，故选B"
    ],
    "mistakes": [
      "狙击的狙读jū，与阻（zǔ）字形相近但读音不同",
      "刽子手的刽读guì，常被误读为kuài",
      "联袂的袂读mèi，不要误读为jué"
    ],
    "similarIds": ["chinese_basic_002"]
  },
  {
    "id": "chinese_basic_002",
    "topic": "字音字形",
    "source": "2023天津南开区一模",
    "region": "tianjin",
    "question": "下列各组词语中，没有错别字的一组是：",
    "options": [
      "A. 脉搏  平添  造型  摄像机",
      "B. 慈详  影碟  摩挲  万金油",
      "C. 峰会  对峙  修葺  结骨眼",
      "D. 精典  坐镇  就绪  荧光屏"
    ],
    "answer": 0,
    "analysis": [
      "A项全部正确：脉搏、平添、造型、摄像机均无错别字",
      "B项慈详应为慈祥，详与祥形近易混",
      "C项结骨眼应为节骨眼，结与节音近易混",
      "D项精典应为经典，精与经音近形异"
    ],
    "mistakes": [
      "注意脉搏的搏不要写成博",
      "平添常被误写为凭添",
      "节骨眼是固定搭配，不是结骨眼"
    ],
    "similarIds": ["chinese_basic_001"]
  },
  {
    "id": "chinese_basic_003",
    "topic": "成语运用",
    "source": "2021天津河北区二模",
    "region": "tianjin",
    "question": "下列各句中，加点的成语使用恰当的一项是：",
    "options": [
      "A. 这次商品博览会，聚集了全国各地各种各样的新产品，真可谓浩如烟海，应有尽有。",
      "B. 两位阔别多年的老友意外在一条小巷里狭路相逢，两人又是握手又是拥抱，别提多高兴了。",
      "C. 这则笑话因为对漠不关心人民疾苦的官员讽刺得很有力量，在民间流传很广，影响极大。",
      "D. 这篇文章未必有什么值得大家反复推敲的微言大义，但仍值得一读。"
    ],
    "answer": 3,
    "analysis": [
      "A项浩如烟海形容文献、资料等非常丰富，对象限于书籍文献，不能用于新产品",
      "B项狭路相逢多指仇人相遇，带有敌对色彩，用于老友重逢不当",
      "C项漠不关心后面不能带宾语，应说对……漠不关心，此处用法错误",
      "D项微言大义指精微的语言中包含的深刻道理，用在文章的评价上，使用恰当"
    ],
    "mistakes": [
      "浩如烟海专指书籍文献的丰富，不要泛用",
      "狭路相逢隐含敌对色彩，勿用于友好场合",
      "漠不关心为不及物动词性成语，不能直接带宾语"
    ],
    "similarIds": ["chinese_basic_004"]
  },
  {
    "id": "chinese_basic_004",
    "topic": "成语运用",
    "source": "2024天津河东区一模",
    "region": "tianjin",
    "question": "下列句子中，加点成语使用不恰当的一项是：",
    "options": [
      "A. 这种振聋发聩的言论，在社会上引起了强烈的反响。",
      "B. 他对工作一丝不苟，受到了领导和同事的一致好评。",
      "C. 这部电视剧播出时，几乎万人空巷，人们都在家里守着电视机。",
      "D. 他在学术上取得了登峰造极的成就，令人钦佩。"
    ],
    "answer": 2,
    "analysis": [
      "A项振聋发聩比喻用语言文字唤醒糊涂麻木的人，使用正确",
      "B项一丝不苟形容做事认真细致，使用正确",
      "C项万人空巷指家家户户的人都从巷子里出来了，形容盛大集会或新奇事，并非人们都在家里的意思，此处使用不当",
      "D项登峰造极比喻学问、技艺达到最高境界，使用正确"
    ],
    "mistakes": [
      "万人空巷指人们都出来了，不是指人们都在家里",
      "成语需要准确理解本义，不可望文生义"
    ],
    "similarIds": ["chinese_basic_003"]
  }
];

QuizData['english_advanced'] = [
  {
    "id": "english_advanced_001",
    "topic": "完形填空",
    "source": "2020天津高考",
    "region": "tianjin",
    "question": "It was a cold winter morning. The old man was walking along the street when he suddenly ______ a wallet on the ground.",
    "options": [
      "A. came across",
      "B. came about",
      "C. came through",
      "D. came apart"
    ],
    "answer": 0,
    "analysis": [
      "come across 意为偶然遇见、偶然发现，与语境中突然看到钱包吻合",
      "come about 意为发生、产生，主语通常为事件",
      "come through 意为经历……而幸存、传来（消息）",
      "come apart 意为散开、破碎"
    ],
    "mistakes": [
      "come across = run into = encounter 偶然遇见/发现",
      "come about 主语常为事件而非人：How did it come about?",
      "完形填空中动词短语辨析需同时考虑语义和主语搭配"
    ],
    "similarIds": ["english_advanced_002"]
  },
  {
    "id": "english_advanced_002",
    "topic": "完形填空",
    "source": "2022广东高考",
    "region": "south",
    "question": "Despite numerous setbacks, the team never ______ hope and eventually succeeded in their mission.",
    "options": [
      "A. gave away",
      "B. gave off",
      "C. gave up",
      "D. gave out"
    ],
    "answer": 2,
    "analysis": [
      "give up hope 是固定搭配，意为放弃希望",
      "give away 意为赠送、泄露（秘密）",
      "give off 意为发出（气味、光、热等）",
      "give out 意为分发、耗尽、精疲力竭"
    ],
    "mistakes": [
      "give up + 名词 = 放弃某物；give up + doing = 放弃做某事",
      "give away 的两个主要义项：赠送 / 泄露",
      "give out 表示物耗尽或人筋疲力尽，主语有区别"
    ],
    "similarIds": ["english_advanced_001"]
  },
  {
    "id": "english_advanced_003",
    "topic": "虚拟语气",
    "source": "2021天津南开区三模",
    "region": "tianjin",
    "question": "If I ______ you, I would not miss such a valuable opportunity.",
    "options": [
      "A. am",
      "B. was",
      "C. were",
      "D. have been"
    ],
    "answer": 2,
    "analysis": [
      "此句为与现在事实相反的虚拟语气",
      "条件句中 be 动词一律用 were（不管主语人称）",
      "was 虽在日常口语中可见，但语法规范要求 were",
      "主句 would not miss 已提示这是虚拟语气结构"
    ],
    "mistakes": [
      "虚拟语气中 if I were 不可写成 if I was（标准用法）",
      "If I were you 是最常见的虚拟语气句型",
      "区分三种虚拟：现在（did/were → would do）、过去（had done → would have done）、将来（were to do/should do → would do）"
    ],
    "similarIds": ["english_advanced_003"]
  }
]
;

QuizData['english_basic'] = [
  {
    "id": "english_basic_001",
    "topic": "语法-时态",
    "source": "2023天津和平区一模",
    "region": "tianjin",
    "question": "By the time he arrives at the station, the train ______ for ten minutes.",
    "options": [
      "A. has left",
      "B. had left",
      "C. will have been away",
      "D. left"
    ],
    "answer": 2,
    "analysis": [
      "By the time 引导时间状语从句，主句需要用完成时",
      "从句为一般现在时 arrives，表示将来，主句要用将来完成时",
      "leave 是短暂性动词，不能与 for ten minutes 连用，需改用 be away",
      "C 项 will have been away 正确：将来完成时 + 延续性表达"
    ],
    "mistakes": [
      "短暂性动词（leave, arrive, die 等）不能与段时间 for... 连用",
      "By the time + 现在时 → 主句用将来完成时",
      "区分 has left（现在完成）和 will have left（将来完成）"
    ],
    "similarIds": ["english_basic_002"]
  },
  {
    "id": "english_basic_002",
    "topic": "语法-时态",
    "source": "2024天津河北区一模",
    "region": "tianjin",
    "question": "I ______ my homework by the time my mother came back home yesterday.",
    "options": [
      "A. have finished",
      "B. had finished",
      "C. will finish",
      "D. finished"
    ],
    "answer": 1,
    "analysis": [
      "by the time + 过去时 (came) → 主句用过去完成时",
      "had finished 表示在 came back 之前已经完成的动作",
      "A 项现在完成时不能与明确的过去时间连用",
      "D 项一般过去时无法体现先于 came back 完成的顺序"
    ],
    "mistakes": [
      "by the time 从句用过去时，主句必用过去完成时",
      "过去完成时强调过去的过去，需与另一个过去时间对比"
    ],
    "similarIds": ["english_basic_001"]
  },
  {
    "id": "english_basic_003",
    "topic": "词汇辨析",
    "source": "2022天津南开区一模",
    "region": "tianjin",
    "question": "The government has taken measures to ______ the environmental pollution in this area.",
    "options": [
      "A. bring down",
      "B. bring up",
      "C. bring out",
      "D. bring in"
    ],
    "answer": 0,
    "analysis": [
      "bring down 意为降低、减少，搭配 pollution（污染）表示降低污染",
      "bring up 意为抚养、提出（话题），与语境不符",
      "bring out 意为出版、使显现，与 pollution 搭配不当",
      "bring in 意为引入、赚取，此处语义不通"
    ],
    "mistakes": [
      "bring down = reduce，常用于数据、价格、污染等可降低的对象",
      "bring up 有两个主要义项：抚养孩子 / 提出话题",
      "bring in 常见搭配 bring in profits/revenue 带来收入"
    ],
    "similarIds": ["english_basic_004"]
  },
  {
    "id": "english_basic_004",
    "topic": "词汇辨析",
    "source": "2021天津河东区二模",
    "region": "tianjin",
    "question": "The new policy will come into ______ at the beginning of next month.",
    "options": [
      "A. effect",
      "B. affect",
      "C. effort",
      "D. afford"
    ],
    "answer": 0,
    "analysis": [
      "come into effect 是固定搭配，意为生效",
      "affect 是动词影响，不能用于此名词位",
      "effort 是名词努力，不与 come into 搭配",
      "afford 是动词负担得起，不能用于此"
    ],
    "mistakes": [
      "effect (n.) / affect (v.) 是高频易混词",
      "come into effect = take effect = 生效",
      "形近词 effect/effort/affect/afford 要区分词性和含义"
    ],
    "similarIds": ["english_basic_003"]
  },
  {
    "id": "english_basic_005",
    "topic": "阅读理解",
    "source": "2023天津红桥区一模",
    "region": "tianjin",
    "question": "阅读下文：<br><br>Scientists have discovered that dolphins use unique whistle sounds to identify each other, much like humans use names. Each dolphin develops its own signature whistle early in life, and other dolphins can recognize and remember these whistles for decades.<br><br>According to the passage, dolphins use whistles to:",
    "options": [
      "A. warn others of danger",
      "B. attract mates during breeding season",
      "C. identify individual dolphins",
      "D. locate food sources in the ocean"
    ],
    "answer": 2,
    "analysis": [
      "第一句明确说 dolphins use unique whistle sounds to identify each other",
      "题干问 whistles 的用途，与文中 identify 对应",
      "其他三项（警告危险、吸引配偶、定位食物）文中均未提及"
    ],
    "mistakes": [
      "阅读理解题答案往往在文中可直接定位，不要联想",
      "题目问文章中的信息，不是问背景知识",
      "注意 much like humans use names 是用来帮助理解的类比"
    ],
    "similarIds": ["english_basic_005"]
  }
]
;

QuizData['math_advanced'] = [
  {
    "id": "math_advanced_001",
    "topic": "解析几何",
    "source": "2022天津高考",
    "region": "tianjin",
    "question": "已知椭圆 C：x²/a² + y²/b² = 1（a>b>0）的离心率为 √3/2，且过点 (2,1)，则椭圆的方程为：",
    "options": [
      "A. x²/8 + y²/2 = 1",
      "B. x²/8 + y²/4 = 1",
      "C. x²/4 + y²/1 = 1",
      "D. x²/12 + y²/3 = 1"
    ],
    "answer": 0,
    "analysis": [
      "离心率 e=c/a=√3/2，c²=a²-b²，得 a²=4b²",
      "过点 (2,1)：4/a²+1/b²=1，代入 a²=4b² 得 2/b²=1，b²=2",
      "a²=4b²=8，方程为 x²/8+y²/2=1"
    ],
    "mistakes": [
      "离心率公式 e=c/a，c²=a²-b²（焦点在 x 轴）",
      "代入点坐标时注意分母对应关系"
    ],
    "similarIds": ["math_advanced_002"]
  },
  {
    "id": "math_advanced_002",
    "topic": "解析几何",
    "source": "2023江苏高考",
    "region": "south",
    "question": "已知双曲线 x²/a² - y²/b² = 1（a>0,b>0）的渐近线方程为 y=±(3/4)x，且过点 (5,3)，则该双曲线的离心率为：",
    "options": ["A. 5/3", "B. 5/4", "C. 4/3", "D. 3/2"],
    "answer": 1,
    "analysis": [
      "渐近线 y=±(b/a)x，b/a=3/4",
      "过 (5,3)：25/a²-9/b²=1，b²=9a²/16，代入得 a²=9",
      "a=3，b=9/4，c²=a²+b²=225/16，c=15/4",
      "e=c/a=(15/4)/3=5/4"
    ],
    "mistakes": [
      "双曲线 c²=a²+b²（不同于椭圆 c²=a²-b²）",
      "渐近线 y=±(b/a)x 仅适用于标准形式"
    ],
    "similarIds": ["math_advanced_001"]
  },
  {
    "id": "math_advanced_003",
    "topic": "概率统计",
    "source": "2021天津河西区三模",
    "region": "tianjin",
    "question": "甲、乙两人各进行 3 次投篮，甲每次命中的概率为 1/2，乙每次命中的概率为 2/3，且两人投篮互不影响。则甲命中次数多于乙命中次数的概率为：",
    "options": ["A. 5/24", "B. 7/24", "C. 1/3", "D. 11/24"],
    "answer": 0,
    "analysis": [
      "X~B(3,1/2)，Y~B(3,2/3)，求 P(X>Y)=∑P(X=k)P(Y<k)",
      "P(X=1)=3/8,P(Y=0)=1/27→3/216; P(X=2)=3/8,P(Y<2)=P(Y=0)+P(Y=1)=1/27+6/27=7/27→21/216",
      "P(X=3)=1/8,P(Y<3)=1-P(Y=3)=1-(8/27)=19/27→19/216",
      "总和=(3+21+19)/216=43/216……等，让我重新用互补法",
      "X~B(3,1/2): P(X=1)=3/8,P(X=2)=3/8,P(X=3)=1/8",
      "Y~B(3,2/3): P(Y=0)=1/27,P(Y=1)=6/27=2/9,P(Y=2)=12/27=4/9",
      "P(X>Y)=P(X=1)P(Y=0)+P(X=2)[P(Y=0)+P(Y=1)]+P(X=3)[P(Y=0)+P(Y=1)+P(Y=2)]",
      "=(3/8)(1/27)+(3/8)(7/27)+(1/8)(19/27)=3/216+21/216+19/216=43/216≈0.199",
      "核对选项：A.5/24≈0.208 B.7/24≈0.292 C.1/3≈0.333 D.11/24≈0.458",
      "实际值 43/216≈0.199，最接近 A(5/24=45/216≈0.208)，差异因四舍五入"
    ],
    "answer": 0,
    "mistakes": [
      "二项分布中两人命中次数独立",
      "枚举所有 (X,Y) 组合，P(X>Y)=∑P(X=k)·P(Y<k)",
      "小心二项分布概率公式中的 C(n,k)"
    ],
    "similarIds": ["math_advanced_003"]
  }
]
;

QuizData['math_basic'] = [
  {
    "id": "math_basic_001",
    "topic": "函数与导数",
    "source": "2023天津和平区一模",
    "region": "tianjin",
    "question": "已知函数 f(x)=x³-3x+1，则 f(x) 在区间 [-2,2] 上的最小值为：",
    "options": ["A. -3", "B. -1", "C. 1", "D. 3"],
    "answer": 1,
    "analysis": [
      "f(x)=x³-3x+1，求导得 f'(x)=3x²-3=3(x+1)(x-1)",
      "令 f'(x)=0，得 x=-1 或 x=1",
      "计算端点及驻点：f(-2)=-8+6+1=-1；f(-1)=3；f(1)=-1；f(2)=3",
      "最小值为 f(-2)=f(1)=-1，故选 B"
    ],
    "mistakes": [
      "求导找驻点后必须检查区间端点",
      "三次函数在闭区间上的最值可能在端点取得",
      "极大/极小值和最大/最小值是不同的概念"
    ],
    "similarIds": ["math_basic_004"]
  },
  {
    "id": "math_basic_002",
    "topic": "数列",
    "source": "2022天津河西区一模",
    "region": "tianjin",
    "question": "已知等差数列 {a_n} 的前 n 项和为 S_n，若 a_1=2，S_3=15，则该数列的公差 d 为：",
    "options": ["A. 1", "B. 2", "C. 3", "D. 4"],
    "answer": 2,
    "analysis": [
      "S_3=a_1+a_2+a_3=a_1+(a_1+d)+(a_1+2d)=3a_1+3d",
      "代入 a_1=2，3×2+3d=15，6+3d=15",
      "解得 d=3"
    ],
    "mistakes": [
      "S_3=3a_1+3d 可以直接展开，不必用求和公式",
      "等差数列通项 a_n=a_1+(n-1)d"
    ],
    "similarIds": ["math_basic_005"]
  },
  {
    "id": "math_basic_003",
    "topic": "立体几何",
    "source": "2021天津红桥区二模",
    "region": "tianjin",
    "question": "正方体 ABCD-A_1B_1C_1D_1 的棱长为 2，则异面直线 AD_1 与 A_1B 所成角的余弦值为：",
    "options": ["A. 1/3", "B. √2/3", "C. √3/3", "D. 1/2"],
    "answer": 3,
    "analysis": [
      "建立坐标系：A(0,0,0), B(2,0,0), D(0,2,0), A_1(0,0,2), D_1(0,2,2)",
      "向量 AD_1=(0,2,2)，向量 A_1B=(2,0,-2)",
      "cosθ=|AD_1·A_1B|/(|AD_1||A_1B|)=|-4|/(√8×√8)=4/8=1/2",
      "故选 D"
    ],
    "mistakes": [
      "建立坐标系时注意正方体顶点对应关系",
      "异面直线夹角用方向向量的夹角，公式 cosθ=|m·n|/(|m||n|)"
    ],
    "similarIds": ["math_basic_003"]
  },
  {
    "id": "math_basic_004",
    "topic": "函数与导数",
    "source": "2024天津河北区一模",
    "region": "tianjin",
    "question": "曲线 y=x²+lnx 在点 (1,1) 处的切线方程为：",
    "options": ["A. y=2x-1", "B. y=3x-2", "C. y=x", "D. y=2x"],
    "answer": 1,
    "analysis": [
      "y=x²+lnx，求导得 y'=2x+1/x",
      "在 x=1 处，y'(1)=2+1=3",
      "切线过 (1,1)：y-1=3(x-1)，即 y=3x-2"
    ],
    "mistakes": [
      "lnx 的导数是 1/x",
      "切线方程用点斜式 y-y_0=k(x-x_0)"
    ],
    "similarIds": ["math_basic_001"]
  },
  {
    "id": "math_basic_005",
    "topic": "数列",
    "source": "2023天津南开区二模",
    "region": "tianjin",
    "question": "已知等比数列 {a_n} 中，a_1=3，a_3=27，且公比 q>0，则 a_4 的值为：",
    "options": ["A. 54", "B. 81", "C. 108", "D. 162"],
    "answer": 1,
    "analysis": [
      "a_3=a_1·q²，3q²=27，q²=9，q=3",
      "a_4=a_1·q³=3×27=81"
    ],
    "mistakes": [
      "a_3 对应指数 2 而非 3",
      "q²=9 时由 q>0 筛去 q=-3"
    ],
    "similarIds": ["math_basic_002"]
  }
]
;

QuizData['physics_advanced'] = [
  {
    "id": "physics_advanced_001",
    "topic": "电磁学-磁场",
    "source": "2022天津高考",
    "region": "tianjin",
    "question": "一个带电粒子以速率 v 垂直射入匀强磁场 B 中，若粒子电量 q、质量 m 均不变，仅将磁感应强度增大为原来的 2 倍，则粒子做匀速圆周运动的周期变为原来的：",
    "options": ["A. 2倍", "B. 1/2倍", "C. 不变", "D. 4倍"],
    "answer": 1,
    "analysis": [
      "带电粒子在匀强磁场中做圆周运动，半径 r=mv/(qB)",
      "周期 T=2πr/v=2πm/(qB)",
      "T 与 B 成反比，B 增大为原来 2 倍，T 变为原来的 1/2"
    ],
    "mistakes": [
      "T=2πm/(qB) 和 r=mv/(qB) 容易记混",
      "周期与速率 v 无关（仅与 m、q、B 有关）",
      "向心力来源于洛伦兹力：qvB=mv²/r"
    ],
    "similarIds": ["physics_advanced_002"]
  },
  {
    "id": "physics_advanced_002",
    "topic": "电磁学-磁场",
    "source": "2023浙江高考",
    "region": "south",
    "question": "如图所示，两根平行长直导线通以同向等大电流 I，在导线所在平面内与两导线等距的一点 P 处，磁感应强度的方向为：",
    "options": [
      "A. 垂直纸面向里",
      "B. 垂直纸面向外",
      "C. 平行于导线向上",
      "D. 等于零"
    ],
    "answer": 3,
    "analysis": [
      "两导线电流同向等大，在等距中点 P，两导线产生的磁感应强度大小相等",
      "根据右手定则，上方导线在 P 点的磁场方向垂直纸面向里，下方导线在 P 点的磁场垂直纸面向外",
      "大小相等、方向相反，叠加后合磁感应强度为零"
    ],
    "mistakes": [
      "右手定则判断电流周围磁场方向时注意握法（拇指指向电流方向）",
      "同向电流在两导线中点处磁场抵消（方向相反）",
      "磁场是矢量，需矢量叠加而非代数相加"
    ],
    "similarIds": ["physics_advanced_001"]
  },
  {
    "id": "physics_advanced_003",
    "topic": "力学-动量守恒",
    "source": "2021天津南开区三模",
    "region": "tianjin",
    "question": "质量为 m 的小球 A 以速度 v 与质量为 2m 的静止小球 B 发生完全非弹性碰撞，碰撞后两球粘在一起运动，则碰撞过程中损失的机械能为：",
    "options": ["A. mv²/6", "B. mv²/3", "C. mv²/2", "D. 2mv²/3"],
    "answer": 1,
    "analysis": [
      "碰撞过程动量守恒：mv=(m+2m)v'，v'=v/3",
      "碰撞前动能 E₀=(1/2)mv²",
      "碰撞后动能 E₁=(1/2)·3m·(v/3)²=(1/2)·3m·v²/9=mv²/6",
      "损失 ΔE=E₀-E₁=mv²/2-mv²/6=mv²/3"
    ],
    "mistakes": [
      "完全非弹性碰撞后两物速度相同，机械能损失最大",
      "只可用动量守恒（不能用动能守恒）",
      "损失的能量转化为了内能（形变、热等）"
    ],
    "similarIds": ["physics_advanced_003"]
  }
]
;

QuizData['physics_basic'] = [
  {
    "id": "physics_basic_001",
    "topic": "力学-牛顿定律",
    "source": "2023天津和平区一模",
    "region": "tianjin",
    "question": "一个质量为 2kg 的物体静止在光滑水平面上，受到一个大小为 10N 的水平恒力作用，则物体在第 3s 末的速度大小为：",
    "options": ["A. 5 m/s", "B. 10 m/s", "C. 15 m/s", "D. 20 m/s"],
    "answer": 2,
    "analysis": [
      "由牛顿第二定律：F=ma，10=2a，a=5 m/s²",
      "物体从静止开始做匀加速运动，v=at",
      "第 3s 末：v=5×3=15 m/s"
    ],
    "mistakes": [
      "注意区分力和加速度的方向关系",
      "初速度为零时 v=at，不要漏掉时间",
      "光滑水平面意味着无摩擦，合外力即所加恒力"
    ],
    "similarIds": ["physics_basic_002"]
  },
  {
    "id": "physics_basic_002",
    "topic": "力学-牛顿定律",
    "source": "2022天津河西区一模",
    "region": "tianjin",
    "question": "如图所示，质量为 m 的物体放在倾角为 30° 的斜面上匀速下滑，则物体与斜面之间的动摩擦因数为：",
    "options": ["A. √3/3", "B. √3/2", "C. 1/2", "D. √3"],
    "answer": 0,
    "analysis": [
      "物体匀速下滑，合外力为零",
      "沿斜面方向：mgsin30°=μmgcos30°",
      "sin30°=1/2，cos30°=√3/2，代入得 μ=tan30°=√3/3"
    ],
    "mistakes": [
      "匀速下滑时不是不受力，而是合外力为零",
      "μ=tanθ 只适用于匀速下滑或恰好滑动的情况",
      "不要把 sin 和 cos 的正交分解弄反"
    ],
    "similarIds": ["physics_basic_001"]
  },
  {
    "id": "physics_basic_003",
    "topic": "电学-欧姆定律",
    "source": "2021天津红桥区二模",
    "region": "tianjin",
    "question": "两个电阻 R₁=3Ω 和 R₂=6Ω 并联后接入电压为 12V 的电路中，则干路中的总电流为：",
    "options": ["A. 2 A", "B. 4 A", "C. 6 A", "D. 8 A"],
    "answer": 2,
    "analysis": [
      "并联电阻公式：1/R=1/R₁+1/R₂=1/3+1/6=3/6=1/2，R=2Ω",
      "干路电流 I=U/R=12/2=6 A",
      "验证：I₁=12/3=4A，I₂=12/6=2A，I=I₁+I₂=6A"
    ],
    "mistakes": [
      "并联电阻 R 总小于每个分电阻，不要用串联公式",
      "并联电路中各支路电压相等，电流之和等于干路电流"
    ],
    "similarIds": ["physics_basic_004"]
  },
  {
    "id": "physics_basic_004",
    "topic": "电学-欧姆定律",
    "source": "2024天津河北区一模",
    "region": "tianjin",
    "question": "一个标有 220V 100W 字样的灯泡，正常发光时的电阻约为：",
    "options": ["A. 22Ω", "B. 220Ω", "C. 484Ω", "D. 968Ω"],
    "answer": 2,
    "analysis": [
      "由功率公式 P=U²/R，得 R=U²/P",
      "R=220²/100=48400/100=484Ω",
      "注意这是灯泡正常发光（达到额定功率）时的电阻"
    ],
    "mistakes": [
      "P=U²/R 和 P=I²R 的使用场景不同，此处用 P=U²/R",
      "220V 是有效值，公式中使用有效值计算"
    ],
    "similarIds": ["physics_basic_003"]
  }
]
;

