// 城市数据模型
export interface City {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

// 真实的17个热门旅游城市数据
export const cities: City[] = [
  {
    id: 1,
    name: "北京",
    description: "中国的首都，拥有3000多年的建城史和800多年的建都史，是世界著名的历史文化名城和国际化大都市",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Beijing%2C%20China%2C%20the%20Forbidden%20City%2C%20traditional%20architecture&sign=f14885928e8273a9110b07fa6a445b04"
  },
  {
    id: 2,
    name: "上海",
    description: "中国的经济、金融、贸易和航运中心，拥有深厚的近代城市文化底蕴和众多历史古迹，是中国最国际化的大都市之一",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shanghai%2C%20China%2C%20skyline%2C%20the%20Bund&sign=05745fc669d8358c273016f1cc45fac3"
  },
  {
    id: 3,
    name: "广州",
    description: "广东省省会，别称羊城、花城，是中国南方历史文化名城，海上丝绸之路的起点之一，有2200多年的建城历史",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Guangzhou%2C%20China%2C%20city%20view%2C%20traditional%20Cantonese%20architecture&sign=64035fe6a9d8bae77282f1d34486f192"
  },
  {
    id: 4,
    name: "深圳",
    description: "中国改革开放的窗口和新兴移民城市，已发展成为具有全球影响力的国际化大都市和科技创新中心",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Shenzhen%2C%20China%2C%20Shenzhen%20Bay%20CBD%2C%20modern%20skyscrapers&sign=5e75854a5e9ccef15bf68f70ace68210"
  },
  {
    id: 5,
    name: "成都",
    description: "四川省省会，别称蓉城、锦城，享有'天府之国'的美誉，是古蜀文明发祥地，中国十大古都之一",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Chengdu%2C%20China%2C%20Wide%20and%20Narrow%20Alley%2C%20traditional%20architecture&sign=39243d4507d552a6eb2455a37d886976"
  },
  {
    id: 6,
    name: "杭州",
    description: "浙江省省会，古称临安、钱塘，因风景秀丽，素有人间天堂的美誉，是中国七大古都之一",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Hangzhou%2C%20China%2C%20West%20Lake%2C%20Leifeng%20Pagoda&sign=602546bfde0218c104f359f5328b6617"
  },
  {
    id: 7,
    name: "西安",
    description: "陕西省省会，古称长安、镐京，是中华文明和中华民族重要发祥地之一，先后有13个王朝在此建都",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xi%27an%2C%20China%2C%20Terracotta%20Army%2C%20Qin%20Shi%20Huang%20Mausoleum&sign=a134c43346169171e02f473a3a76dfba"
  },
  {
    id: 8,
    name: "南京",
    description: "江苏省省会，古称金陵、建康，是中国四大古都之一，有'六朝古都'、'十朝都会'之称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Nanjing%2C%20China%2C%20Confucius%20Temple%2C%20Qinhuai%20River&sign=501b297e4266f56980a9355f89a63476"
  },
  {
    id: 9,
    name: "武汉",
    description: "湖北省省会，别称江城，是中国中部地区的中心城市，长江经济带核心城市，有'九省通衢'之称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Wuhan%2C%20China%2C%20Yellow%20Crane%20Tower%2C%20Yangtze%20River&sign=24e5f02a180eef40d7c6655810209bf5"
  },
  {
    id: 10,
    name: "重庆",
    description: "中国四大直辖市之一，别称山城、雾都，是巴渝文化的发祥地，有'火锅之都'的美誉",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Chongqing%2C%20China%2C%20night%20view%2C%20Chaotianmen%20Wharf&sign=f26684c1ac33fcb4ab5fd86618b45213"
  },
  {
    id: 11,
    name: "青岛",
    description: "山东省地级市，别称琴岛、岛城，是中国重要的沿海开放城市和滨海度假旅游城市，有'啤酒之都'的美誉",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Qingdao%2C%20China%2C%20May%20Fourth%20Square%2C%20coastal%20city&sign=85978d354bbf5de8388958478d554c5b"
  },
  {
    id: 12,
    name: "厦门",
    description: "福建省副省级市，别称鹭岛，是中国东南沿海重要的中心城市、港口及风景旅游城市",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Xiamen%2C%20China%2C%20Gulangyu%20Island%2C%20seaside%20view&sign=9ef599f1604ece985eca99e18b461ec3"
  },
  {
    id: 13,
    name: "苏州",
    description: "江苏省地级市，古称吴、姑苏，有'人间天堂'的美誉，以其精美的古典园林和江南水乡风光著称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Suzhou%2C%20China%2C%20Humble%20Administrator%27s%20Garden%2C%20classical%20garden&sign=8bfd41ba6de7f26974a0534c3c681a4a"
  },
  {
    id: 14,
    name: "长沙",
    description: "湖南省省会，别称星城，是首批国家历史文化名城，有'屈贾之乡'、'楚汉名城'、'潇湘洙泗'之称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Changsha%2C%20China%2C%20Orange%20Island%2C%20Yuelu%20Mountain&sign=eb29b80f7d9728acac45cd190f7fb6d9"
  },
  {
    id: 15,
    name: "三亚",
    description: "海南省地级市，别称鹿城，是具有热带海滨风景特色的国际旅游城市，有'东方夏威夷'之称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Sanya%2C%20China%2C%20Yalong%20Bay%2C%20tropical%20beach&sign=67a6850bf3848b831f10fd46e6ca2f23"
  },
  {
    id: 16,
    name: "丽江",
    description: "云南省地级市，是国际知名旅游城市，世界文化遗产丽江古城所在地，拥有独特的纳西族文化",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Lijiang%2C%20China%2C%20Old%20Town%2C%20ancient%20streets&sign=154f65a8c3fb55500186f6b440207e2c"
  },
  {
    id: 17,
    name: "大理",
    description: "云南省大理白族自治州首府，是古代南诏国和大理国的都城，以'风花雪月'四大景观著称",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Dali%2C%20China%2C%20Erhai%20Lake%2C%20Three%20Pagodas&sign=51aac79b21f463e3f57ed9c59da067b2"
  }
]