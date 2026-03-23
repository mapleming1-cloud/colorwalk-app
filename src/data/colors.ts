export interface DetailedColor {
  id: string;
  color: string;
  name: string;
  hex: string;
  noteCount: number;
  description: string;
  imageKeywords: string[];
  mood: string[];
}

export interface ColorCategory {
  id: string;
  name: string;
  nameEn: string;
  hex: string;
  description: string;
  example: string;
}

export const colorCategories: ColorCategory[] = [
  {
    id: 'red',
    name: '红色系',
    nameEn: 'Red',
    hex: '#FF0000',
    description: '热情、喜庆、活力',
    example: '国旗、玫瑰、红包',
  },
  {
    id: 'orange',
    name: '橙色系',
    nameEn: 'Orange',
    hex: '#FFA500',
    description: '温暖、活力、丰收',
    example: '橙子、夕阳、南瓜',
  },
  {
    id: 'yellow',
    name: '黄色系',
    nameEn: 'Yellow',
    hex: '#FFFF00',
    description: '阳光、希望、明亮',
    example: '向日葵、香蕉、柠檬',
  },
  {
    id: 'green',
    name: '绿色系',
    nameEn: 'Green',
    hex: '#00FF00',
    description: '自然、清新、希望',
    example: '草地、树叶、翡翠',
  },
  {
    id: 'blue',
    name: '蓝色系',
    nameEn: 'Blue',
    hex: '#0000FF',
    description: '自由、宁静、宽广',
    example: '天空、大海、牛仔裤',
  },
  {
    id: 'purple',
    name: '紫色系',
    nameEn: 'Purple',
    hex: '#800080',
    description: '优雅、神秘、高贵',
    example: '葡萄、薰衣草、紫罗兰',
  },
  {
    id: 'pink',
    name: '粉色系',
    nameEn: 'Pink',
    hex: '#FF69B4',
    description: '温柔、浪漫、可爱',
    example: '樱花、桃花、少女心',
  },
  {
    id: 'black',
    name: '黑色系',
    nameEn: 'Black',
    hex: '#000000',
    description: '沉稳、简约、经典',
    example: '夜空、黑发、墨水',
  },
  {
    id: 'white',
    name: '白色系',
    nameEn: 'White',
    hex: '#FFFFFF',
    description: '纯净、简洁、明亮',
    example: '雪花、云朵、纸',
  },
  {
    id: 'gray',
    name: '灰色系',
    nameEn: 'Gray',
    hex: '#808080',
    description: '中性、沉稳、高级',
    example: '石头、雾气、银器',
  },
  {
    id: 'brown',
    name: '棕色系',
    nameEn: 'Brown',
    hex: '#A52A2A',
    description: '自然、温暖、踏实',
    example: '咖啡、巧克力、大地',
  },
  {
    id: 'gold',
    name: '金色系',
    nameEn: 'Gold',
    hex: '#FFD700',
    description: '闪耀、尊贵、温暖',
    example: '阳光、黄金、秋叶',
  },
];

export const detailedColors: DetailedColor[] = [
  // 红色系
  {
    id: 'red-1',
    color: '#ff0000',
    name: '正红色',
    hex: '#FF0000',
    noteCount: 42,
    description: '最纯正的红色,像中国国旗和春联的颜色,充满热情与喜庆。',
    imageKeywords: ['国旗', '春联', '红灯笼', '红裙子'],
    mood: ['热情', '喜庆', '活力', '勇敢']
  },
  {
    id: 'red-2',
    color: '#dc143c',
    name: '绯红色',
    hex: '#DC143C',
    noteCount: 38,
    description: '比正红稍深的颜色,像成熟的红酒和玫瑰花瓣,优雅而浪漫。',
    imageKeywords: ['红酒', '红玫瑰', '晚霞', '红唇'],
    mood: ['优雅', '浪漫', '神秘', '深沉']
  },
  {
    id: 'red-3',
    color: '#ff6347',
    name: '番茄红',
    hex: '#FF6347',
    noteCount: 31,
    description: '像新鲜番茄一样鲜亮的红色,温暖而充满活力。',
    imageKeywords: ['番茄', '红苹果', '草莓', '辣椒'],
    mood: ['活力', '温暖', '新鲜', '积极']
  },
  {
    id: 'red-4',
    color: '#8b0000',
    name: '深红色',
    hex: '#8B0000',
    noteCount: 25,
    description: '深沉的红色,像古建筑的红砖墙和深秋的枫叶,沉稳而古典。',
    imageKeywords: ['红砖墙', '深秋枫叶', '红酒', '红木'],
    mood: ['沉稳', '古典', '厚重', '温暖']
  },
  {
    id: 'red-5',
    color: '#ff4040',
    name: '粉红色',
    hex: '#FF4040',
    noteCount: 35,
    description: '柔和的红色,像桃花和樱花,温柔而可爱。',
    imageKeywords: ['桃花', '樱花', '粉嫩的花朵', '少女的裙子'],
    mood: ['温柔', '可爱', '浪漫', '甜美']
  },

  // 橙色系
  {
    id: 'orange-1',
    color: '#ffa500',
    name: '鲜橙色',
    hex: '#FFA500',
    noteCount: 35,
    description: '像新鲜橙子一样的颜色,明亮而温暖,充满活力。',
    imageKeywords: ['橙子', '橘子', '新鲜水果', '橙子汁'],
    mood: ['活力', '温暖', '明亮', '友好']
  },
  {
    id: 'orange-2',
    color: '#ff7f50',
    name: '珊瑚色',
    hex: '#FF7F50',
    noteCount: 32,
    description: '像海洋珊瑚一样的橙粉色,温柔而浪漫。',
    imageKeywords: ['珊瑚', '珊瑚礁', '晚霞', '橙粉色的花'],
    mood: ['温柔', '浪漫', '优雅', '柔和']
  },
  {
    id: 'orange-3',
    color: '#ff6b35',
    name: '橘红色',
    hex: '#FF6B35',
    noteCount: 28,
    description: '介于红色和橙色之间,像秋天的枫叶和落日,温暖而热烈。',
    imageKeywords: ['枫叶', '落日', '胡萝卜', '辣椒'],
    mood: ['温暖', '热烈', '活力', '热情']
  },
  {
    id: 'orange-4',
    color: '#daa520',
    name: '琥珀色',
    hex: '#DAA520',
    noteCount: 22,
    description: '像琥珀一样的橙黄色,温暖而有质感。',
    imageKeywords: ['琥珀', '蜂蜜', '秋叶', '金黄色光线'],
    mood: ['温暖', '质感', '柔和', '温馨']
  },

  // 黄色系
  {
    id: 'yellow-1',
    color: '#ffff00',
    name: '鲜黄色',
    hex: '#FFFF00',
    noteCount: 33,
    description: '像太阳和柠檬一样明亮的黄色,充满希望和活力。',
    imageKeywords: ['向日葵', '柠檬', '香蕉', '阳光'],
    mood: ['阳光', '希望', '活力', '快乐']
  },
  {
    id: 'yellow-2',
    color: '#ffd700',
    name: '金黄色',
    hex: '#FFD700',
    noteCount: 40,
    description: '像黄金和麦田一样的黄色,闪耀而温暖。',
    imageKeywords: ['黄金', '麦田', '秋日阳光', '金箔'],
    mood: ['闪耀', '温暖', '尊贵', '富贵']
  },
  {
    id: 'yellow-3',
    color: '#f0e68c',
    name: '卡其色',
    hex: '#F0E68C',
    noteCount: 18,
    description: '柔和的黄褐色,像卡其裤和秋天的草地,舒适而自然。',
    imageKeywords: ['卡其裤', '秋草', '黄褐色外套', '沙地'],
    mood: ['舒适', '自然', '柔和', '低调']
  },
  {
    id: 'yellow-4',
    color: '#fafad2',
    name: '淡黄色',
    hex: '#FAFAD2',
    noteCount: 15,
    description: '像初春的晨光和淡黄的花朵,清新而宁静。',
    imageKeywords: ['淡黄色花朵', '晨光', '淡黄绸缎', '小鸡'],
    mood: ['清新', '宁静', '温柔', '淡雅']
  },

  // 绿色系
  {
    id: 'green-1',
    color: '#00ff00',
    name: '鲜绿色',
    hex: '#00FF00',
    noteCount: 38,
    description: '像春天草地一样的绿色,充满生机和希望。',
    imageKeywords: ['草地', '树叶', '嫩芽', '绿色蔬菜'],
    mood: ['生机', '希望', '清新', '活力']
  },
  {
    id: 'green-2',
    color: '#32cd32',
    name: '草绿色',
    hex: '#32CD32',
    noteCount: 42,
    description: '像新鲜草坪一样的绿色,清新自然。',
    imageKeywords: ['草坪', '青草', '绿苹果', '薄荷叶'],
    mood: ['清新', '自然', '生机', '清爽']
  },
  {
    id: 'green-3',
    color: '#98fb98',
    name: '淡绿色',
    hex: '#98FB98',
    noteCount: 35,
    description: '像嫩叶一样的浅绿色,温柔而清新。',
    imageKeywords: ['嫩叶', '浅绿色花朵', '薄荷', '春天的新绿'],
    mood: ['温柔', '清新', '宁静', '柔和']
  },
  {
    id: 'green-4',
    color: '#008000',
    name: '深绿色',
    hex: '#008000',
    noteCount: 45,
    description: '像森林一样的绿色,沉稳而充满生命力。',
    imageKeywords: ['森林', '深绿树叶', '翡翠', '绿宝石'],
    mood: ['沉稳', '生命力', '安宁', '稳重']
  },
  {
    id: 'green-5',
    color: '#556b2f',
    name: '橄榄绿',
    hex: '#556B2F',
    noteCount: 27,
    description: '像橄榄一样的黄绿色,自然而有质感。',
    imageKeywords: ['橄榄', '橄榄绿外套', '军绿色', '秋叶'],
    mood: ['自然', '质感', '低调', '稳重']
  },

  // 蓝色系
  {
    id: 'blue-1',
    color: '#87ceeb',
    name: '天蓝色',
    hex: '#87CEEB',
    noteCount: 55,
    description: '像晴朗天空一样的蓝色,开阔而自由。',
    imageKeywords: ['蓝天', '天空', '云朵', '晴空'],
    mood: ['开阔', '自由', '宁静', '轻松']
  },
  {
    id: 'blue-2',
    color: '#4169e1',
    name: '宝石蓝',
    hex: '#4169E1',
    noteCount: 48,
    description: '像蓝宝石一样深邃的蓝色,优雅而尊贵。',
    imageKeywords: ['蓝宝石', '深蓝宝石', '蓝色水晶', '海洋'],
    mood: ['优雅', '尊贵', '深邃', '高贵']
  },
  {
    id: 'blue-3',
    color: '#1e90ff',
    name: '海蓝色',
    hex: '#1E90FF',
    noteCount: 42,
    description: '像清澈海水一样的蓝色,清爽而广阔。',
    imageKeywords: ['海水', '蓝色海洋', '海滩', '蓝色玻璃'],
    mood: ['清爽', '广阔', '自由', '清新']
  },
  {
    id: 'blue-4',
    color: '#00008b',
    name: '深蓝色',
    hex: '#00008B',
    noteCount: 38,
    description: '像深夜海洋一样的蓝色,深邃而神秘。',
    imageKeywords: ['深海', '夜空', '深蓝宝石', '午夜'],
    mood: ['深邃', '神秘', '沉稳', '宁静']
  },
  {
    id: 'blue-5',
    color: '#4682b4',
    name: '钢蓝色',
    hex: '#4682B4',
    noteCount: 35,
    description: '像钢铁一样的蓝灰色,沉稳而专业。',
    imageKeywords: ['钢铁', '建筑', '钢蓝色西装', '金属'],
    mood: ['沉稳', '专业', '稳重', '可靠']
  },

  // 紫色系
  {
    id: 'purple-1',
    color: '#9370db',
    name: '薰衣草紫',
    hex: '#9370DB',
    noteCount: 40,
    description: '像薰衣草花田一样的紫色,浪漫而优雅。',
    imageKeywords: ['薰衣草', '紫色花田', '紫水晶', '淡紫色的花'],
    mood: ['浪漫', '优雅', '温柔', '宁静']
  },
  {
    id: 'purple-2',
    color: '#8a2be2',
    name: '蓝紫色',
    hex: '#8A2BE2',
    noteCount: 35,
    description: '像夜空星光一样的紫蓝色,神秘而深邃。',
    imageKeywords: ['紫色夜空', '蓝紫水晶', '紫罗兰', '紫色的星空'],
    mood: ['神秘', '深邃', '梦幻', '浪漫']
  },
  {
    id: 'purple-3',
    color: '#800080',
    name: '深紫色',
    hex: '#800080',
    noteCount: 45,
    description: '像葡萄一样的紫色,高贵而优雅。',
    imageKeywords: ['葡萄', '紫色衣服', '紫水晶', '紫色晚霞'],
    mood: ['高贵', '优雅', '神秘', '智慧']
  },
  {
    id: 'purple-4',
    color: '#e6e6fa',
    name: '淡紫色',
    hex: '#E6E6FA',
    noteCount: 30,
    description: '像丁香花一样的浅紫色,温柔而典雅。',
    imageKeywords: ['丁香花', '淡紫色云朵', '薰衣草色', '浅紫色的花'],
    mood: ['温柔', '典雅', '柔和', '优雅']
  },

  // 粉色系
  {
    id: 'pink-1',
    color: '#ffc0cb',
    name: '粉红色',
    hex: '#FFC0CB',
    noteCount: 50,
    description: '像樱花一样的粉色,温柔而甜美。',
    imageKeywords: ['樱花', '粉色花朵', '少女的裙子', '粉色气球'],
    mood: ['温柔', '甜美', '浪漫', '可爱']
  },
  {
    id: 'pink-2',
    color: '#ffb6c1',
    name: '浅粉色',
    hex: '#FFB6C1',
    noteCount: 35,
    description: '像桃花一样的浅粉色,清新而可爱。',
    imageKeywords: ['桃花', '粉色花瓣', '粉色的衣服', '少女心'],
    mood: ['清新', '可爱', '甜美', '温柔']
  },
  {
    id: 'pink-3',
    color: '#db7093',
    name: '玫瑰粉',
    hex: '#DB7093',
    noteCount: 38,
    description: '像玫瑰花瓣一样的粉色,优雅而浪漫。',
    imageKeywords: ['玫瑰花瓣', '粉色玫瑰花', '粉色的裙装', '温柔粉色'],
    mood: ['优雅', '浪漫', '温柔', '柔美']
  },
  {
    id: 'pink-4',
    color: '#ff69b4',
    name: '热粉色',
    hex: '#FF69B4',
    noteCount: 42,
    description: '鲜艳明亮的粉色,充满活力和热情。',
    imageKeywords: ['热粉色衣服', '鲜艳的粉色花朵', '粉色霓虹灯', '活力粉'],
    mood: ['活力', '热情', '活泼', '青春']
  },

  // 黑色系
  {
    id: 'black-1',
    color: '#000000',
    name: '纯黑色',
    hex: '#000000',
    noteCount: 50,
    description: '像夜空和墨水一样纯粹的黑色,沉稳而经典。',
    imageKeywords: ['夜空', '黑发', '墨水', '黑色衣服'],
    mood: ['沉稳', '经典', '简约', '神秘']
  },
  {
    id: 'black-2',
    color: '#1a1a1a',
    name: '深灰色',
    hex: '#1A1A1A',
    noteCount: 25,
    description: '像深色石板一样的灰黑色,沉稳而有质感。',
    imageKeywords: ['石板', '深色西装', '炭黑色', '深灰'],
    mood: ['沉稳', '质感', '低调', '专业']
  },

  // 白色系
  {
    id: 'white-1',
    color: '#ffffff',
    name: '纯白色',
    hex: '#FFFFFF',
    noteCount: 60,
    description: '像雪花和云朵一样纯净的白色,清新而明亮。',
    imageKeywords: ['雪花', '云朵', '白纸', '白色衣服'],
    mood: ['纯净', '清新', '明亮', '简洁']
  },
  {
    id: 'white-2',
    color: '#fafafa',
    name: '象牙白',
    hex: '#FAFAFA',
    noteCount: 35,
    description: '像象牙一样柔和的白色,温暖而优雅。',
    imageKeywords: ['象牙', '奶白色', '米白色', '柔和的白'],
    mood: ['温暖', '优雅', '柔和', '温和']
  },

  // 灰色系
  {
    id: 'gray-1',
    color: '#808080',
    name: '中性灰',
    hex: '#808080',
    noteCount: 28,
    description: '像石头和雾气一样的灰色,中性而沉稳。',
    imageKeywords: ['石头', '雾气', '灰色建筑', '中性色'],
    mood: ['中性', '沉稳', '平和', '低调']
  },
  {
    id: 'gray-2',
    color: '#d3d3d3',
    name: '浅灰色',
    hex: '#D3D3D3',
    noteCount: 25,
    description: '像晨雾一样的浅灰色,柔和而舒适。',
    imageKeywords: ['晨雾', '浅灰云', '银灰色', '柔和灰'],
    mood: ['柔和', '舒适', '宁静', '温和']
  },

  // 棕色系
  {
    id: 'brown-1',
    color: '#a52a2a',
    name: '咖啡色',
    hex: '#A52A2A',
    noteCount: 22,
    description: '像咖啡一样的棕色,温暖而舒适。',
    imageKeywords: ['咖啡', '咖啡豆', '棕色外套', '温暖的棕色'],
    mood: ['温暖', '舒适', '踏实', '自然']
  },
  {
    id: 'brown-2',
    color: '#d2691e',
    name: '巧克力色',
    hex: '#D2691E',
    noteCount: 25,
    description: '像巧克力一样的深棕色,甜蜜而温暖。',
    imageKeywords: ['巧克力', '棕色糖果', '深棕色', '甜美的棕色'],
    mood: ['甜蜜', '温暖', '舒适', '满足']
  },
  {
    id: 'brown-3',
    color: '#f4a460',
    name: '沙褐色',
    hex: '#F4A460',
    noteCount: 20,
    description: '像沙滩一样的棕褐色,自然而放松。',
    imageKeywords: ['沙滩', '沙地', '棕褐色皮肤', '自然棕色'],
    mood: ['自然', '放松', '舒适', '温和']
  },
  {
    id: 'brown-4',
    color: '#deb887',
    name: '卡其色',
    hex: '#DEB887',
    noteCount: 35,
    description: '像卡其裤一样的浅棕褐色,经典而百搭。',
    imageKeywords: ['卡其裤', '卡其色外套', '浅棕色', '经典棕色'],
    mood: ['经典', '百搭', '低调', '舒适']
  },

  // 金色系
  {
    id: 'gold-1',
    color: '#ffd700',
    name: '金黄色',
    hex: '#FFD700',
    noteCount: 35,
    description: '像黄金和秋叶一样的金色,闪耀而温暖。',
    imageKeywords: ['黄金', '秋叶', '金箔', '金色阳光'],
    mood: ['闪耀', '温暖', '富贵', '温暖']
  },
  {
    id: 'gold-2',
    color: '#c5a059',
    name: '玫瑰金',
    hex: '#C5A059',
    noteCount: 28,
    description: '像玫瑰金饰品一样的粉金色,优雅而时尚。',
    imageKeywords: ['玫瑰金饰品', '金色首饰', '粉金色', '时尚金色'],
    mood: ['优雅', '时尚', '美丽', '高贵']
  },
  {
    id: 'gold-3',
    color: '#daa520',
    name: '琥珀色',
    hex: '#DAA520',
    noteCount: 22,
    description: '像琥珀一样的深金黄色,温暖而有质感。',
    imageKeywords: ['琥珀', '蜂蜜', '深金黄色', '质感金色'],
    mood: ['温暖', '质感', '柔和', '温馨']
  },
];
