// 景点数据模型
export interface Sightseeing {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  location: string;
  hasTicket: boolean;
  ticketPrice: string;
  recommendation: string;
}

// 为每个城市生成6个热门景点数据
export const sightseeingData: Record<number, Sightseeing[]> = {
  1: [ // 北京
    {
      id: 101,
      name: "故宫博物院",
      description: "明清两代的皇家宫殿，世界文化遗产",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Forbidden%20City%2C%20Beijing%2C%20China&sign=3c6bdd6e8520f006e8f20c952593d61e",
      location: "北京市东城区景山前街4号",
      hasTicket: true,
      ticketPrice: "旺季60元，淡季40元",
      recommendation: "故宫是中国古代宫廷建筑之精华，建筑规模宏大，珍藏文物众多，是了解中国明清历史的重要窗口。"
    },
    {
      id: 102,
      name: "天坛公园",
      description: "明清皇帝祭天、祈谷的场所",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Temple%20of%20Heaven%2C%20Beijing%2C%20China&sign=2cbe9aae8220fa3f6aa27dd75125fef1",
      location: "北京市东城区天坛东路甲1号",
      hasTicket: true,
      ticketPrice: "15元",
      recommendation: "天坛是世界文化遗产，以其独特的建筑设计和声学效果闻名于世，是中国古代祭祀建筑的杰出代表。"
    },
    {
      id: 103,
      name: "颐和园",
      description: "中国现存规模最大、保存最完整的皇家园林",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Summer%20Palace%2C%20Beijing%2C%20China&sign=049e56af8866045549b6a432bcc86cea",
      location: "北京市海淀区新建宫门路19号",
      hasTicket: true,
      ticketPrice: "旺季30元，淡季20元",
      recommendation: "颐和园集传统造园艺术之大成，借景周围的山水环境，既有皇家园林的恢宏气势，又充满自然之趣。"
    },
    {
      id: 104,
      name: "八达岭长城",
      description: "明长城的重要关隘，世界七大奇迹之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Badaling%20Great%20Wall%2C%20Beijing%2C%20China&sign=47de3955c1f7feda453345c33c38bde8",
      location: "北京市延庆区军都山关沟古道北口",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "八达岭长城是万里长城的重要组成部分，地势险要，城关坚固，是长城中最著名的一段。"
    },
    {
      id: 105,
      name: "北京奥林匹克公园",
      description: "2008年北京奥运会的主会场",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Beijing%20Olympic%20Park%2C%20China&sign=3a68cf86fce347bfc1a4eaacf185442b",
      location: "北京市朝阳区北辰东路15号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "奥林匹克公园是北京的新地标，鸟巢和水立方等建筑展示了现代建筑的魅力，是游客必去的景点之一。"
    },
    {
      id: 106,
      name: "南锣鼓巷",
      description: "北京最古老的街区之一，保存了大量四合院",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nanluoguxiang%2C%20Beijing%2C%20China&sign=013bbfd1298081d9cdcccf6a8c1c3cc2",
      location: "北京市东城区南锣鼓巷",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "南锣鼓巷是北京最具代表性的胡同之一，这里有很多特色小店、餐厅和咖啡馆，可以感受到老北京的胡同文化。"
    }
  ],
  2: [ // 上海
    {
      id: 201,
      name: "外滩",
      description: "上海的标志性景点，汇集了各种风格的建筑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=The%20Bund%2C%20Shanghai%2C%20China&sign=ba42389e576ae60480ec53e21230e43a",
      location: "上海市黄浦区中山东一路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "外滩是上海的名片，一侧是各种风格的万国建筑博览群，另一侧是浦东新区的现代化建筑群，是欣赏上海城市天际线的最佳地点。"
    },
    {
      id: 202,
      name: "上海迪士尼度假区",
      description: "中国内地首座迪士尼主题乐园",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shanghai%20Disneyland%2C%20China&sign=f7b357b364adec7798b9de52202c722e",
      location: "上海市浦东新区川沙镇黄赵路310号",
      hasTicket: true,
      ticketPrice: "399-699元",
      recommendation: "上海迪士尼度假区是家庭出游的理想选择，这里有七大主题园区，各种精彩的游乐设施和表演，让游客沉浸在童话世界中。"
    },
    {
      id: 203,
      name: "东方明珠广播电视塔",
      description: "上海的地标性建筑之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Oriental%20Pearl%20Tower%2C%20Shanghai%2C%20China&sign=0b7042db92f1ee21d69543a68e20c918",
      location: "上海市浦东新区世纪大道1号",
      hasTicket: true,
      ticketPrice: "160元",
      recommendation: "东方明珠塔是上海的标志性建筑，登上塔顶可以俯瞰整个上海市区的美景，特别是在晚上，上海的夜景格外迷人。"
    },
    {
      id: 204,
      name: "豫园",
      description: "明代古典园林，上海著名的传统商业区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yuyuan%20Garden%2C%20Shanghai%2C%20China&sign=320f64c1e466807d06b02d9808497f85",
      location: "上海市黄浦区豫园老街279号",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "豫园是上海最著名的古典园林，园内假山、池塘、亭台楼阁布局精巧，周围的豫园商城有很多上海特色小吃和纪念品店。"
    },
    {
      id: 205,
      name: "上海博物馆",
      description: "中国四大博物馆之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shanghai%20Museum%2C%20China&sign=f42872968d576343f3699a91686be0c9",
      location: "上海市黄浦区人民大道201号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "上海博物馆收藏了大量珍贵文物，涵盖了中国古代艺术的各个领域，是了解中国传统文化的重要场所。"
    },
    {
      id: 206,
      name: "田子坊",
      description: "上海文艺小资的地标，弄堂里的艺术区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tianzifang%2C%20Shanghai%2C%20China&sign=1e0cd39938482b347e31f0bb3eda12be",
      location: "上海市黄浦区泰康路210弄",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "田子坊是上海最具文艺气息的地方之一，这里有很多特色小店、艺术工作室和咖啡馆，充满了小资情调。"
    }
  ],
  3: [ // 广州
    {
      id: 301,
      name: "广州塔",
      description: "广州的地标性建筑，昵称小蛮腰",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Canton%20Tower%2C%20Guangzhou%2C%20China&sign=264ad1c92b73b2001dd5656c9d677e7c",
      location: "广州市海珠区阅江西路222号",
      hasTicket: true,
      ticketPrice: "150-298元",
      recommendation: "广州塔是广州的新地标，登上塔顶可以俯瞰整个广州城市景观，晚上还可以欣赏到美丽的灯光秀。"
    },
    {
      id: 302,
      name: "陈家祠",
      description: "岭南建筑艺术的杰作，广东民间工艺博物馆",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Chen%20Clan%20Ancestral%20Hall%2C%20Guangzhou%2C%20China&sign=91db193839739cb8df201206b4bda59a",
      location: "广州市荔湾区中山七路恩龙里34号",
      hasTicket: true,
      ticketPrice: "10元",
      recommendation: "陈家祠是岭南建筑艺术的瑰宝，以其精美的木雕、石雕、砖雕、陶塑、灰塑等装饰艺术闻名于世。"
    },
    {
      id: 303,
      name: "沙面岛",
      description: "广州的欧陆风情小岛，历史文化保护区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shamian%20Island%2C%20Guangzhou%2C%20China&sign=79e023b9601a62bbf23e3d9c2e32fd82",
      location: "广州市荔湾区沙面街道",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "沙面岛是广州最具欧陆风情的地方，岛上保存了大量19世纪的西方建筑，是拍照打卡的好去处。"
    },
    {
      id: 304,
      name: "白云山",
      description: "广州的城市名片，羊城第一秀",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Baiyun%20Mountain%2C%20Guangzhou%2C%20China&sign=8f2dbcef712a10aae5bb8f98fd4bd652",
      location: "广州市白云区广园中路801号",
      hasTicket: true,
      ticketPrice: "5元",
      recommendation: "白云山是广州的城市绿肺，山上风景秀丽，空气清新，有很多著名的景点和历史遗迹。"
    },
    {
      id: 305,
      name: "北京路文化旅游区",
      description: "广州最繁华的商业步行街",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Beijing%20Road%2C%20Guangzhou%2C%20China&sign=d24feec8bb2d01217f4f8d4486ee463e",
      location: "广州市越秀区北京路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "北京路是广州最繁华的商业街区之一，这里有很多购物中心、餐厅和历史文化遗迹，可以体验广州的商业和文化氛围。"
    },
    {
      id: 306,
      name: "黄埔古港",
      description: "海上丝绸之路的重要起点",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Huangpu%20Ancient%20Port%2C%20Guangzhou%2C%20China&sign=3699ce0e6fa88c318041158d5a541ab2",
      location: "广州市海珠区石基路528号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "黄埔古港是海上丝绸之路的重要起点，这里保存了大量历史遗迹和文物，可以了解广州的对外交流历史。"
    }
  ],
  4: [ // 深圳
    {
      id: 401,
      name: "深圳世界之窗",
      description: "集世界奇观、历史遗迹、古今名胜于一体的大型文化主题公园",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Window%20of%20the%20World%2C%20Shenzhen%2C%20China&sign=bad4b49ad0425c869f3b0344be31c919",
      location: "深圳市南山区华侨城深南大道9037号",
      hasTicket: true,
      ticketPrice: "220元",
      recommendation: "世界之窗将世界奇观、历史遗迹、古今名胜等130多个景点按不同比例仿建，是了解世界文化的窗口。"
    },
    {
      id: 402,
      name: "东部华侨城",
      description: "集休闲度假、观光旅游、户外运动于一体的大型综合性国家生态旅游示范区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Eastern%20Overseas%20Chinese%20Town%2C%20Shenzhen%2C%20China&sign=c85c564effb783af8a78335c4eaeb239",
      location: "深圳市盐田区大梅沙东部华侨城",
      hasTicket: true,
      ticketPrice: "大侠谷200元，茶溪谷180元",
      recommendation: "东部华侨城拥有大侠谷、茶溪谷两大主题公园，环境优美，适合家庭出游和休闲度假。"
    },
    {
      id: 403,
      name: "深圳欢乐谷",
      description: "中国最佳主题乐园之一，拥有众多惊险刺激的游乐项目",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Happy%20Valley%2C%20Shenzhen%2C%20China&sign=d519ec52e3eeebf2ae6236e288575b98",
      location: "深圳市南山区华侨城侨城西路18号",
      hasTicket: true,
      ticketPrice: "230元",
      recommendation: "欢乐谷是深圳最受欢迎的主题乐园之一，拥有众多惊险刺激的游乐项目和精彩的表演，适合年轻人和家庭游玩。"
    },
    {
      id: 404,
      name: "莲花山公园",
      description: "深圳市区内的城市公园，山顶有邓小平铜像",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lianhua%20Mountain%20Park%2C%20Shenzhen%2C%20China&sign=b5196b1b17151a970461a37d536914d8",
      location: "深圳市福田区红荔路6030号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "莲花山公园是深圳的城市名片之一，山顶的邓小平铜像是深圳的标志性景观，也是俯瞰深圳城市风光的好地方。"
    },
    {
      id: 405,
      name: "大梅沙海滨公园",
      description: "深圳著名的海滨旅游度假区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dameisha%20Beach%2C%20Shenzhen%2C%20China&sign=f748ecba4bf08030e74fdf9f6848eeff",
      location: "深圳市盐田区梅沙街道梅沙社区盐梅路33号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "大梅沙海滨公园拥有美丽的海滩和完善的海滨设施，是深圳市民和游客夏季休闲度假的好去处。"
    },
    {
      id: 406,
      name: "深圳湾公园",
      description: "深圳湾畔的生态公园，是观鸟和欣赏海景的好地方",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shenzhen%20Bay%20Park%2C%20Shenzhen%2C%20China&sign=3a23e630aed4865a903e88e6224ccc2c",
      location: "深圳市南山区滨海大道",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "深圳湾公园是深圳湾畔的生态公园，环境优美，是观鸟、骑行、散步和欣赏海景的好地方。"
    }
  ],
  5: [ // 成都
    {
      id: 501,
      name: "大熊猫繁育研究基地",
      description: "全球知名的大熊猫科研繁育机构",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Chengdu%20Research%20Base%20of%20Giant%20Panda%20Breeding%2C%20China&sign=f3849a27bc49e117fde668bcc4ebd755",
      location: "成都市成华区熊猫大道1375号",
      hasTicket: true,
      ticketPrice: "58元",
      recommendation: "大熊猫繁育研究基地是全球知名的大熊猫科研繁育机构，这里可以近距离观察可爱的大熊猫，了解大熊猫的生活习性。"
    },
    {
      id: 502,
      name: "宽窄巷子",
      description: "成都最具代表性的历史文化街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wide%20and%20Narrow%20Alley%2C%20Chengdu%2C%20China&sign=1c4e85404ab24fde0ce7b9f19fccc4a2",
      location: "成都市青羊区金河路口宽窄巷子",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "宽窄巷子是成都最具代表性的历史文化街区，由宽巷子、窄巷子和井巷子组成，这里保存了大量清朝末年的川西民居建筑。"
    },
    {
      id: 503,
      name: "都江堰景区",
      description: "世界文化遗产，古代水利工程的杰作",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dujiangyan%20Irrigation%20System%2C%20Chengdu%2C%20China&sign=1c26e07fd5c8c4d7e908ee69a6e8f66b",
      location: "成都市都江堰市公园路",
      hasTicket: true,
      ticketPrice: "80元",
      recommendation: "都江堰是世界文化遗产，是中国古代水利工程的杰作，至今仍在发挥作用，被誉为'世界水利文化的鼻祖'。"
    },
    {
      id: 504,
      name: "青城山",
      description: "世界文化遗产，中国道教发源地之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Mount%20Qingcheng%2C%20Chengdu%2C%20China&sign=50f7d0eb168034ce55af3d26d868adc4",
      location: "成都市都江堰市青城山路",
      hasTicket: true,
      ticketPrice: "90元",
      recommendation: "青城山是世界文化遗产，中国道教发源地之一，素有'青城天下幽'的美誉，山上道教建筑众多，环境幽静。"
    },
    {
      id: 505,
      name: "锦里古街",
      description: "成都最热闹的民俗风情街",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Jinli%20Ancient%20Street%2C%20Chengdu%2C%20China&sign=99216d9b91432c40f08a112142d7f023",
      location: "成都市武侯区武侯祠大街231号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "锦里古街是成都最热闹的民俗风情街，这里有很多成都特色小吃、手工艺品和传统表演，是体验成都传统文化的好地方。"
    },
    {
      id: 506,
      name: "武侯祠",
      description: "纪念三国时期蜀汉丞相诸葛亮的祠堂",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wuhou%20Shrine%2C%20Chengdu%2C%20China&sign=0ef6027d5270f4c968f89f72c2832e6b",
      location: "成都市武侯区武侯祠大街231号",
      hasTicket: true,
      ticketPrice: "60元",
      recommendation: "武侯祠是纪念三国时期蜀汉丞相诸葛亮的祠堂，也是全国影响最大的三国遗迹博物馆，这里保存了大量三国时期的文物和历史资料。"
    }
  ],
  6: [ // 杭州
    {
      id: 601,
      name: "西湖",
      description: "世界文化景观遗产，杭州的标志性景点",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=West%20Lake%2C%20Hangzhou%2C%20China&sign=d290b4ab291c9f36e25b742f4fbbc3d3",
      location: "杭州市西湖区西湖风景名胜区",
      hasTicket: false,
      ticketPrice: "免费（部分景点收费）",
      recommendation: "西湖是杭州的标志性景点，以其秀丽的湖光山色和众多的名胜古迹闻名中外，有'人间天堂'的美誉。"
    },
    {
      id: 602,
      name: "灵隐寺",
      description: "杭州最著名的古刹，中国佛教名刹之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lingyin%20Temple%2C%20Hangzhou%2C%20China&sign=18c74c8f8223ab00b5f4fc160985826d",
      location: "杭州市西湖区灵隐路法云弄1号",
      hasTicket: true,
      ticketPrice: "飞来峰45元，灵隐寺30元",
      recommendation: "灵隐寺是杭州最著名的古刹，始建于东晋咸和元年，是中国佛教名刹之一，寺内珍藏了大量的佛教文物和艺术品。"
    },
    {
      id: 603,
      name: "宋城",
      description: "中国最大的宋文化主题公园",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Songcheng%20Theme%20Park%2C%20Hangzhou%2C%20China&sign=e203b3e69debd1accd865ad41d34cca9",
      location: "杭州市西湖区之江路148号",
      hasTicket: true,
      ticketPrice: "300元",
      recommendation: "宋城是中国最大的宋文化主题公园，这里有宋代风格的建筑、服饰、民俗表演等，可以体验宋代的生活场景。"
    },
    {
      id: 604,
      name: "西溪国家湿地公园",
      description: "中国首个国家湿地公园，《非诚勿扰》取景地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xixi%20National%20Wetland%20Park%2C%20Hangzhou%2C%20China&sign=eb4e8c276b82558d3ed3e2600808cb19",
      location: "杭州市西湖区天目山路518号",
      hasTicket: true,
      ticketPrice: "80元",
      recommendation: "西溪国家湿地公园是中国首个国家湿地公园，以'一曲溪流一曲烟'的江南水乡风光著称，也是电影《非诚勿扰》的取景地。"
    },
    {
      id: 605,
      name: "雷峰塔",
      description: "杭州西湖的标志性建筑，《白蛇传》故事发生地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Leifeng%20Pagoda%2C%20Hangzhou%2C%20China&sign=99827cc296d6f1d58ee9cd6758e15b2e",
      location: "杭州市西湖区南山路15号",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "雷峰塔是杭州西湖的标志性建筑，因《白蛇传》故事而闻名，登上塔顶可以俯瞰西湖全景。"
    },
    {
      id: 606,
      name: "河坊街",
      description: "杭州最著名的历史文化街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hefang%20Street%2C%20Hangzhou%2C%20China&sign=03e382fde47db8c13ef2170d80e2e5c0",
      location: "杭州市上城区河坊街",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "河坊街是杭州最著名的历史文化街区，这里保存了大量明清时期的建筑，有很多杭州特色小吃和传统手工艺品店。"
    }
  ],
  7: [ // 西安
    {
      id: 701,
      name: "秦始皇兵马俑博物馆",
      description: "世界第八大奇迹，秦始皇陵的陪葬坑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Terracotta%20Army%2C%20Xi%27an%2C%20China&sign=64f074b455bba5093dce634944d3d74f",
      location: "西安市临潼区秦始皇陵以东1.5公里处",
      hasTicket: true,
      ticketPrice: "120元",
      recommendation: "秦始皇兵马俑是世界第八大奇迹，是秦始皇陵的陪葬坑，出土了大量形态各异的兵马俑，被誉为'世界第八大奇迹'。"
    },
    {
      id: 702,
      name: "大雁塔·大慈恩寺",description: "玄奘取经翻译佛经的地方，西安的标志性建筑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Giant%20Wild%20Goose%20Pagoda%2C%20Xi%27an%2C%20China&sign=7d6cb9589b9d9dcabeb1312d99903a35",
      location: "西安市雁塔区慈恩路1号",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "大雁塔是玄奘取经翻译佛经的地方，是西安的标志性建筑，也是唐代佛教建筑艺术的杰作。"
    },
    {
      id: 703,
      name: "明城墙",
      description: "中国现存最完整的古代城垣之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=City%20Wall%2C%20Xi%27an%2C%20China&sign=c9563363d59ea8150461836983ed2807",
      location: "西安市碑林区南大街2号",
      hasTicket: true,
      ticketPrice: "54元",
      recommendation: "西安明城墙是中国现存最完整的古代城垣之一，城墙周长约13.74公里，是西安的重要历史文化遗产。"
    },
    {
      id: 704,
      name: "华清宫",
      description: "唐代皇家温泉行宫，《长恨歌》故事发生地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Huaqing%20Palace%2C%20Xi%27an%2C%20China&sign=3117ecf5f17bd357caf62e335e81db5d",
      location: "西安市临潼区华清路038号",
      hasTicket: true,
      ticketPrice: "120元",
      recommendation: "华清宫是唐代皇家温泉行宫，因《长恨歌》中唐玄宗与杨贵妃的爱情故事而闻名，这里还有西安事变的发生地。"
    },
    {
      id: 705,
      name: "陕西历史博物馆",
      description: "中国第一座大型现代化国家级博物馆",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shaanxi%20History%20Museum%2C%20Xi%27an%2C%20China&sign=5aca8536c8fc87c46caa60512ff5008b",
      location: "西安市雁塔区小寨东路91号",
      hasTicket: false,
      ticketPrice: "免费（需预约）",
      recommendation: "陕西历史博物馆是中国第一座大型现代化国家级博物馆，收藏了大量陕西地区出土的珍贵文物，是了解中国古代历史文化的重要窗口。"
    },
    {
      id: 706,
      name: "回民街",
      description: "西安最著名的美食街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Muslim%20Quarter%2C%20Xi%27an%2C%20China&sign=b6e66792886711594c1c7a55d6ec6466",
      location: "西安市莲湖区北院门街道",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "回民街是西安最著名的美食街区，这里有很多西安特色小吃，如肉夹馍、羊肉泡馍、凉皮等，是品尝西安美食的好去处。"
    }
  ],
  8: [ // 南京
    {
      id: 801,
      name: "中山陵",
      description: "中国近代伟大的民主革命先行者孙中山先生的陵寝",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Sun%20Yat-sen%20Mausoleum%2C%20Nanjing%2C%20China&sign=d76dbb7cf6b87c9e36b35aee63a0fe61",
      location: "南京市玄武区紫金山南麓",
      hasTicket: false,
      ticketPrice: "免费（需预约）",
      recommendation: "中山陵是中国近代伟大的民主革命先行者孙中山先生的陵寝，建筑宏伟壮观，环境优美，是南京的重要旅游景点。"
    },
    {
      id: 802,
      name: "夫子庙秦淮风光带",
      description: "南京最著名的历史文化街区，中国四大文庙之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Confucius%20Temple%2C%20Nanjing%2C%20China&sign=c7ed1a41619bde552b586fa422797b8c",
      location: "南京市秦淮区贡院街95号",
      hasTicket: false,
      ticketPrice: "免费（部分景点收费）",
      recommendation: "夫子庙秦淮风光带是南京最著名的历史文化街区，这里有夫子庙、秦淮河、江南贡院等景点，是体验南京传统文化的好地方。"
    },
    {
      id: 803,
      name: "明孝陵",
      description: "明朝开国皇帝朱元璋和皇后马氏的合葬陵墓",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Ming%20Xiaoling%20Mausoleum%2C%20Nanjing%2C%20China&sign=51af08d284c601ef9f996b86c1fe4be0",
      location: "南京市玄武区紫金山南麓独龙阜玩珠峰下",
      hasTicket: true,
      ticketPrice: "70元",
      recommendation: "明孝陵是明朝开国皇帝朱元璋和皇后马氏的合葬陵墓，是中国明陵之首，也是世界文化遗产。"
    },
    {
      id: 804,
      name: "南京大屠杀遇难同胞纪念馆",
      description: "为铭记南京大屠杀而建立的纪念馆",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nanjing%20Massacre%20Memorial%2C%20Nanjing%2C%20China&sign=1f861c875f00897ff8445d5821911228",
      location: "南京市建邺区水西门大街418号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "南京大屠杀遇难同胞纪念馆是为铭记南京大屠杀而建立的纪念馆，是中国重要的爱国主义教育基地。"
    },
    {
      id: 805,
      name: "总统府",
      description: "中国近代历史的重要遗址",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Presidential%20Palace%2C%20Nanjing%2C%20China&sign=d60574b86ac718c7a43b84301cfee487",
      location: "南京市玄武区长江路292号",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "总统府是中国近代历史的重要遗址，这里曾经是太平天国天王府、中华民国临时大总统府等，见证了中国近代历史的重要事件。"
    },
    {
      id: 806,
      name: "玄武湖公园",
      description: "南京最大的城市公园，中国最大的皇家园林湖泊之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xuanwu%20Lake%2C%20Nanjing%2C%20China&sign=1c1e35890b34bfa787de81c3560002ef",
      location: "南京市玄武区玄武巷1号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "玄武湖公园是南京最大的城市公园，中国最大的皇家园林湖泊之一，环境优美，是南京市民休闲娱乐的好去处。"
    }
  ],
  9: [ // 武汉
    {
      id: 901,
      name: "黄鹤楼",
      description: "武汉的标志性建筑，中国江南三大名楼之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yellow%20Crane%20Tower%2C%20Wuhan%2C%20China&sign=1cb8f52516dfa4a3b66e117b277ad205",
      location: "武汉市武昌区蛇山西山坡特1号",
      hasTicket: true,
      ticketPrice: "70元",
      recommendation: "黄鹤楼是武汉的标志性建筑，中国江南三大名楼之一，因唐代诗人崔颢的《黄鹤楼》诗而闻名于世。"
    },
    {
      id: 902,
      name: "东湖风景区",
      description: "中国最大的城中湖，武汉的城市绿心",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=East%20Lake%2C%20Wuhan%2C%20China&sign=9d70ea42bd276fa64a080a0c33e6bf76",
      location: "武汉市武昌区沿湖大道16号",
      hasTicket: false,
      ticketPrice: "免费（部分景点收费）",
      recommendation: "东湖风景区是中国最大的城中湖，武汉的城市绿心，这里湖光山色，风景秀丽，是武汉市民休闲娱乐的好去处。"
    },
    {
      id: 903,
      name: "武汉长江大桥",
      description: "中国第一座长江大桥，万里长江第一桥",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wuhan%20Yangtze%20River%20Bridge%2C%20Wuhan%2C%20China&sign=ec669b22d4cfc9a62a6906f52cf14194",
      location: "武汉市武昌区蛇山和汉阳龟山之间",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "武汉长江大桥是中国第一座长江大桥，被誉为'万里长江第一桥'，是武汉的重要地标之一。"
    },
    {
      id: 904,
      name: "户部巷",
      description: "武汉最著名的美食街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hubu%20Alley%2C%20Wuhan%2C%20China&sign=5005b917cc1c9c3a2d9237f87eda3f49",
      location: "武汉市武昌区自由路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "户部巷是武汉最著名的美食街区，这里有很多武汉特色小吃，如热干面、豆皮、鸭脖等，是品尝武汉美食的好去处。"
    },
    {
      id: 905,
      name: "湖北省博物馆",
      description: "湖北省最大的博物馆，收藏了大量珍贵文物",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hubei%20Provincial%20Museum%2C%20Wuhan%2C%20China&sign=3f676c56dcbec03594153fabf1d4b1c6",
      location: "武汉市武昌区东湖路160号",
      hasTicket: false,
      ticketPrice: "免费（需预约）",
      recommendation: "湖北省博物馆是湖北省最大的博物馆，收藏了大量珍贵文物，其中越王勾践剑、曾侯乙编钟等是镇馆之宝。"
    },
    {
      id: 906,
      name: "昙华林",
      description: "武汉最具文艺气息的历史文化街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tanhualin%2C%20Wuhan%2C%20China&sign=e516a7f61eadef02d3ba1447d827e50d",
      location: "武汉市武昌区昙华林",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "昙华林是武汉最具文艺气息的历史文化街区，这里保存了大量近代历史建筑，有很多特色小店、咖啡馆和艺术工作室。"
    }
  ],
  10: [ // 重庆
    {
      id: 1001,
      name: "洪崖洞",
      description: "重庆最具巴渝传统建筑特色的吊脚楼群",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hongya%20Cave%2C%20Chongqing%2C%20China&sign=41a92668e067f9d5771bab505180f807",
      location: "重庆市渝中区嘉陵江滨江路88号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "洪崖洞是重庆最具巴渝传统建筑特色的吊脚楼群，晚上灯光亮起时景色格外美丽，是重庆的标志性景点之一。"
    },
    {
      id: 1002,
      name: "解放碑",
      description: "重庆的商业中心和城市地标",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Jiefangbei%2C%20Chongqing%2C%20China&sign=0204a79d18b4d5100b9ba0652252ee8f",
      location: "重庆市渝中区民族路177号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "解放碑是重庆的商业中心和城市地标，是中国唯一一座纪念中华民族抗日战争胜利的纪念碑。"
    },
    {
      id: 1003,
      name: "长江索道",
      description: "重庆特有的城市公共交通，被称为'空中公共汽车'",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yangtze%20River%20Cableway%2C%20Chongqing%2C%20China&sign=5ca63887a629bde7b9b8af6f26f406aa",
      location: "重庆市渝中区新华路151号",
      hasTicket: true,
      ticketPrice: "20元",
      recommendation: "长江索道是重庆特有的城市公共交通，被称为'空中公共汽车'，乘坐索道可以俯瞰重庆的城市风光和长江两岸的景色。"
    },
    {
      id: 1004,
      name: "武隆天坑",
      description: "《满城尽带黄金甲》和《变形金刚4》的取景地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wulong%20Karst%2C%20Chongqing%2C%20China&sign=c470e20f2b1494b0957e81145e1be012",
      location: "重庆市武隆区仙女山镇",
      hasTicket: true,
      ticketPrice: "135元",
      recommendation: "武隆天坑是《满城尽带黄金甲》和《变形金刚4》的取景地，这里有壮观的天坑和天生桥景观，是重庆著名的自然景观。"
    },
    {
      id: 1005,
      name: "磁器口古镇",
      description: "重庆最著名的古镇之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Ciqikou%20Ancient%20Town%2C%20Chongqing%2C%20China&sign=f102472233a8dda1099652a3049d3f61",
      location: "重庆市沙坪坝区磁南街1号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "磁器口古镇是重庆最著名的古镇之一，这里保存了大量明清时期的建筑，有很多重庆特色小吃和手工艺品店。"
    },
    {
      id: 1006,
      name: "鹅岭二厂文创公园",
      description: "《从你的全世界路过》取景地，重庆文艺新地标",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Er%20Chang%20Creative%20Park%2C%20Chongqing%2C%20China&sign=4aae86526ff6c89c838e3776a861e5da",
      location: "重庆市渝中区鹅岭正街1号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "鹅岭二厂文创公园是《从你的全世界路过》取景地，重庆文艺新地标，这里有很多特色小店、咖啡馆和艺术工作室。"
    }
  ],
  11: [ // 青岛
    {
      id: 1101,
      name: "栈桥",
      description: "青岛的标志性景点，青岛的城市名片",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Zhanqiao%20Pier%2C%20Qingdao%2C%20China&sign=3bbdafcf60044f5fcef6f90341dc2550",
      location: "青岛市市南区太平路12号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "栈桥是青岛的标志性景点，青岛的城市名片，是青岛海滨风景线上的重要景点，也是欣赏青岛城市风光的好地方。"
    },
    {
      id: 1102,
      name: "八大关",
      description: "青岛最著名的历史文化街区，有'万国建筑博览馆'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Badaguan%2C%20Qingdao%2C%20China&sign=cc8cd173a004265088ff09d674586861",
      location: "青岛市市南区汇泉角东北部",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "八大关是青岛最著名的历史文化街区，有'万国建筑博览馆'之称，这里保存了大量不同国家风格的建筑，环境优美。"
    },
    {
      id: 1103,
      name: "崂山",
      description: "中国道教名山，海上第一名山",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Mount%20Laoshan%2C%20Qingdao%2C%20China&sign=341c58415d70392a674b08b3052799b5",
      location: "青岛市崂山区崂山风景区",
      hasTicket: true,
      ticketPrice: "180元",
      recommendation: "崂山是中国道教名山，海上第一名山，这里有壮观的山海景观和丰富的道教文化遗产，是青岛著名的旅游景点。"
    },
    {
      id: 1104,
      name: "五四广场",
      description: "青岛的城市中心广场，青岛的新地标",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=May%20Fourth%20Square%2C%20Qingdao%2C%20China&sign=ca3b724c4b8986f7bdb9fc5a003593d1",
      location: "青岛市市南区东海西路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "五四广场是青岛的城市中心广场，青岛的新地标，广场上的'五月的风'雕塑是青岛的标志性景观之一。"
    },
    {
      id: 1105,
      name: "青岛啤酒博物馆",
      description: "了解青岛啤酒历史和酿造工艺的博物馆",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tsingtao%20Beer%20Museum%2C%20Qingdao%2C%20China&sign=37ba74299886efa96ddb3581c7fd4b3e",
      location: "青岛市市北区登州路56-1号",
      hasTicket: true,
      ticketPrice: "60元",
      recommendation: "青岛啤酒博物馆是了解青岛啤酒历史和酿造工艺的博物馆，这里可以参观啤酒生产线，品尝新鲜的青岛啤酒。"
    },
    {
      id: 1106,
      name: "金沙滩",
      description: "青岛最著名的海滩之一，有'亚洲第一滩'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Golden%20Beach%2C%20Qingdao%2C%20China&sign=223cfb9a86ac618283fcadbcf4bc31ea",
      location: "青岛市黄岛区金沙滩路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "金沙滩是青岛最著名的海滩之一，有'亚洲第一滩'之称，这里沙滩细腻，海水清澈，是夏季休闲度假的好去处。"
    }
  ],
  12: [ // 厦门
    {
      id: 1201,
      name: "鼓浪屿",
      description: "世界文化遗产，厦门最著名的景点",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Gulangyu%20Island%2C%20Xiamen%2C%20China&sign=945a44e48b99aaa7057c2e04ec008de5",
      location: "厦门市思明区鼓浪屿",
      hasTicket: true,
      ticketPrice: "船票35元",
      recommendation: "鼓浪屿是世界文化遗产，厦门最著名的景点，这里有'万国建筑博览馆'之称，环境优美，充满了文艺气息。"
    },
    {
      id: 1202,
      name: "厦门大学",
      description: "中国最美大学之一，被誉为'南方之强'",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xiamen%20University%2C%20Xiamen%2C%20China&sign=fbaa62c153a3c57e0065b811377f0b05",
      location: "厦门市思明区思明南路422号",
      hasTicket: false,
      ticketPrice: "免费（需预约）",
      recommendation: "厦门大学是中国最美大学之一，被誉为'南方之强'，校园环境优美，建筑风格独特，是厦门的重要旅游景点。"
    },
    {
      id: 1203,
      name: "南普陀寺",
      description: "厦门最著名的古刹之一，闽南佛教胜地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nanputuo%20Temple%2C%20Xiamen%2C%20China&sign=aade12ee61c75b130036f5a9cc18b099",
      location: "厦门市思明区思明南路515号",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "南普陀寺是厦门最著名的古刹之一，闽南佛教胜地，寺内珍藏了大量的佛教文物和艺术品，环境清幽。"
    },
    {
      id: 1204,
      name: "环岛路",
      description: "厦门最美的滨海公路，被誉为'黄金海岸线'",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Island%20Ring%20Road%2C%20Xiamen%2C%20China&sign=cce3d617b835176b5db82b2007d2820d",
      location: "厦门市思明区环岛路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "环岛路是厦门最美的滨海公路，被誉为'黄金海岸线'，这里可以欣赏到美丽的海景，是骑行、散步的好去处。"
    },
    {
      id: 1205,
      name: "曾厝垵",
      description: "厦门最文艺的渔村，特色小吃和民宿聚集地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Zengcuoan%2C%20Xiamen%2C%20China&sign=a4ee264be667bf3660cf6b889852b5c2",
      location: "厦门市思明区环岛南路曾厝垵",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "曾厝垵是厦门最文艺的渔村，特色小吃和民宿聚集地，这里有很多特色小店、咖啡馆和艺术工作室，充满了文艺气息。"
    },
    {
      id: 1206,
      name: "胡里山炮台",
      description: "中国现存最大的海岸炮台之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hulishan%20Battery%2C%20Xiamen%2C%20China&sign=63298385ede605cf359af2d1d8be6c36",
      location: "厦门市思明区曾厝垵路2号",
      hasTicket: true,
      ticketPrice: "25元",
      recommendation: "胡里山炮台是中国现存最大的海岸炮台之一，这里保存了世界上最大的古代海岸炮'克虏伯大炮'，是了解中国近代海防历史的重要窗口。"
    }
  ],
  13: [ // 苏州
    {
      id: 1301,
      name: "拙政园",
      description: "中国四大名园之一，苏州最大的古典园林",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Humble%20Administrator%27s%20Garden%2C%20Suzhou%2C%20China&sign=b2b1f8c25c0f713b6b7716b45224fd21",
      location: "苏州市姑苏区东北街178号",
      hasTicket: true,
      ticketPrice: "旺季90元，淡季70元",
      recommendation: "拙政园是中国四大名园之一，苏州最大的古典园林，以其精湛的园林艺术和丰富的文化内涵闻名于世，是苏州园林的代表作品。"
    },
    {
      id: 1302,
      name: "留园",
      description: "中国四大名园之一，苏州古典园林的代表作品",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lingering%20Garden%2C%20Suzhou%2C%20China&sign=51e7ea023d998fc81a3439f6fcc98ae5",
      location: "苏州市姑苏区留园路338号",
      hasTicket: true,
      ticketPrice: "旺季55元，淡季45元",
      recommendation: "留园是中国四大名园之一，苏州古典园林的代表作品，以其精湛的造园艺术和独特的空间布局著称。"
    },
    {
      id: 1303,
      name: "狮子林",
      description: "苏州四大名园之一，以假山著称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lion%20Forest%20Garden%2C%20Suzhou%2C%20China&sign=3ce60446931807ff42337db67c1b827e",
      location: "苏州市姑苏区园林路23号",
      hasTicket: true,
      ticketPrice: "旺季40元，淡季30元",
      recommendation: "狮子林是苏州四大名园之一，以假山著称，园内假山群规模宏大，结构复杂，是苏州园林中假山艺术的代表作。"
    },
    {
      id: 1304,
      name: "平江路",
      description: "苏州最具代表性的历史文化街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Pingjiang%20Road%2C%20Suzhou%2C%20China&sign=4096ccb29078ef6a14dfbd53e05aea26",
      location: "苏州市姑苏区平江路",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "平江路是苏州最具代表性的历史文化街区，这里保存了大量明清时期的建筑，有很多苏州特色小吃和手工艺品店。"
    },
    {
      id: 1305,
      name: "虎丘山风景名胜区",
      description: "苏州著名的旅游景点，有'吴中第一名胜'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tiger%20Hill%2C%20Suzhou%2C%20China&sign=7357fbd800652ddf009cb60ac446a503",
      location: "苏州市虎丘区虎丘山门内8号",
      hasTicket: true,
      ticketPrice: "70元",
      recommendation: "虎丘山风景名胜区是苏州著名的旅游景点，有'吴中第一名胜'之称，这里有虎丘塔、剑池等著名景点，是苏州的重要文化遗产。"
    },
    {
      id: 1306,
      name: "寒山寺",
      description: "苏州著名的古刹，因唐代诗人张继的《枫桥夜泊》而闻名",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hanshan%20Temple%2C%20Suzhou%2C%20China&sign=b52d8a4a4ccdfe9646bc2121f3fb9931",
      location: "苏州市姑苏区枫桥路301号",
      hasTicket: true,
      ticketPrice: "20元",
      recommendation: "寒山寺是苏州著名的古刹，因唐代诗人张继的《枫桥夜泊》而闻名于世，寺内珍藏了大量的佛教文物和艺术品。"
    }
  ],
  14: [ // 长沙
    {
      id: 1401,
      name: "橘子洲头",
      description: "长沙的标志性景点，毛泽东青年艺术雕塑所在地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Orange%20Island%2C%20Changsha%2C%20China&sign=32dcb82c0896fbed0ec6c05c9cc14014",
      location: "长沙市岳麓区橘子洲头2号",
      hasTicket: false,
      ticketPrice: "免费（观光车20元）",
      recommendation: "橘子洲头是长沙的标志性景点，毛泽东青年艺术雕塑所在地，这里可以欣赏到湘江的美景，是长沙的重要旅游景点。"
    },
    {
      id: 1402,
      name: "岳麓山",
      description: "长沙著名的风景名胜区，岳麓书院所在地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yuelu%20Mountain%2C%20Changsha%2C%20China&sign=8167c22d0fd3d852a3c97dbb43f0d8f4",
      location: "长沙市岳麓区登高路58号",
      hasTicket: false,
      ticketPrice: "免费（部分景点收费）",
      recommendation: "岳麓山是长沙著名的风景名胜区，岳麓书院所在地，这里有岳麓书院、爱晚亭等著名景点，是长沙的重要文化遗产。"
    },
    {
      id: 1403,
      name: "湖南省博物馆",
      description: "湖南省最大的博物馆，收藏了大量珍贵文物",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hunan%20Provincial%20Museum%2C%20Changsha%2C%20China&sign=89400bce6b8cbb523b31f796f62c29b2",
      location: "长沙市开福区东风路50号",
      hasTicket: false,
      ticketPrice: "免费（需预约）",
      recommendation: "湖南省博物馆是湖南省最大的博物馆，收藏了大量珍贵文物，其中马王堆汉墓出土的文物是镇馆之宝。"
    },
    {
      id: 1404,
      name: "长沙世界之窗",
      description: "长沙著名的主题公园",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Window%20of%20the%20World%2C%20Changsha%2C%20China&sign=f558375b8f1c35df71206f5ae3e037ad",
      location: "长沙市开福区三一大道485号",
      hasTicket: true,
      ticketPrice: "200元",
      recommendation: "长沙世界之窗是长沙著名的主题公园，这里有世界各地的著名建筑微缩景观和各种游乐设施，适合家庭出游。"
    },
    {
      id: 1405,
      name: "坡子街",
      description: "长沙最著名的美食街区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Pozi%20Street%2C%20Changsha%2C%20China&sign=d0662a04597cdac5e0a68e33fc80b6c1",
      location: "长沙市天心区坡子街",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "坡子街是长沙最著名的美食街区，这里有很多长沙特色小吃，如臭豆腐、糖油粑粑、小龙虾等，是品尝长沙美食的好去处。"
    },
    {
      id: 1406,
      name: "天心阁",
      description: "长沙仅存的古城标志",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tianxin%20Pavilion%2C%20Changsha%2C%20China&sign=5027ed1365bd10aad5275ffb9b20c829",
      location: "长沙市天心区天心路17号",
      hasTicket: true,
      ticketPrice: "32元",
      recommendation: "天心阁是长沙仅存的古城标志，是长沙重要的历史文化遗产，登上天心阁可以俯瞰长沙市区的美景。"
    }
  ],
  15: [ // 三亚
    {
      id: 1501,
      name: "亚龙湾",
      description: "三亚最著名的海湾之一，有'天下第一湾'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yalong%20Bay%2C%20Sanya%2C%20China&sign=cc77e5643aefebb9cf0569c727825c9d",
      location: "三亚市吉阳区亚龙湾国家旅游度假区",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "亚龙湾是三亚最著名的海湾之一，有'天下第一湾'之称，这里沙滩细腻，海水清澈，是三亚最受欢迎的海滩之一。"
    },
    {
      id: 1502,
      name: "蜈支洲岛",
      description: "三亚最美丽的离岛之一，被誉为'中国的马尔代夫'",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wuzhizhou%20Island%2C%20Sanya%2C%20China&sign=fc2275e7e2354f08c439bd578abc522c",
      location: "三亚市海棠区蜈支洲岛",
      hasTicket: true,
      ticketPrice: "144元（含往返船票）",
      recommendation: "蜈支洲岛是三亚最美丽的离岛之一，被誉为'中国的马尔代夫'，这里海水清澈，沙滩洁白，是潜水和水上运动的天堂。"
    },
    {
      id: 1503,
      name: "南山文化旅游区",
      description: "三亚著名的佛教文化景区，有108米高的海上观音像",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nanshan%20Cultural%20Tourism%20Zone%2C%20Sanya%2C%20China&sign=d5b19e3b1115a2895dfa4b7b4363e729",
      location: "三亚市崖州区南山文化旅游区",
      hasTicket: true,
      ticketPrice: "129元",
      recommendation: "南山文化旅游区是三亚著名的佛教文化景区，有108米高的海上观音像，是中国佛教文化的重要圣地。"
    },
    {
      id: 1504,
      name: "天涯海角",
      description: "三亚的标志性景点，有'天涯海角'等石刻",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Tianya%20Haijiao%2C%20Sanya%2C%20China&sign=be3b0f2e132a165c5d901d0ea1d7bbdd",
      location: "三亚市天涯区天涯海角游览区",
      hasTicket: true,
      ticketPrice: "81元",
      recommendation: "天涯海角是三亚的标志性景点，有'天涯海角'等石刻，是三亚最受欢迎的旅游景点之一。"
    },
    {
      id: 1505,
      name: "大东海",
      description: "三亚市区内的海湾，交通便利",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dadonghai%20Bay%2C%20Sanya%2C%20China&sign=93b69c277f6196a306c309aa0fd8c968",
      location: "三亚市吉阳区大东海旅游区",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "大东海是三亚市区内的海湾，交通便利，这里沙滩宽阔，海水清澈，是三亚市民和游客休闲娱乐的好去处。"
    },
    {
      id: 1506,
      name: "呀诺达热带雨林",
      description: "三亚著名的热带雨林景区",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Yanoda%20Tropical%20Rainforest%2C%20Sanya%2C%20China&sign=b5ee5104ef70ebca56a882833a0d9456",
      location: "三亚市保亭黎族苗族自治县三道镇呀诺达雨林文化旅游区",
      hasTicket: true,
      ticketPrice: "168元",
      recommendation: "呀诺达热带雨林是三亚著名的热带雨林景区，这里有丰富的热带植物和独特的雨林景观，是了解热带雨林生态系统的好去处。"
    }
  ],
  16: [ // 丽江
    {
      id: 1601,
      name: "丽江古城",
      description: "世界文化遗产，中国历史文化名城",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lijiang%20Old%20Town%2C%20China&sign=16effc9eaa255e676509de4e4e91da0d",
      location: "丽江市古城区大研古镇",
      hasTicket: false,
      ticketPrice: "免费（需古城维护费80元）",
      recommendation: "丽江古城是世界文化遗产，中国历史文化名城，这里保存了大量纳西族风格的建筑，有很多特色小店、咖啡馆和酒吧。"
    },
    {
      id: 1602,
      name: "玉龙雪山",
      description: "丽江著名的雪山景区，纳西族的神山",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Jade%20Dragon%20Snow%20Mountain%2C%20Lijiang%2C%20China&sign=af0b238964ce887503e5a908059be09d",
      location: "丽江市玉龙纳西族自治县玉龙雪山景区",
      hasTicket: true,
      ticketPrice: "100元（大索道120元）",
      recommendation: "玉龙雪山是丽江著名的雪山景区，纳西族的神山，这里有壮观的雪山景观和丰富的高山植被，是丽江最著名的自然景观。"
    },
    {
      id: 1603,
      name: "束河古镇",
      description: "丽江古城的重要组成部分，比大研古镇更安静",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shuhe%20Ancient%20Town%2C%20Lijiang%2C%20China&sign=c27c9f102ad9df38bed6d8b75c052dd8",
      location: "丽江市古城区束河古镇",
      hasTicket: false,
      ticketPrice: "免费（需古城维护费80元）",
      recommendation: "束河古镇是丽江古城的重要组成部分，比大研古镇更安静，这里保存了大量纳西族风格的建筑，环境清幽。"
    },
    {
      id: 1604,
      name: "蓝月谷",
      description: "玉龙雪山脚下的美丽山谷，湖水湛蓝如宝石",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Blue%20Moon%20Valley%2C%20Lijiang%2C%20China&sign=0e8c3bb904e160ed400f7daa74e51026",
      location: "丽江市玉龙纳西族自治县玉龙雪山景区内",
      hasTicket: false,
      ticketPrice: "免费（需购买玉龙雪山门票）",
      recommendation: "蓝月谷是玉龙雪山脚下的美丽山谷，湖水湛蓝如宝石，是丽江最美丽的自然景观之一。"
    },
    {
      id: 1605,
      name: "泸沽湖",
      description: "被誉为'高原明珠'，摩梭人聚居地",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lugu%20Lake%2C%20Lijiang%2C%20China&sign=72a1bb6ebfb2f0aa6275d6f1b05f26cf",
      location: "丽江市宁蒗彝族自治县泸沽湖镇",
      hasTicket: true,
      ticketPrice: "100元",
      recommendation: "泸沽湖被誉为'高原明珠'，是摩梭人聚居地，这里湖水清澈，风景秀丽，是丽江著名的旅游景点。"
    },
    {
      id: 1606,
      name: "木府",
      description: "丽江木氏土司的府邸，有'小故宫'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Mufu%20Palace%2C%20Lijiang%2C%20China&sign=333cbb8857d497f5d6152f2e4fd15f8a",
      location: "丽江市古城区大研古镇关义街光院巷49号",
      hasTicket: true,
      ticketPrice: "40元",
      recommendation: "木府是丽江木氏土司的府邸，有'小故宫'之称，这里保存了大量明清时期的建筑和文物，是了解丽江历史文化的重要窗口。"
    }
  ],
  17: [ // 大理
    {
      id: 1701,
      name: "洱海",
      description: "大理的标志性景点，高原明珠",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Erhai%20Lake%2C%20Dali%2C%20China&sign=80a12ec65258d361fafd9c36e1bf7993",
      location: "大理白族自治州大理市洱海",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "洱海是大理的标志性景点，高原明珠，这里湖水清澈，风景秀丽，环湖骑行是体验洱海美景的最佳方式。"
    },
    {
      id: 1702,
      name: "大理古城",
      description: "大理的历史文化名城，保存了大量白族风格的建筑",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dali%20Old%20Town%2C%20China&sign=1d06c29608acf8ea26e5fafcd0e19f30",
      location: "大理白族自治州大理市一塔路42号",
      hasTicket: false,
      ticketPrice: "免费（需古城维护费30元）",
      recommendation: "大理古城是大理的历史文化名城，保存了大量白族风格的建筑，有很多特色小店、咖啡馆和酒吧，是大理最受欢迎的旅游景点之一。"
    },
    {
      id: 1703,
      name: "崇圣寺三塔",
      description: "大理的标志性建筑，云南古代佛教建筑的代表作",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Three%20Pagodas%2C%20Dali%2C%20China&sign=ec5e1002a00fe04fa39a0f8a56fc4365",
      location: "大理白族自治州大理市崇圣寺三塔文化旅游区",
      hasTicket: true,
      ticketPrice: "75元",
      recommendation: "崇圣寺三塔是大理的标志性建筑，云南古代佛教建筑的代表作，是大理最重要的文化遗产之一。"
    },
    {
      id: 1704,
      name: "双廊古镇",
      description: "洱海边上的美丽小镇，有'苍海风光第一镇'之称",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shuanglang%20Ancient%20Town%2C%20Dali%2C%20China&sign=8ec70d35dd7bee960c363aab28d6237a",
      location: "大理白族自治州大理市双廊镇",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "双廊古镇是洱海边上的美丽小镇，有'苍海风光第一镇'之称，这里可以欣赏到美丽的洱海风光，有很多特色民宿和咖啡馆。"
    },
    {
      id: 1705,
      name: "苍山",
      description: "大理著名的山脉，与洱海共同构成大理的标志性景观",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Mount%20Cangshan%2C%20Dali%2C%20China&sign=62290b6af4765dd16d8f00c940e9db7b",
      location: "大理白族自治州大理市苍山",
      hasTicket: true,
      ticketPrice: "40元（索道另收费）",
      recommendation: "苍山是大理著名的山脉，与洱海共同构成大理的标志性景观，山上有丰富的植被和众多的溪流瀑布，是大理著名的自然景观。"
    },
    {
      id: 1706,
      name: "喜洲古镇",
      description: "大理白族文化的重要发源地之一",
      imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xizhou%20Ancient%20Town%2C%20Dali%2C%20China&sign=273072cc38d0208773ea422a93fb8f5a",
      location: "大理白族自治州大理市喜洲镇",
      hasTicket: false,
      ticketPrice: "免费",
      recommendation: "喜洲古镇是大理白族文化的重要发源地之一，这里保存了大量白族传统建筑，有很多白族特色小吃和手工艺品店。"
    }
  ]
}