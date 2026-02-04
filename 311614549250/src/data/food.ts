// 小吃数据模型
export interface Food {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  origin: string;
  features: string;
}

// 为每个城市生成6个特色小吃数据
export const foodData: Record<number, Food[]> = {
  1: [ // 北京
    {
      id: 1001,
      name: "北京烤鸭",
      description: "北京最著名的特色美食，皮脆肉嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Beijing%20Roast%20Duck%2C%20Chinese%20food&sign=33c5e8aeaa1b57230f8a2867130b00af",
      origin: "北京",
      features: "用果木炭火烤制，鸭皮酥脆，肉质鲜嫩，配以薄饼、葱丝、黄瓜条和甜面酱食用。"
    },
    {
      id: 1002,
      name: "炸酱面",
      description: "北京传统面食，酱香浓郁",imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Zhajiangmian%2C%20Beijing%20noodles%2C%20Chinese%20food&sign=451782b9916cd3b2467b0c39ad14cb56",
      origin: "北京",
      features: "以黄豆酱炒肉丁做卤，配以手擀面，口感丰富，酱香浓郁。"
    },
    {
      id: 1003,
      name: "卤煮火烧",
      description: "北京传统小吃，风味独特",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Luzhu%20Huoshao%2C%20Beijing%20street%20food&sign=4f5576f90936f2b1edc151b162ef2930",
      origin: "北京",
      features: "以猪肠、肺头、火烧为主料，配以卤汤，味道浓郁，是老北京的地道美食。"
    },
    {
      id: 1004,
      name: "豆汁儿焦圈",
      description: "北京传统小吃，老北京的味道",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Douzhi%20Jiaoquan%2C%20Beijing%20traditional%20snack&sign=781d8206050be4ff4f078671d907049b",
      origin: "北京",
      features: "豆汁儿是绿豆发酵制成的饮品，焦圈是油炸面制品，两者搭配食用，是老北京的特色早餐。"
    },
    {
      id: 1005,
      name: "艾窝窝",
      description: "北京传统甜点，软糯香甜",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Aiwowo%2C%20Beijing%20traditional%20dessert&sign=6202aa5257cf4e028083bf520ba07404",
      origin: "北京",
      features: "以糯米粉制成外皮，包入芝麻、核桃仁、山楂等馅料，口感软糯，味道香甜。"
    },
    {
      id: 1006,
      name: "炒肝",
      description: "北京传统小吃，汤汁浓稠",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chaogan%2C%20Beijing%20traditional%20snack&sign=b091d41623ad800ef0c97c6da2b4cb9f",
      origin: "北京",
      features: "以猪肝、大肠为主料，配以淀粉勾芡，汤汁浓稠，味道醇厚。"
    }
  ],
  2: [ // 上海
    {
      id: 2001,
      name: "生煎包",
      description: "上海传统小吃，皮酥汁多",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Shengjianbao%2C%20Shanghai%20pan-fried%20buns&sign=6a22b2e8d26e244e5391e1eb15ea8364",
      origin: "上海",
      features: "底部煎至金黄酥脆，包子皮松软，肉馅鲜嫩多汁，是上海最受欢迎的小吃之一。"
    },
    {
      id: 2002,
      name: "小笼包",
      description: "上海特色点心，皮薄馅多",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Xiaolongbao%2C%20Shanghai%20soup%20dumplings&sign=42f7c176e390712c8b83e8f5e5dd8dce",
      origin: "上海",
      features: "皮薄如纸，汤汁丰富，肉馅鲜嫩，食用时需先吸汤汁，再吃包子。"
    },
    {
      id: 2003,
      name: "蟹粉豆腐",
      description: "上海传统名菜，鲜香味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Crab%20Roe%20Tofu%2C%20Shanghai%20cuisine&sign=059d8eac0d045d8835cd37a42854729d",
      origin: "上海",
      features: "以蟹黄、蟹肉和嫩豆腐为主料，味道鲜美，口感滑嫩。"
    },
    {
      id: 2004,
      name: "糖醋排骨",
      description: "上海传统名菜，酸甜可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Sweet%20and%20Sour%20Ribs%2C%20Shanghai%20cuisine&sign=f1eb399851286f0f3b0540626755a585",
      origin: "上海",
      features: "排骨经过油炸后，加入糖、醋等调味料烹制而成，酸甜可口，色泽红亮。"
    },
    {
      id: 2005,
      name: "油爆虾",
      description: "上海传统名菜，外酥里嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Youbao%20Xia%2C%20Shanghai%20fried%20shrimp&sign=f9f390f3ae74ccd0247091464f5aed93",
      origin: "上海",
      features: "新鲜的河虾经过高温油炸后，加入调味料翻炒而成，外壳酥脆，虾肉鲜嫩。"
    },
    {
      id: 2006,
      name: "糟熘鱼片",
      description: "上海传统名菜，酒香浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Zao%20Liu%20Yu%20Pian%2C%20Shanghai%20cuisine&sign=afb556ab061945108522ebb7bdb55298",
      origin: "上海",
      features: "以新鲜的鱼肉为主料，配以香糟酒烹制而成，鱼肉鲜嫩，酒香浓郁。"
    }
  ],
  3: [ // 广州
    {
      id: 3001,
      name: "广式早茶",
      description: "广州特色饮食文化，品种丰富",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cantonese%20Morning%20Tea%2C%20dim%20sum&sign=5c2a70c986cadb2bfc18f948458cafec",
      origin: "广州",
      features: "包括虾饺、烧卖、叉烧包、凤爪等多种点心，是广州人日常生活的重要组成部分。"
    },
    {
      id: 3002,
      name: "白切鸡",
      description: "广州传统名菜，皮爽肉滑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=White%20Cut%20Chicken%2C%20Cantonese%20cuisine&sign=b82a8210d637153bf0e42e63f6beceb6",
      origin: "广州",
      features: "以新鲜的鸡肉为主料，用开水浸熟，保持鸡肉的原汁原味，配以姜葱酱食用。"
    },
    {
      id: 3003,
      name: "烧腊",
      description: "广州特色美食，种类多样",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cantonese%20Roast%20Meat%2C%20barbecued%20pork&sign=bb7bcf8662c60300c981ff5b24b096c1",
      origin: "广州",
      features: "包括烧鹅、叉烧、烧肉等，皮脆肉嫩，香味浓郁，是广州人喜爱的美食。"
    },
    {
      id: 3004,
      name: "艇仔粥",
      description: "广州传统粥品，配料丰富",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Tingzai%20Porridge%2C%20Cantonese%20congee&sign=f14347fabf4c6af4a694e125caa302c9",
      origin: "广州",
      features: "以鱼片、猪皮、花生、油条等为配料，熬制而成的粥品，味道鲜美，营养丰富。"
    },
    {
      id: 3005,
      name: "云吞面",
      description: "广州特色面食，汤鲜味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Wonton%20Noodles%2C%20Cantonese%20cuisine&sign=d30d66c2d9ed15e035094e8abfffed0c",
      origin: "广州",
      features: "以鲜虾云吞和竹升面为主料，配以大地鱼和猪骨熬制的汤底，味道鲜美。"
    },
    {
      id: 3006,
      name: "双皮奶",
      description: "广州传统甜点，嫩滑可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Double%20Skin%20Milk%2C%20Cantonese%20dessert&sign=6bf598ac160682c0f0aba46e9d4cca7f",
      origin: "广州",
      features: "以新鲜牛奶为主料，经过两次蒸煮而成，表面形成两层奶皮，口感嫩滑，味道香甜。"
    }
  ],
  4: [ // 深圳
    {
      id: 4001,
      name: "公明烧鹅",
      description: "深圳传统名菜，皮脆肉嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Gongming%20Roast%20Goose%2C%20Shenzhen%20food&sign=c6217f3515a4cdffeecc698a63ddabe9",
      origin: "深圳",
      features: "公明烧鹅是深圳传统名菜，选用本地散养的黑鬃鹅，用荔枝木烤制，皮脆肉嫩，香味浓郁。"
    },
    {
      id: 4002,
      name: "南澳海胆",
      description: "深圳特色海鲜，味道鲜美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Nanao%20Sea%20Urchin%2C%20Shenzhen%20seafood&sign=8ff60da792014bfdbb712bce7993a7ab",
      origin: "深圳",
      features: "南澳海胆是深圳特色海鲜，产自大鹏新区南澳海域，味道鲜美，营养丰富，是深圳的名贵食材。"
    },
    {
      id: 4003,
      name: "西乡基围虾",
      description: "深圳特色海鲜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Xixiang%20Shrimp%2C%20Shenzhen%20seafood&sign=9b28770ef04eac870d81be67675a0af9",
      origin: "深圳",
      features: "西乡基围虾是深圳特色海鲜，产自宝安区西乡街道，肉质鲜嫩，味道甜美，是深圳的著名特产。"
    },
    {
      id: 4004,
      name: "福永乌头鱼",
      description: "深圳特色淡水鱼，肉质细腻",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Fuyong%20Mullet%2C%20Shenzhen%20food&sign=4662a4e1802fc66a651e2c74c44f4d06",
      origin: "深圳",
      features: "福永乌头鱼是深圳特色淡水鱼，产自宝安区福永街道，肉质细腻，味道鲜美，是深圳的著名特产。"
    },
    {
      id: 4005,
      name: "龙岗三黄鸡",
      description: "深圳传统名菜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Longgang%20Three%20Yellow%20Chicken%2C%20Shenzhen%20food&sign=4ca6e5dc9ea81377a47916ba7d511ed1",
      origin: "深圳",
      features: "龙岗三黄鸡是深圳传统名菜，选用本地散养的三黄鸡，皮黄肉嫩，味道鲜美，是深圳的著名特产。"
    },
    {
      id: 4006,
      name: "松岗腊鸭",
      description: "深圳传统腊味，风味独特",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Songgang%20Preserved%20Duck%2C%20Shenzhen%20food&sign=f5296ed632f323a0d4d0b600285ac41a",
      origin: "深圳",
      features: "松岗腊鸭是深圳传统腊味，选用本地散养的麻鸭，经过腌制、晾晒等工序制成，风味独特，是深圳的著名特产。"
    }
  ],
  5: [ // 成都
    {
      id: 5001,
      name: "麻婆豆腐",
      description: "四川传统名菜，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Mapo%20Tofu%2C%20Sichuan%20cuisine&sign=427a80fdabf8ebd42e1f45835fba2d31",
      origin: "成都",
      features: "麻婆豆腐是四川传统名菜，以嫩豆腐和肉末为主料，配以豆瓣酱、辣椒、花椒等调味料烹制而成，麻辣鲜香，豆腐嫩滑。"
    },
    {
      id: 5002,
      name: "夫妻肺片",
      description: "成都传统小吃，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Husband%20and%20Wife%20Lung%20Slices%2C%20Chengdu%20food&sign=1339b8287dc8956256796bdc70aa12d7",
      origin: "成都",
      features: "夫妻肺片是成都传统小吃，以牛头皮、牛心、牛舌、牛肚等为主料，配以麻辣调味料凉拌而成，麻辣鲜香，口感丰富。"
    },
    {
      id: 5003,
      name: "担担面",
      description: "成都传统面食，麻辣爽口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Dan%20Dan%20Noodles%2C%20Chengdu%20food&sign=ed821f83cab032b6f6297132d4178b06",
      origin: "成都",
      features: "担担面是成都传统面食，以手擀面为主料，配以肉末、芽菜、辣椒油等调味料，麻辣爽口，是成都著名的小吃。"
    },
    {
      id: 5004,
      name: "龙抄手",
      description: "成都传统小吃，皮薄馅嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Long%20Chao%20Shou%2C%20Chengdu%20food&sign=c65daad3fa18d5ea5d4346f3c40460f5",
      origin: "成都",
      features: "龙抄手是成都传统小吃，以皮薄馅嫩的抄手为主料，配以高汤，味道鲜美，是成都著名的小吃。"
    },
    {
      id: 5005,
      name: "钟水饺",
      description: "成都传统小吃，皮薄馅嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Zhong%20Dumplings%2C%20Chengdu%20food&sign=12df0d69eb48b5cbe82602e398376605",
      origin: "成都",
      features: "钟水饺是成都传统小吃，以皮薄馅嫩的水饺为主料，配以红油、酱油等调味料，味道麻辣鲜香，是成都著名的小吃。"
    },
    {
      id: 5006,
      name: "三大炮",
      description: "成都传统甜点，口感软糯",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Three%20Cannon%2C%20Chengdu%20dessert&sign=597fda272157ff65336abf17751f600f",
      origin: "成都",
      features: "三大炮是成都传统甜点，以糯米粉为主料，制成糯米团后，用力摔向铁盘中，发出三声巨响，然后裹上黄豆粉和红糖汁，口感软糯，香甜可口。"
    }
  ],
  6: [ // 杭州
    {
      id: 6001,
      name: "西湖醋鱼",
      description: "杭州传统名菜，酸甜可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=West%20Lake%20Fish%20in%20Vinegar%20Gravy%2C%20Hangzhou%20food&sign=fd87630077c6ad6343766bf7faaa6928",
      origin: "杭州",
      features: "西湖醋鱼是杭州传统名菜，以西湖草鱼为主料，配以醋、糖等调味料烹制而成，酸甜可口，鱼肉鲜嫩。"
    },
    {
      id: 6002,
      name: "龙井虾仁",
      description: "杭州传统名菜，清香鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Longjing%20Shrimp%2C%20Hangzhou%20food&sign=d176dc5ddf47fce7ccf37c973cdc82a8",
      origin: "杭州",
      features: "龙井虾仁是杭州传统名菜，以新鲜虾仁和西湖龙井茶叶为主料，烹饪时茶叶的清香渗入虾仁中，清香鲜嫩，是杭州的代表性菜品。"
    },
    {
      id: 6003,
      name: "叫化鸡",
      description: "杭州传统名菜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt&Beggar%27s%20Chicken%2C%20Hangzhou%20food&sign=d14bd5c5c9ca51394f986eccddf8200f",
      origin: "杭州",
      features: "叫化鸡是杭州传统名菜，以嫩鸡为主料，用荷叶、泥土包裹后烤制而成，肉质鲜嫩，香气扑鼻，是杭州的代表性菜品。"
    },
    {
      id: 6004,
      name: "宋嫂鱼羹",
      description: "杭州传统名菜，鲜美可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Song%20Sao%20Fish%20Soup%2C%20Hangzhou%20food&sign=7aaed6005917e3ac676c39d969f3add8",
      origin: "杭州",
      features: "宋嫂鱼羹是杭州传统名菜，以鳜鱼为主料，配以火腿、香菇、竹笋等食材熬制而成，鲜美可口，是杭州的代表性菜品。"
    },
    {
      id: 6005,
      name: "定胜糕",
      description: "杭州传统小吃，软糯香甜",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Ding%20Sheng%20Cake%2C%20Hangzhou%20snack&sign=c0e0ea6c5566196fd7aa8431725524bc",
      origin: "杭州",
      features: "定胜糕是杭州传统小吃，以糯米粉为主料，配以红豆沙等馅料蒸制而成，软糯香甜，是杭州的传统名点。"
    },
    {
      id: 6006,
      name: "葱包桧",
      description: "杭州传统小吃，香脆可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cong%20Bao%20Hui%2C%20Hangzhou%20snack&sign=88d3ee0a43b2b5d54f4a21d5b1a5caba",
      origin: "杭州",
      features: "葱包桧是杭州传统小吃，以油条和春饼为主料，配以葱、甜面酱等调味料煎制而成，香脆可口，是杭州的传统小吃。"
    }
  ],
  7: [ // 西安
    {
      id: 7001,
      name: "肉夹馍",
      description: "西安传统小吃，肉香饼脆",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Rougamo%2C%20Xi%27an%20food&sign=f26d6e79aec422facdc5a28c192a1a4a",
      origin: "西安",
      features: "肉夹馍是西安传统小吃，以白吉馍和腊汁肉为主料，将腊汁肉夹入白吉馍中食用，肉香饼脆，是西安的代表性美食。"
    },
    {
      id: 7002,
      name: "羊肉泡馍",
      description: "西安传统小吃，汤浓肉香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Lamb%20Soup%20with%20Pancakes%2C%20Xi%27an%20food&sign=07ca61116884d036e26778bd2d874aaa",
      origin: "西安",
      features: "羊肉泡馍是西安传统小吃，以羊肉汤和饦饦馍为主料，将饦饦馍掰成小块后放入羊肉汤中食用，汤浓肉香，是西安的代表性美食。"
    },
    {
      id: 7003,
      name: "凉皮",
      description: "西安传统小吃，清爽可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Liangpi%2C%20Xi%27an%20food&sign=79361d9501897e5e0285281fd8f7ff86",
      origin: "西安",
      features: "凉皮是西安传统小吃，以面粉制成的凉皮为主料，配以黄瓜丝、豆芽、辣椒油等调味料凉拌而成，清爽可口，是西安的代表性美食。"
    },
    {
      id: 7004,
      name: "油泼面",
      description: "西安传统面食，香辣可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Oil%20Splash%20Noodles%2C%20Xi%27an%20food&sign=861f5a07e5dead8e3b75e27afd047d8a",
      origin: "西安",
      features: "油泼面是西安传统面食，以手擀面为主料，配以辣椒面、花椒粉等调味料，用热油泼制而成，香辣可口，是西安的代表性美食。"
    },
    {
      id: 7005,
      name: "葫芦头泡馍",
      description: "西安传统小吃，汤浓味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Hulu%20Tou%20Paomo%2C%20Xi%27an%20food&sign=e30841220820e258ef26ec696ac11f85",
      origin: "西安",
      features: "葫芦头泡馍是西安传统小吃，以猪大肠和饦饦馍为主料，配以猪骨汤熬制而成，汤浓味美，是西安的代表性美食。"
    },
    {
      id: 7006,
      name: "柿子糊塌",
      description: "西安传统小吃，香甜可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Persimmon%20Pancake%2C%20Xi%27an%20snack&sign=3bb37d948754e20c6b3087822c3e0403",
      origin: "西安",
      features: "柿子糊塌是西安传统小吃，以柿子和面粉为主料，炸制而成，香甜可口，是西安的传统名点。"
    }
  ],
  8: [ // 南京
    {
      id: 8001,
      name: "盐水鸭",
      description: "南京传统名菜，皮白肉嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Salted%20Duck%2C%20Nanjing%20food&sign=20028ee1b1bbc0ca7caa8a5081c2f6da",
      origin: "南京",
      features: "盐水鸭是南京传统名菜，以南京本地的麻鸭为主料，用盐水腌制而成，皮白肉嫩，鲜香可口，是南京的代表性美食。"
    },
    {
      id: 8002,
      name: "鸭血粉丝汤",
      description: "南京传统小吃，汤鲜味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Duck%20Blood%20and%20Vermicelli%20Soup%2C%20Nanjing%20food&sign=ecc8cd98cc97211aa8ee59bc531d399a",
      origin: "南京",
      features: "鸭血粉丝汤是南京传统小吃，以鸭血、鸭肠、鸭肝和粉丝为主料，配以鸭骨汤熬制而成，汤鲜味美，是南京的代表性美食。"
    },
    {
      id: 8003,
      name: "狮子头",
      description: "南京传统名菜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Lion%20Head%20Meatball%2C%20Nanjing%20food&sign=8123c36826a59b3c99e2c8b1c49b9146",
      origin: "南京",
      features: "狮子头是南京传统名菜，以猪肉为主料，制成大肉丸子后炖煮而成，肉质鲜嫩，汤汁醇厚，是南京的代表性美食。"
    },
    {
      id: 8004,
      name: "南京板鸭",
      description: "南京传统名菜，肉质紧实",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Nanjing%20Pressed%20Duck%2C%20Nanjing%20food&sign=f25a18870ceef1058ed7974e8e321127",
      origin: "南京",
      features: "南京板鸭是南京传统名菜，以南京本地的麻鸭为主料，经过腌制、晾晒等工序制成，肉质紧实，风味独特，是南京的代表性美食。"
    },
    {
      id: 8005,
      name: "桂花鸭",
      description: "南京传统名菜，香气浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Osmanthus%20Duck%2C%20Nanjing%20food&sign=039831d04103f1c06cb64959dae07c4e",
      origin: "南京",
      features: "桂花鸭是南京传统名菜，以南京本地的麻鸭为主料，配以桂花腌制而成，香气浓郁，肉质鲜嫩，是南京的代表性美食。"
    },
    {
      id: 8006,
      name: "赤豆元宵",
      description: "南京传统甜点，香甜软糯",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Red%20Bean%20Dumpling%2C%20Nanjing%20dessert&sign=c532b0b4168d515d0a2a42fa398638ac",
      origin: "南京",
      features: "赤豆元宵是南京传统甜点，以赤豆和元宵为主料，煮制而成，香甜软糯，是南京的传统名点。"
    }
  ],
  9: [ // 武汉
    {
      id: 9001,
      name: "热干面",
      description: "武汉传统小吃，酱香浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Hot%20Dry%20Noodles%2C%20Wuhan%20food&sign=37f5241eae1d08d9855f8dbcea0317da",
      origin: "武汉",
      features: "热干面是武汉传统小吃，以碱水面为主料，配以芝麻酱、香油、葱花等调味料，酱香浓郁，口感独特，是武汉的代表性美食。"
    },
    {
      id: 9002,
      name: "鸭脖",
      description: "武汉特色小吃，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Duck%20Neck%2C%20Wuhan%20food&sign=c8bbaa19e5484c2183c658c39657cc6c",
      origin: "武汉",
      features: "鸭脖是武汉特色小吃，以鸭脖子为主料，配以辣椒、花椒等调味料卤制而成，麻辣鲜香，是武汉的代表性美食。"
    },
    {
      id: 9003,
      name: "武昌鱼",
      description: "武汉传统名菜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Wuchang%20Fish%2C%20Wuhan%20food&sign=780a56f4c420098ce3cab8792dda60fc",
      origin: "武汉",
      features: "武昌鱼是武汉传统名菜，以武汉特产的团头鲂为主料，清蒸而成，肉质鲜嫩，味道鲜美，是武汉的代表性美食。"
    },
    {
      id: 9004,
      name: "豆皮",
      description: "武汉传统小吃，外酥内嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Doupi%2C%20Wuhan%20food&sign=4c91dc88c1108f7b0ebe5bf36369d118",
      origin: "武汉",
      features: "豆皮是武汉传统小吃，以绿豆皮和糯米为主料，配以鸡蛋、肉丁、香菇等食材煎制而成，外酥内嫩，是武汉的代表性美食。"
    },
    {
      id: 9005,
      name: "面窝",
      description: "武汉传统小吃，外酥内软",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Mianwo%2C%20Wuhan%20food&sign=67332ed30a944db9afdfff9a9642d577",
      origin: "武汉",
      features: "面窝是武汉传统小吃，以米粉和黄豆为主料，炸制而成，外酥内软，是武汉的传统早点。"
    },
    {
      id: 9006,
      name: "糊汤粉",
      description: "武汉传统小吃，汤浓味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Paste%20Soup%20Noodles%2C%20Wuhan%20food&sign=a94ee0c6520360cdd703e8e60855df6f",
      origin: "武汉",
      features: "糊汤粉是武汉传统小吃，以米粉和鱼汤为主料，煮制而成，汤浓味美，是武汉的传统早点。"
    }
  ],
  10: [ // 重庆
    {
      id: 10001,
      name: "重庆火锅",
      description: "重庆传统名菜，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chongqing%20Hot%20Pot%2C%20Chinese%20cuisine&sign=311dc4441f6e8c74d6685c90f8f824b5",
      origin: "重庆",
      features: "重庆火锅是重庆传统名菜，以牛油、辣椒、花椒等为锅底，配以各种食材涮煮而成，麻辣鲜香，是重庆的代表性美食。"
    },
    {
      id: 10002,
      name: "小面",
      description: "重庆传统面食，麻辣爽口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chongqing%20Noodles%2C%20Chongqing%20food&sign=fd5e3805b7a12c1d6ace56d23988048c",
      origin: "重庆",
      features: "小面是重庆传统面食，以细面为主料，配以辣椒、花椒、酱油等调味料，麻辣爽口，是重庆的代表性美食。"
    },
    {
      id: 10003,
      name: "酸辣粉",
      description: "重庆传统小吃，酸辣可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Sour%20and%20Spicy%20Noodles%2C%20Chongqing%20food&sign=e56ea08216408d2513fdc8c983279bdf",
      origin: "重庆",
      features: "酸辣粉是重庆传统小吃，以红薯粉为主料，配以辣椒、醋、花生等调味料，酸辣可口，是重庆的代表性美食。"
    },
    {
      id: 10004,
      name: "毛血旺",
      description: "重庆传统名菜，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Maoxuewang%2C%20Chongqing%20food&sign=6cceffa4e3817248f1a39cc3c714e8a1",
      origin: "重庆",
      features: "毛血旺是重庆传统名菜，以鸭血、毛肚、午餐肉等为主料，配以辣椒、花椒等调味料煮制而成，麻辣鲜香，是重庆的代表性美食。"
    },
    {
      id: 10005,
      name: "烤鱼",
      description: "重庆特色美食，外酥里嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Grilled%20Fish%2C%20Chongqing%20food&sign=92837895e8ee9f4d3ae54c650d46a2c6",
      origin: "重庆",
      features: "烤鱼是重庆特色美食，以活鱼为主料，先烤后煮，配以各种调味料和蔬菜，外酥里嫩，是重庆的代表性美食。"
    },
    {
      id: 10006,
      name: "磁器口陈麻花",
      description: "重庆传统小吃，酥脆可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Ci%20Qikou%20Hemp%20Flower%2C%20Chongqing%20snack&sign=f2b13a14010833de26072d3adfd36b04",
      origin: "重庆",
      features: "磁器口陈麻花是重庆传统小吃，以面粉、芝麻、白糖等为主料，炸制而成，酥脆可口，是重庆的传统名点。"
    }
  ],
  11: [ // 青岛
    {
      id: 11001,
      name: "青岛啤酒",
      description: "青岛特产，醇厚清爽",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Tsingtao%20Beer%2C%20Qingdao%20%E7%89%B9%E4%BA%A7&sign=8a5968171d4b12454e10492e480c769b",
      origin: "青岛",
      features: "青岛啤酒是青岛特产，以优质大麦、啤酒花和崂山矿泉水为原料酿造而成，醇厚清爽，是中国最著名的啤酒品牌之一。"
    },
    {
      id: 11002,
      name: "海鲜",
      description: "青岛特色美食，新鲜美味",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Seafood%2C%20Qingdao%20food&sign=366df88c874b2f5768ec3fc3a7f6896c",
      origin: "青岛",
      features: "青岛海鲜是青岛特色美食，得益于青岛优越的地理位置，这里的海鲜新鲜美味，种类丰富，是青岛的代表性美食。"
    },
    {
      id: 11003,
      name: "鲅鱼饺子",
      description: "青岛传统小吃，鲜美可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Spanish%20Mackerel%20Dumplings%2C%20Qingdao%20food&sign=cf36e7b03e2006b2c48bbfb8d3af054c",
      origin: "青岛",
      features: "鲅鱼饺子是青岛传统小吃，以鲅鱼肉和猪肉为主料，制成饺子，鲜美可口，是青岛的代表性美食。"
    },
    {
      id: 11004,
      name: "流亭猪蹄",
      description: "青岛传统名菜，肥而不腻",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Liuting%20Pork%20Feet%2C%20Qingdao%20food&sign=9be88695ed96b03269886758bea757f5",
      origin: "青岛",
      features: "流亭猪蹄是青岛传统名菜，以猪蹄为主料，经过特殊工艺卤制而成，肥而不腻，是青岛的代表性美食。"
    },
    {
      id: 11005,
      name: "崂山菇炖鸡",
      description: "青岛传统名菜，汤鲜味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Laoshan%20Mushroom%20Chicken%2C%20Qingdao%20food&sign=277b1390d5d3bef03158c9488ac90a8a",
      origin: "青岛",
      features: "崂山菇炖鸡是青岛传统名菜，以崂山特产的菇类和本地散养的土鸡为主料，炖煮而成，汤鲜味美，是青岛的代表性美食。"
    },
    {
      id: 11006,
      name: "青岛锅贴",
      description: "青岛传统小吃，外酥里嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Qingdao%20Guotie%2C%20Qingdao%20food&sign=f161dac223ae2fba34b9ec71c34c4c6d",
      origin: "青岛",
      features: "青岛锅贴是青岛传统小吃，以猪肉、白菜等为主料，制成饺子后煎制而成，外酥里嫩，是青岛的传统名点。"
    }
  ],
  12: [ // 厦门
    {
      id: 12001,
      name: "沙茶面",
      description: "厦门传统小吃，风味独特",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Satay%20Noodles%2C%20Xiamen%20food&sign=138c897bf58f098204cf22521516fd43",
      origin: "厦门",
      features: "沙茶面是厦门传统小吃，以碱水面为主料，配以沙茶酱、花生酱等调味料和各种食材，风味独特，是厦门的代表性美食。"
    },
    {
      id: 12002,
      name: "海蛎煎",
      description: "厦门传统小吃，外酥里嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Oyster%20Omelette%2C%20Xiamen%20food&sign=e7dbfe2ed0149ed4d6359e62bf2cc3b2",
      origin: "厦门",
      features: "海蛎煎是厦门传统小吃，以新鲜海蛎、鸡蛋、地瓜粉为主料，煎制而成，外酥里嫩，是厦门的代表性美食。"
    },
    {
      id: 12003,
      name: "土窑鸡",
      description: "厦门特色美食，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Clay%20Oven%20Chicken%2C%20Xiamen%20food&sign=dcc0b2df42ca72d551f6966f87831506",
      origin: "厦门",
      features: "土窑鸡是厦门特色美食，以整鸡为主料，用锡纸包裹后放入土窑中烤制而成，肉质鲜嫩，香气扑鼻，是厦门的代表性美食。"
    },
    {
      id: 12004,
      name: "面线糊",
      description: "厦门传统小吃，汤浓味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Thread%20Noodle%20Soup%2C%20Xiamen%20food&sign=d249e685c0adb00ee63409c52ba9436e",
      origin: "厦门",
      features: "面线糊是厦门传统小吃，以细面线为主料，配以猪骨汤熬制而成，可以根据个人口味添加各种配料，汤浓味美，是厦门的传统早点。"
    },
    {
      id: 12005,
      name: "虾面",
      description: "厦门传统小吃，汤鲜面Q",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Shrimp%20Noodles%2C%20Xiamen%20food&sign=43056e1550e8d1180fe9fce986936195",
      origin: "厦门",
      features: "虾面是厦门传统小吃，以碱水面为主料，配以鲜虾熬制的汤底，汤鲜面Q，是厦门的代表性美食。"
    },
    {
      id: 12006,
      name: "花生汤",
      description: "厦门传统甜点，香甜浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Peanut%20Soup%2C%20Xiamen%20dessert&sign=54b812fe4d5d72021416d9c66affc79a",
      origin: "厦门",
      features: "花生汤是厦门传统甜点，以花生为主料，熬制而成，香甜浓郁，是厦门的传统名点。"
    }
  ],
  13: [ // 苏州
    {
      id: 13001,
      name: "松鼠桂鱼",
      description: "苏州传统名菜，外酥里嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Squirrel%20Shaped%20Mandarin%20Fish%2C%20Suzhou%20food&sign=c275701828c52b2fb63a010f854f1b1c",
      origin: "苏州",
      features: "松鼠桂鱼是苏州传统名菜，以桂鱼为主料，经剞花、油炸后，浇上糖醋卤汁而成，外酥里嫩，酸甜可口，是苏州的代表性美食。"
    },
    {
      id: 13002,
      name: "苏州小笼包",
      description: "苏州传统小吃，皮薄馅多",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Suzhou%20Xiaolongbao%2C%20Suzhou%20food&sign=217ff7c204b8d3c0a9b2213dcef3f1b1",
      origin: "苏州",
      features: "苏州小笼包是苏州传统小吃，以皮薄馅多、汤汁丰富著称，是苏州的代表性美食。"
    },
    {
      id: 13003,
      name: "碧螺春茶",
      description: "苏州特产，清香醇厚",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Biluochun%20Tea%2C%20Suzhou%20%E7%89%B9%E4%BA%A7&sign=d4275f6c316202c214ffdb1b995ee3fa",
      origin: "苏州",
      features: "碧螺春茶是苏州特产，产自苏州太湖洞庭山，以其清香醇厚的口感和翠绿的色泽闻名于世，是中国十大名茶之一。"
    },
    {
      id: 13004,
      name: "苏州糕团",
      description: "苏州传统小吃，软糯香甜",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Suzhou%20Rice%20Cake%2C%20Suzhou%20food&sign=cf4e763767c975d15e38e18a39767a03",
      origin: "苏州",
      features: "苏州糕团是苏州传统小吃，以糯米粉为主料，配以各种馅料蒸制而成，软糯香甜，是苏州的传统名点。"
    },
    {
      id: 13005,
      name: "酱汁肉",
      description: "苏州传统名菜，肥而不腻",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Sauce%20Braised%20Pork%2C%20Suzhou%20food&sign=a1675d807f27843fa45c6dc1f12ec9f9",
      origin: "苏州",
      features: "酱汁肉是苏州传统名菜，以五花肉为主料，用红曲米、酱油等调味料卤制而成，肥而不腻，是苏州的代表性美食。"
    },
    {
      id: 13006,
      name: "卤汁豆腐干",
      description: "苏州传统小吃，香气浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Marinated%20Dried%20Tofu%2C%20Suzhou%20food&sign=6410be70680f4a53b2f73443e5244ccf",
      origin: "苏州",
      features: "卤汁豆腐干是苏州传统小吃，以豆腐干为主料，用各种香料卤制而成，香气浓郁，是苏州的传统名点。"
    }
  ],
  14: [ // 长沙
    {
      id: 14001,
      name: "臭豆腐",
      description: "长沙传统小吃，闻起来臭吃起来香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Stinky%20Tofu%2C%20Changsha%20food&sign=4c12431406cb237d83e62ee899304373",
      origin: "长沙",
      features: "臭豆腐是长沙传统小吃，以豆腐为主料，经过发酵、油炸后，配以辣椒、香菜等调味料，闻起来臭吃起来香，是长沙的代表性美食。"
    },
    {
      id: 14002,
      name: "口味虾",
      description: "长沙特色美食，麻辣鲜香",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Spicy%20Crayfish%2C%20Changsha%20food&sign=8d3487f827f77750c5ca6cb3460b30c3",
      origin: "长沙",
      features: "口味虾是长沙特色美食，以小龙虾为主料，配以辣椒、花椒等调味料炒制而成，麻辣鲜香，是长沙的代表性美食。"
    },
    {
      id: 14003,
      name: "糖油粑粑",
      description: "长沙传统小吃，香甜软糯",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Tangyou%20Baba%2C%20Changsha%20food&sign=fc65710886c8b0ce764321ec3443075d",
      origin: "长沙",
      features: "糖油粑粑是长沙传统小吃，以糯米粉为主料，炸制后裹上糖浆，香甜软糯，是长沙的传统名点。"
    },
    {
      id: 14004,
      name: "剁椒鱼头",
      description: "长沙传统名菜，香辣可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Fish%20Head%20with%20Chopped%20Chili%2C%20Changsha%20food&sign=89cb94d94aa60de41b1ccd6fd877735c",
      origin: "长沙",
      features: "剁椒鱼头是长沙传统名菜，以鱼头为主料，配以剁椒蒸制而成，香辣可口，是长沙的代表性美食。"
    },
    {
      id: 14005,
      name: "德园包子",
      description: "长沙传统小吃，皮薄馅多",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=De%20Yuan%20Baozi%2C%20Changsha%20food&sign=04de3c98a472fd59ff680b7b7d232efd",
      origin: "长沙",
      features: "德园包子是长沙传统小吃，以皮薄馅多、味道鲜美著称，是长沙的传统名点。"
    },
    {
      id: 14006,
      name: "刮凉粉",
      description: "长沙传统小吃，清爽可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Scraped%20Liangfen%2C%20Changsha%20food&sign=df08f9727e289d43e809785399e94872",
      origin: "长沙",
      features: "刮凉粉是长沙传统小吃，以绿豆淀粉为主料，制成凉粉后刮成条状，配以辣椒、醋等调味料，清爽可口，是长沙的传统名点。"
    }
  ],
  15: [ // 三亚
    {
      id: 15001,
      name: "海鲜",
      description: "三亚特色美食，新鲜美味",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Sanya%20Seafood%2C%20Sanya%20food&sign=31100513787bf42e4520281f8ac63a91",
      origin: "三亚",
      features: "三亚海鲜是三亚特色美食，得益于三亚优越的地理位置，这里的海鲜新鲜美味，种类丰富，是三亚的代表性美食。"
    },
    {
      id: 15002,
      name: "文昌鸡",
      description: "海南传统名菜，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Wenchang%20Chicken%2C%20Hainan%20food&sign=4aceed32ab40820d7ba776ccaa7c12d8",
      origin: "三亚",
      features: "文昌鸡是海南传统名菜，以海南文昌市散养的土鸡为主料，白切而成，肉质鲜嫩，是海南的四大名菜之一。"
    },
    {
      id: 15003,
      name: "加积鸭",
      description: "海南传统名菜，肉质肥美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Jiaji%20Duck%2C%20Hainan%20food&sign=25e08e90e7b23b2bed1b1c742eb633ba",
      origin: "三亚",
      features: "加积鸭是海南传统名菜，以海南琼海市加积镇养殖的鸭子为主料，白切或炖煮而成，肉质肥美，是海南的四大名菜之一。"
    },
    {
      id: 15004,
      name: "和乐蟹",
      description: "海南传统名菜，膏满肉肥",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Hele%20Crab%2C%20Hainan%20food&sign=ede158432f0cc8067c2f4f7d821b75bb",
      origin: "三亚",
      features: "和乐蟹是海南传统名菜，以海南万宁市和乐镇出产的青蟹为主料，清蒸或炒制而成，膏满肉肥，是海南的四大名菜之一。"
    },
    {
      id: 15005,
      name: "东山羊",
      description: "海南传统名菜，肉质细腻",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Dongshan%20Goat%2C%20Hainan%20food&sign=b9bc66d2c1b924110357c9fc59fb5589",
      origin: "三亚",
      features: "东山羊是海南传统名菜，以海南万宁市东山镇养殖的黑山羊为主料，炖煮而成，肉质细腻，是海南的四大名菜之一。"
    },
    {
      id: 15006,
      name: "清补凉",
      description: "海南传统甜点，清爽解暑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Qingbu%20Liang%2C%20Hainan%20dessert&sign=50adaca8f79e51f9a2adcbecd3b9fb9d",
      origin: "三亚",
      features: "清补凉是海南传统甜点，以绿豆、红豆、薏米、椰肉等为原料，配以椰奶或糖水，清爽解暑，是海南的传统名点。"
    }
  ],
  16: [ // 丽江
    {
      id: 16001,
      name: "丽江粑粑",
      description: "丽江传统小吃，香脆可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Lijiang%20Baba%2C%20Lijiang%20food&sign=cc2cb49d3b49a579927d5e223cffd9c6",
      origin: "丽江",
      features: "丽江粑粑是丽江传统小吃，以面粉为主料，配以火腿、葱花等馅料，烤制而成，香脆可口，是丽江的代表性美食。"
    },
    {
      id: 16002,
      name: "纳西烤肉",
      description: "丽江特色美食，肉质鲜嫩",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Naxi%20Roast%20Meat%2C%20Lijiang%20food&sign=09169509a87b91e872d640f2b061a5a5",
      origin: "丽江",
      features: "纳西烤肉是丽江特色美食，以猪肉或牛肉为主料，配以纳西族特有的调味料腌制后烤制而成，肉质鲜嫩，是丽江的代表性美食。"
    },
    {
      id: 16003,
      name: "腊排骨火锅",
      description: "丽江传统名菜，汤浓味美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Cured%20Ribs%20Hot%20Pot%2C%20Lijiang%20food&sign=ab37da5c07da5937c6d6ab5c579924a9",
      origin: "丽江",
      features: "腊排骨火锅是丽江传统名菜，以腊排骨为主料，配以各种蔬菜炖煮而成，汤浓味美，是丽江的代表性美食。"
    },
    {
      id: 16004,
      name: "黑山羊火锅",
      description: "丽江特色美食，肉质鲜美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Black%20Goat%20Hot%20Pot%2C%20Lijiang%20food&sign=b5173fd08fd9b734e4401bcb2a92cf9d",
      origin: "丽江",
      features: "黑山羊火锅是丽江特色美食，以丽江本地的黑山羊为主料，炖煮而成，肉质鲜美，是丽江的代表性美食。"
    },
    {
      id: 16005,
      name: "鸡豆凉粉",
      description: "丽江传统小吃，清爽可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Chicken%20Bean%20Liangfen%2C%20Lijiang%20food&sign=d595354140bb688f597cc1bdfe934790",
      origin: "丽江",
      features: "鸡豆凉粉是丽江传统小吃，以鸡豆为主料，制成凉粉后凉拌而成，清爽可口，是丽江的传统名点。"
    },
    {
      id: 16006,
      name: "米灌肠",
      description: "丽江传统小吃，风味独特",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Rice%20Sausage%2C%20Lijiang%20food&sign=74b923cecd75ba7f516775176728e7a2",
      origin: "丽江",
      features: "米灌肠是丽江传统小吃，以糯米和猪血为主料，灌入猪肠中蒸制而成，风味独特，是丽江的传统名点。"
    }
  ],
  17: [ // 大理
    {
      id: 17001,
      name: "大理砂锅鱼",
      description: "大理传统名菜，鲜美可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Dali%20Casserole%20Fish%2C%20Dali%20food&sign=5540e0cd695e2b11ad16fe0713f70f6c",
      origin: "大理",
      features: "大理砂锅鱼是大理传统名菜，以洱海鱼为主料，配以各种蔬菜和豆腐，用砂锅炖煮而成，鲜美可口，是大理的代表性美食。"
    },
    {
      id: 17002,
      name: "白族三道茶",
      description: "白族传统茶艺，一苦二甜三回味",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Bai%20Ethnic%20Three%20Tea%2C%20Dali%20culture&sign=6e61489b1aa72c7b65226df9edb39431",
      origin: "大理",
      features: "白族三道茶是白族传统茶艺，包括苦茶、甜茶和回味茶三道，象征着人生的一苦二甜三回味，是大理白族文化的重要组成部分。"
    },
    {
      id: 17003,
      name: "乳扇",
      description: "大理传统小吃，奶香浓郁",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Rushan%20Cheese%2C%20Dali%20food&sign=8cb2c241aad17c8f51d3d662cb86f417",
      origin: "大理",
      features: "乳扇是大理传统小吃，以牛奶为主料，制成薄片状，烤食或炸食，奶香浓郁，是大理的代表性美食。"
    },
    {
      id: 17004,
      name: "喜洲粑粑",
      description: "大理传统小吃，外酥里嫩",imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Xizhou%20Baba%2C%20Dali%20food&sign=78dc716215d8f6746613f94987be0e2d",
      origin: "大理",
      features: "喜洲粑粑是大理传统小吃，以面粉为主料，配以火腿、葱花等馅料，烤制而成，外酥里嫩，是大理的传统名点。"
    },
    {
      id: 17005,
      name: "诺邓火腿",
      description: "大理传统美食，肉质鲜美",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Nuodeng%20Ham%2C%20Dali%20food&sign=2602d157f82d22d0d53809e6905b3509",
      origin: "大理",
      features: "诺邓火腿是大理传统美食，以诺邓盐腌制的土猪腿为主料，经过长时间的发酵而成，肉质鲜美，是大理的著名特产。"
    },
    {
      id: 17006,
      name: "大理凉鸡米线",
      description: "大理传统小吃，清爽可口",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=Dali%20Cold%20Chicken%20Rice%20Noodles%2C%20Dali%20food&sign=e205d8fd389893a9aa5c3dad9083798b",
      origin: "大理",
      features: "大理凉鸡米线是大理传统小吃，以米线和凉鸡为主料，配以各种调味料凉拌而成，清爽可口，是大理的传统名点。"
    }
  ]
}