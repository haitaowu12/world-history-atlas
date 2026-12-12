// Years select a reading window. The entry records own dates, locations, images
// and sources. See docs/WORLD_PAIRS.md for the evidence behind each pairing.
const b = (en, zh) => ({en, zh});
const side = (id, name, text, caption) => ({id, name, text, caption});

export const WORLD_PAIRS = [
  {
    year: -3200,
    question: b('How did cities manage food?', '早期城市怎样管理粮食？'),
    sides: [
      side('uruk-writing', b('Uruk', '乌鲁克'),
        b('Scribes marked clay tablets to keep track of goods and workers’ rations.', '书吏在泥板上刻下符号，记录货物和工人的口粮。')),
      side('liangzhu', b('Liangzhu', '良渚'),
        b('Rice farmers lived in a landscape of earthen dams and waterways.', '良渚人种植水稻，在水网间修筑土坝。'))
    ],
    insight: b('At Uruk, a clay tablet shows people keeping track of how they shared out food. At Liangzhu, dams show the scale of the work needed to manage water in a landscape of rice fields.',
      '在乌鲁克，泥板上的账目让我们看到人们怎样记录口粮的分配。在良渚，水坝让我们看到管理稻田周边的水系需要多大的工程。')
  },
  {
    year: -2500,
    question: b('What did neighbours build together?', '邻里之间合力建起了什么？'),
    sides: [
      side('caral', b('Caral', '卡拉尔'),
        b('Builders in Peru’s Supe Valley set sunken courts beside raised platforms.', '秘鲁苏佩河谷的建造者在高台旁开辟下沉式广场。')),
      side('mohenjo-daro', b('Mohenjo-daro', '摩亨佐达罗'),
        b('Wells, drains and a large bath reveal how the Indus city handled water.', '水井、排水沟和大浴池让我们看见这座印度河城市如何用水。'))
    ],
    insight: b('At Caral, look for spaces where people could gather. At Mohenjo-daro, follow water through the town. Both plans required people to coordinate work beyond a single household. The buildings alone cannot tell us who gave the orders.',
      '在卡拉尔，找找人们可以聚集的场所。在摩亨佐达罗，沿着水流穿过街区。两地的工程都需要许多家庭协作。单凭建筑，我们还无法知道谁在发号施令。')
  },
  {
    year: 200,
    question: b('What lies beyond the pyramids?', '金字塔之外还有什么？'),
    sides: [
      side('meroe-kush', b('Meroë', '麦罗埃'),
        b('Across this Kushite landscape, builders left temples and reservoirs as well as pyramids.', '在库施王国的这片土地上，建造者除了金字塔，还留下了神庙和蓄水设施。')),
      side('teotihuacan', b('Teotihuacan', '特奥蒂瓦坎'),
        b('Builders laid out a broad avenue and even changed the course of a river.', '建造者规划出宽阔的大道，甚至改变了河道。'))
    ],
    insight: b('Step back from the two silhouettes. Reservoirs bring water storage into the story of Meroë. A redirected river shows how Teotihuacan’s plan shaped the valley. Similar outlines alone give us no reason to infer a shared design tradition.',
      '从金字塔的轮廓往外看。麦罗埃的蓄水设施让人想到城里怎样储水，特奥蒂瓦坎改道的河流则让人看到城市规划怎样改变河谷。外形相似，还不足以推断两地的设计有共同源头。')
  },
  {
    year: 750,
    question: b('Where could a Buddhist learn?', '佛教徒可以在哪里学习？'),
    sides: [
      side('nalanda', b('Nalanda', '那烂陀'),
        b('Monasteries and shrines brought study, worship and daily life together.', '僧院与佛殿相邻，人们在这里研习、礼佛、起居。')),
      side('borobudur', b('Borobudur', '婆罗浮屠'),
        b('In Java, visitors can follow carved scenes as they move between terraces.', '在爪哇，参观者可以沿层层台基行走，依次观看浮雕。'))
    ],
    insight: b('Nalanda gives a community of learners a place to live. Borobudur invites a visitor to learn by walking and looking. The buildings suggest different ways to teach, even when we cannot reconstruct a particular lesson.',
      '那烂陀让求学者得以共同生活。婆罗浮屠引导来访者边走边看。即使无法还原具体的一堂课，建筑仍让我们看到不同的教学方式。')
  },
  {
    year: 1000,
    question: b('How did court life shape writing?', '宫廷生活如何影响写作？'),
    sides: [
      side('person-murasaki', b('Murasaki Shikibu', '紫式部'),
        b('Murasaki explored rank and loss in The Tale of Genji and kept a diary of court life.', '紫式部在《源氏物语》中写身份与离别，也用日记记录宫廷生活。')),
      side('person-ibn-sina', b('Ibn Sina', '伊本·西那'),
        b('Court service took Ibn Sina through several cities as he wrote about medicine and philosophy.', '伊本·西那辗转多座城市，在宫廷任职期间撰写医学和哲学著作。'))
    ],
    insight: b('Court life gave Murasaki a subject and offered Ibn Sina patrons. Read her diary beside her fiction and ask what she observed and what she imagined. Then follow his changing circumstances from city to city.',
      '宫廷生活为紫式部提供了写作素材，也让伊本·西那得到资助。对读紫式部的日记和小说，想想哪些出自观察，哪些出自想象。再看看伊本·西那每到一座新城市，写作条件怎样变化。')
  },
  {
    year: 1150,
    question: b('How far did a city reach?', '一座城市的影响能延伸多远？'),
    sides: [
      side('great-zimbabwe', b('Great Zimbabwe', '大津巴布韦'),
        b('Beads and imported ceramics link a city of stone enclosures to long-distance trade.', '珠饰和外来的陶瓷把这座石筑城市与远方的贸易网络联系起来。')),
      side('angkor', b('Angkor', '吴哥'),
        b('Temples spread across the sites of several Khmer capitals.', '散布各处的寺庙勾勒出多座高棉都城的遗址。'))
    ],
    insight: b('At Great Zimbabwe, a small object can reveal a long trade connection. At Angkor, the spacing of temples marks the spread of successive capitals. Trade and settlement leave different traces, and neither draws a precise political boundary.',
      '在大津巴布韦，一件小小的出土物就能见证远距离贸易。在吴哥，寺庙之间的距离让我们看到历代都城的分布范围。贸易和聚落各自留下了痕迹，却都画不出精确的政治疆界。')
  },
  {
    year: 1200,
    question: b('Who fed the city?', '谁养活了城里人？'),
    sides: [
      side('china-song-urban-markets', b('Song markets', '宋代街市'),
        b('Farmers, boat crews and food sellers brought the harvest to city streets.', '农人、船工和食贩接力，把乡间的收成送进街市。'),
        b('The scroll shows earlier Kaifeng. The pin marks Hangzhou.', '画卷描绘北宋开封，图钉标出杭州。')),
      side('cahokia', b('Cahokia', '卡霍基亚'),
        b('Beyond the great earthen mounds lay villages and farming communities in the Mississippi valley.', '高大的土丘之外，密西西比河谷里分布着村落和农耕聚落。'))
    ],
    insight: b('Both centres relied on surrounding farms. Song writers describe people selling food. Near Cahokia, villages around the mounds show where farming families lived. The map marks Hangzhou, the Southern Song capital. The Palace Museum identifies the earlier scroll’s setting as Kaifeng.',
      '两地都依靠周边的农田。宋人写下了街头食贩的活动，卡霍基亚土丘周围的村落则让我们看到农户住在哪里。地图标出的是南宋都城杭州，而故宫博物院将《清明上河图》的场景定在北宋都城开封。')
  },
  {
    year: 1300,
    question: b('How do you build a city on water?', '怎样在水上建城？'),
    sides: [
      side('nan-madol', b('Nan Madol', '南马都尔'),
        b('Builders edged artificial islets with basalt and coral stone to create a ceremonial centre.', '建造者用玄武岩和珊瑚石围砌人工小岛，建起礼仪中心。')),
      side('venice-maritime', b('Venice', '威尼斯'),
        b('Merchants moved goods among lagoon islands and out into the Mediterranean.', '商人穿行于泻湖的岛屿之间，把货物运往地中海各地。'))
    ],
    insight: b('At Nan Madol, trace the edges of the islets that held temples and tombs. At Venice, trace the water between the islands. One view shows how people created building space, the other how they moved through it.',
      '在南马都尔，沿着小岛边缘看神庙和墓葬立在哪里。在威尼斯，沿着岛屿之间的水道看船只怎样通行。一处让人看到如何造出建筑用地，另一处让人看到如何往来其间。')
  },
  {
    year: 1450,
    question: b('What travelled along trade routes?', '商路上流动着什么？'),
    sides: [
      side('kilwa', b('Kilwa', '基尔瓦'),
        b('East African merchants traded gold as well as ceramics from Persia and China.', '东非海岸的商人交易黄金，也买卖从波斯和中国运来的陶瓷。')),
      side('timbuktu', b('Timbuktu', '廷巴克图'),
        b('Mosques and schools drew scholars to a meeting point of Saharan and river routes.', '在撒哈拉商路与河运交会的地方，清真寺和学校吸引了学者。'))
    ],
    insight: b('Kilwa’s ceramics help us follow the movement of goods. Timbuktu’s schools give us a reason to ask why people travelled to study. These are two different African networks. The evidence here does not trace a direct journey between them.',
      '基尔瓦的陶瓷让我们追踪货物的流动。廷巴克图的学校则让我们追问，人们为何远行求学。两地分属非洲不同的交流网络，这些证据还无法勾勒出两城之间的直接行程。')
  },
  {
    year: 1600,
    question: b('Who chose the patterns on everyday goods?', '日用品上的花纹由谁决定？'),
    sides: [
      side('coromandel-textile-work', b('Coromandel', '科罗曼德尔'),
        b('Textile makers printed and painted cotton for buyers across the ocean.', '织物工匠在棉布上印花、绘画，供远洋彼岸的顾客选购。')),
      side('china-ming-porcelain-workshops', b('Jingdezhen', '景德镇'),
        b('Porcelain painters put cobalt designs beneath a transparent glaze.', '瓷工用钴料绘出纹样，再覆上一层透明釉。'))
    ],
    insight: b('Buyers could shape demand, but a design also depended on the hands that made it. Cloth involved weavers, dyers and painters. On porcelain, pigment and heat determined how the blue emerged from the kiln.',
      '买家的偏好会影响需求，图案能否成形还要看工匠的手艺。织布、染色、绘画各有分工。青花瓷出窑时的蓝色，则取决于颜料和火候。')
  },
  {
    year: 1792,
    question: b('Who had a say in education and work?', '谁有权决定怎样受教育、怎样劳动？'),
    sides: [
      side('person-mary-wollstonecraft', b('Wollstonecraft', '沃斯通克拉夫特'),
        b('Wollstonecraft questioned an education that taught women to depend on others.', '沃斯通克拉夫特质疑那种教女性依附他人的教育。')),
      side('person-toussaint', b('Louverture', '卢维杜尔'),
        b('In revolutionary Saint-Domingue, Louverture defended emancipation yet imposed strict controls on farm labour.', '在革命中的圣多明各，卢维杜尔维护废奴成果，却严格管制农业劳动。'))
    ],
    insight: b('Wollstonecraft’s 1792 book asked how girls learned dependence. In Saint-Domingue, a later test of freedom came in the fields. Under Louverture, formerly enslaved people still faced restrictions on their work.',
      '沃斯通克拉夫特在1792年的著作中追问女孩怎样学会依附他人。在圣多明各，农田里的自由经受了另一场考验。在卢维杜尔统治下，曾遭奴役的人获得了自由，劳动却仍受管制。')
  },
  {
    year: 1854,
    question: b('When did freedom depend on secrecy?', '何时需要保密，何时需要发声？'),
    sides: [
      side('person-harriet-tubman', b('Harriet Tubman', '哈丽雅特·塔布曼'),
        b('Tubman returned to Maryland again and again to help others reach freedom.', '塔布曼一次次返回马里兰，帮助更多人逃离奴役。')),
      side('person-mary-ann-shadd', b('Mary Ann Shadd', '玛丽·安·沙德'),
        b('In Canada, Shadd taught children and founded the abolitionist newspaper Provincial Freeman.', '沙德在加拿大教孩子们读书，还创办了主张废奴的《省自由人报》。'))
    ],
    insight: b('Tubman needed people she could trust with a journey kept secret. Shadd used a public newspaper to argue for the rights of people building new lives. Consider when sharing information could put a person in danger and when it could help.',
      '塔布曼要把秘密行程托付给可信的人。沙德通过公开发行的报纸，为重新安家的人争取权利。想一想，消息在什么时候会让人陷入危险，又在什么时候能帮到人？')
  },
  {
    year: 1963,
    question: b('What gave a public voice its reach?', '什么让一个人的声音传向远方？'),
    sides: [
      side('person-martin-luther-king-jr', b('M. L. King Jr.', '小马丁·路德·金'),
        b('In Montgomery, King spoke for a bus boycott sustained by organisers, churches and families.', '金为蒙哥马利公交抵制运动发声，组织者、教会和家庭共同支撑着这场运动。')),
      side('person-miriam-makeba', b('Miriam Makeba', '米丽娅姆·马凯巴'),
        b('In exile, the South African singer spoke at the United Nations about apartheid.', '流亡期间，这位南非歌手在联合国控诉种族隔离制度。'))
    ],
    insight: b('King’s role grew from collective action in Montgomery beginning in 1955. International performances brought Makeba audiences far from home, and in 1963 she addressed the UN. Who made it possible for each speaker to be heard?',
      '金的影响力源于1955年开始的蒙哥马利集体行动。国际演出让马凯巴拥有了远方的听众，1963年她又在联合国发言。两人发声的背后，分别有哪些人创造了条件？')
  },
  {
    year: 1990,
    question: b('When does a political change take effect?', '政治变革究竟在哪一天生效？'),
    sides: [
      side('german-reunification', b('Germany', '德国'),
        b('Germany reunified on 3 October 1990, months after the Berlin Wall opened.', '柏林墙开放数月后，德国于1990年10月3日实现统一。')),
      side('person-nelson-mandela', b('Nelson Mandela', '纳尔逊·曼德拉'),
        b('Mandela left prison in 1990, four years before South Africans of all races could vote together.', '曼德拉于1990年出狱，四年后南非才举行各族群都能参加的全国大选。'))
    ],
    insight: b('A treaty set the date of German reunification. In South Africa, negotiations continued after Mandela’s release. If we mark only 1990 on a timeline, we miss the opening of the Berlin Wall in 1989 and the South African election in 1994.',
      '条约规定了德国统一的生效日期。曼德拉出狱后，南非的谈判仍在继续。如果时间线上只标出1990年，就会漏掉1989年柏林墙的开放和1994年南非的大选。')
  }
];
