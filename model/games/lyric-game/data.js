// 游戏数据 - 李煜的10首诗词
const gameData = [
    {
        id: 1,
        title: "虞美人・春花秋月何时了",
        content: "春花秋月何时了，往事知多少。小楼昨夜又东风，故国不堪回首月明中。雕栏玉砌应犹在，只是朱颜改。问君能有几多愁，恰似一江春水向东流。",
        blanks: [3, 11, 15, 23, 27, 31, 35, 39]
    },
    {
        id: 2,
        title: "浪淘沙令・帘外雨潺潺",
        content: "帘外雨潺潺，春意阑珊。罗衾不耐五更寒。梦里不知身是客，一晌贪欢。独自莫凭栏，无限江山，别时容易见时难。流水落花春去也，天上人间。",
        blanks: [3, 7, 15, 19, 23, 27, 31, 39]
    },
    {
        id: 3,
        title: "相见欢・无言独上西楼",
        content: "无言独上西楼，月如钩。寂寞梧桐深院锁清秋。剪不断，理还乱，是离愁。别是一般滋味在心头。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 4,
        title: "相见欢・林花谢了春红",
        content: "林花谢了春红，太匆匆。无奈朝来寒雨晚来风。胭脂泪，相留醉，几时重。自是人生长恨水长东。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 5,
        title: "破阵子・四十年来家国",
        content: "四十年来家国，三千里地山河。凤阁龙楼连霄汉，玉树琼枝作烟萝，几曾识干戈？一旦归为臣虏，沈腰潘鬓消磨。最是仓皇辞庙日，教坊犹奏别离歌，垂泪对宫娥。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 35]
    },
    {
        id: 6,
        title: "清平乐・别来春半",
        content: "别来春半，触目柔肠断。砌下落梅如雪乱，拂了一身还满。雁来音信无凭，路遥归梦难成。离恨恰如春草，更行更远还生。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 7,
        title: "望江南・多少恨",
        content: "多少恨，昨夜梦魂中。还似旧时游上苑，车如流水马如龙。花月正春风。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 8,
        title: "菩萨蛮・花明月暗笼轻雾",
        content: "花明月暗笼轻雾，今宵好向郎边去。刬袜步香阶，手提金缕鞋。画堂南畔见，一向偎人颤。奴为出来难，教君恣意怜。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 9,
        title: "渔父・浪花有意千里雪",
        content: "浪花有意千里雪，桃花无言一队春。一壶酒，一竿身，快活如侬有几人。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    },
    {
        id: 10,
        title: "长相思・一重山",
        content: "一重山，两重山。山远天高烟水寒，相思枫叶丹。菊花开，菊花残。塞雁高飞人未还，一帘风月闲。",
        blanks: [3, 7, 11, 15, 19, 23, 27, 31]
    }
];

// 获取指定关卡的数据
export function getLevelData(level) {
    return gameData[level - 1] || null;
}

// 获取所有关卡的数据
export function getAllLevelData() {
    return gameData;
}

// 检查关卡是否解锁
export function isLevelUnlocked(level) {
    if (level === 1) return true;
    const stars = localStorage.getItem(`level_${level - 1}_stars`) || 0;
    return parseInt(stars) === 3;
}

// 保存关卡评分
export function saveLevelScore(level, stars) {
    localStorage.setItem(`level_${level}_stars`, stars);
}

// 获取关卡评分
export function getLevelScore(level) {
    return parseInt(localStorage.getItem(`level_${level}_stars`) || 0);
}