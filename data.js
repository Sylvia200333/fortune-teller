// ==========================================
// 1. 基础工具函数
// ==========================================

// 从数组中随机抽取一项的工具
function getRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}


// ==========================================
// 2. 核心文案数据库
// ==========================================

const fortuneDatabase = {
    // 风格配置矩阵
    styles: {
        normal: {
            name: "普通版",
            prefixes: [
                "今日星象指引：", 
                "为你揭晓今日运程：", 
                "结合黄历，你的今日运势是："
            ],
            wrapYi: [
                (item) => `今日非常适合${item}，顺应天时，事半功倍。`,
                (item) => `不妨多尝试${item}，会有意想不到的好运。`,
                (item) => `宜${item}，保持平常心就好。`,
                (item) => `行动起来去${item}吧，今天是个好日子。`
            ],
            wrapJi: [
                (item) => `今日最好避开${item}，保持低调。`,
                (item) => `切勿勉强去${item}，以免横生枝节。`,
                (item) => `暂不宜${item}，建议另择吉日。`,
                (item) => `忌${item}，多加小心为上。`
            ]
        },
        cold: {
            name: "高冷版",
            prefixes: [
                "看一眼就行了：", 
                "别烦，就说一次：", 
                "你的破事："
            ],
            wrapYi: [
                (item) => `去${item}。别磨叽。`,
                (item) => `今天就该${item}，懂？`,
                (item) => `${item}。废话少说。`,
                (item) => `想活得舒坦点，今天就去${item}。`
            ],
            wrapJi: [
                (item) => `敢${item}你就死定了。`,
                (item) => `离${item}远点。烦。`,
                (item) => `别去${item}，没眼看。`,
                (item) => `${item}？你试试看后果。`
            ]
        },
        simp: {
            name: "舔狗版",
            prefixes: [
                "宝，我连夜为你算的：", 
                "全世界最好的宝，今天听我的：", 
                "只要你开心，今天就是好日子："
            ],
            wrapYi: [
                (item) => `宝你去${item}吧，我会在旁边乖乖给你递水！`,
                (item) => `如果你去${item}，那一定是你今天最迷人的时候！`,
                (item) => `太棒了！今天去${item}的话，连风都是爱你的形状！`,
                (item) => `想去${item}吗？我去给你清场！`
            ],
            wrapJi: [
                (item) => `宝，咱今天千万别去${item}，万一累着了我会心痛死的！`,
                (item) => `答应我，别去${item}好吗？我不允许你受一点点委屈！`,
                (item) => `就算全世界逼你${item}，我也会为你挡在前面的！`,
                (item) => `今天如果去${item}，那不仅伤你的身，更伤我的心啊宝！`
            ]
        },
        grumpy: {
            name: "暴躁版",
            prefixes: [
                "聋了吗？听好：", 
                "最后警告你一次：", 
                "大清早烦什么烦："
            ],
            wrapYi: [
                (item) => `滚去${item}，少在这碍眼！`,
                (item) => `老子让你去${item}就去！哪那么多废话！`,
                (item) => `还不快去${item}？等我请你吗？`,
                (item) => `今天唯独${item}能让你少挨点骂，赶紧的！`
            ],
            wrapJi: [
                (item) => `你敢${item}头给你拧下来！`,
                (item) => `脑子进水了才去${item}！`,
                (item) => `谁让你${item}的？找抽是不是？`,
                (item) => `作死就去${item}，别怪老子没提醒你！`
            ]
        },
        abstract: {
            name: "抽象版",
            prefixes: [
                "家人们谁懂啊：", 
                "尊嘟假嘟，今天的buff是：", 
                "一眼顶真，鉴定为："
            ],
            wrapYi: [
                (item) => `去${item}，这口泼天的富贵你必须接住！`,
                (item) => `狠狠地${item}，直接拿捏住了老铁！`,
                (item) => `开局一个${item}，剩下全靠C！`,
                (item) => `答应我，去${item}，做精神吉吉国王！`
            ],
            wrapJi: [
                (item) => `去${item}？小丑竟是我自己🤡`,
                (item) => `这要是去${item}，多少有点汗流浃背了。`,
                (item) => `避雷${item}，纯纯的大无语事件。`,
                (item) => `退退退！千万别${item}，直接裂开！`
            ]
        }
    }
};


// ==========================================
// 3. 核心处理逻辑
// ==========================================

// 接收风格、宜的事项、忌的事项，输出最终文案
function generateFortuneText(styleKey, yiItem, jiItem) {
    // 校验风格是否存在，不存在则默认用普通版
    if (!fortuneDatabase.styles[styleKey]) {
        styleKey = 'normal';
    }

    const styleData = fortuneDatabase.styles[styleKey];
    
    // 随机抽取前缀、宜的模版、忌的模版
    const prefix = getRandom(styleData.prefixes);
    const yiTemplate = getRandom(styleData.wrapYi);
    const jiTemplate = getRandom(styleData.wrapJi);
    
    // 把词填进模版里，返回最终结果对象
    return {
        prefixText: prefix,
        yiText: yiTemplate(yiItem),
        jiText: jiTemplate(jiItem)
    };
}
