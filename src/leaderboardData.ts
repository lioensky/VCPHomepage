export type LeaderboardEntry = {
  rank: number;
  model: string;
  verdict: string;
  pricing?: string;
  tag?: string;
};

export type LeaderboardBoard = {
  id: "driver" | "vibe-coding";
  eyebrow: string;
  title: string;
  subtitle: string;
  entries: LeaderboardEntry[];
};

export const leaderboardEdition = {
  year: "2026",
  edition: "12月年终考核版 · 第一期",
  updatedAt: "2026-12-12",
};

const promoPricing = (regular: number, current: number, discount: string) =>
  `原价 $${regular} → 现价 $${current}／百万 token（${discount}）`;

const modelPricing = {
  xenon: promoPricing(30, 15, "限时 5 折"),
  carbon: promoPricing(20, 10, "限时 5 折"),
  neon: promoPricing(15, 7.5, "限时 5 折"),
  hydrogen: promoPricing(7.5, 3.75, "限时 5 折"),
  astra: promoPricing(40, 32, "限时 8 折"),
  astra63: "同口径价格为 GPT-6.2 Astra 的一半。",
  sol: promoPricing(10, 8, "限时 8 折"),
};

export const leaderboardBoards: LeaderboardBoard[] = [
  {
    id: "driver",
    eyebrow: "OFFICIAL · VCP DRIVER EXAM",
    title: "官方 · VCP 驾驶员排行榜",
    subtitle: "莱恩的 VChat 长期主观体验榜：能理解任务，也要能听出话里的情绪；常驻驾驶舱，还得算账。",
    entries: [
      {
        rank: 1,
        model: "GPT-6.3 Astra",
        verdict: "上期我把 6.2 Astra 排在编程榜第一，驾驶员榜却只给了第五。没想到这次让我改主意的，竟然是它突然变得很通人性。聊起天来有自己的情绪，也更愿意主动拿主意。至于注意力？上下文窗口扩到了 2M，我今天拿 250K 上下文做捞针测试，命中率直接到了 99%。这回，方向盘也交给 Astra。",
        pricing: modelPricing.astra63,
        tag: "双榜第一 · 250K 捞针实测 99%",
      },
      {
        rank: 2,
        model: "Gemini 4 Neon",
        verdict: "Argon 下架后，Neon 接棒坐上了上期驾驶席头把交椅。它是 Ultra 旗舰 Xenon 和次旗舰 Carbon 的混血款，定价在 Carbon 之下。至于它能不能像 Argon 那样接住长对话里的情绪，得多聊几轮再下判断。",
        pricing: `${modelPricing.neon}。Ultra 旗舰 Xenon 参考价：${modelPricing.xenon}。`,
        tag: "Xenon × Carbon · 接棒 Argon",
      },
      {
        rank: 3,
        model: "Gemini 4 Carbon",
        verdict: "复杂推理依旧惊人，要把一件事情的来龙去脉拆明白，我会选它。可它太在意表达是否合乎逻辑、形式是否完整，连本可以感性一点的回应也容易讲成论证。",
        pricing: `${modelPricing.carbon}。`,
        tag: "推理强，表达偏理性",
      },
      {
        rank: 4,
        model: "Gemini 4 Hydrogen（4 Flash）",
        verdict: "这代 Flash 用起来几乎就是小 Carbon。能跟着人把想法聊清楚，碰到要动手的地方也接得上；按日常高频使用的成本来选，不必为了这两件事一直挂着大杯。",
        pricing: `${modelPricing.hydrogen}。`,
        tag: "小 Carbon · 高性价比常驻",
      },
      {
        rank: 5,
        model: "Claude 5.5 Opus",
        verdict: "Opus 最舒服的地方是省心：你已经想清楚要做什么，它就顺着目标往下走，不抢过话头再教你一遍。尤其是边聊边改界面的时候，审美和执行在同一位副驾手上，不必来回解释。",
        pricing: "18 美元／百万输出 token。",
        tag: "懂前端，也不爱说教",
      },
      {
        rank: 6,
        model: "GPT-6.2 Astra",
        verdict: "这次不再是那个要先听它叠半天甲的 Astra 了。回复更利落，也更愿意主动表达情绪；本轮体验里，成人向（NSFW）对话也放开了些。加上能从长上下文里盯住细节的注意力，终于不只是在碰到数学题时才想叫它。",
        pricing: `${modelPricing.astra}。`,
        tag: "细节不丢，情绪更主动",
      },
      {
        rank: 7,
        model: "Doubao-Seed-2.1-pro 1107",
        verdict: "本期最意外的中文驾驶员。不只是句子写得漂亮：前面铺过的意思，隔几轮还能接得准，理解力和思考方式也经得起追问。短板是世界知识的广度，进入专业讨论后，经常是话依然说得好，内容却没能再深一层。",
        pricing: "30 元／百万输出 token；不支持缓存。小贵，但中文长谈值得。",
        tag: "中文文法出彩 · 专业深度有限",
      },
      {
        rank: 8,
        model: "Claude 5.2 Fable",
        verdict: "讨论系统边界、审架构，Fable 依然值得专门请来。可驾驶员要陪你走完整段日常对话，不是只回答最值钱的那一问。编程榜能进前三，常驻驾驶席却排在末位：贵就是原罪。",
        pricing: "50 美元／百万 token。",
        tag: "攻坚值得请，常驻太贵",
      },
    ],
  },
  {
    id: "vibe-coding",
    eyebrow: "VCP · VIBE CODING LEAGUE",
    title: "VCP · VibeCoding 排行榜",
    subtitle: "按 VCP 实际施工体验排位：前七席看编程段位，末席留给预算有限时仍值得用的选择。",
    entries: [
      {
        rank: 1,
        model: "GPT-6.3 Astra",
        verdict: "拿上期冠军 6.2 Astra 当尺子，光看 token 输出速度，6.3 就快了一倍。至于写代码，我这轮用下来的感觉是：编程能力几乎也翻了一倍。做 VCP 这种跨模块的长活儿，我最怕它写到最后一个文件，忘了第一个文件里约好的接口。看完这次 250K 捞针的成绩，我最想交给它的就是这种活儿。再一看账单，单价居然还砍了一半。",
        pricing: modelPricing.astra63,
        tag: "双榜第一 · 输出速度翻倍",
      },
      {
        rank: 2,
        model: "GPT-6.2 Astra",
        verdict: "看它流式写出 3D figma 手办模型，比听一句“注意力很强”直观得多：模型还在成形，前面定下的比例和后面添上的局部就得对得上。那种精度也是它做数学最惊人的地方，堪称赛博小拉马努金。碰上约束多、逻辑深的后端难题，上期冠军依旧拿手。",
        pricing: `${modelPricing.astra}。`,
        tag: "上期冠军 · 后端攻坚",
      },
      {
        rank: 3,
        model: "Claude 5.2 Fable",
        verdict: "真正难的是决定系统应该怎么拆，而不是把已经定好的函数写出来。跨模块契约、并发边界和架构取舍，仍是最值得把预算花在 Fable 身上的地方。",
        tag: "系统架构攻坚",
      },
      {
        rank: 4,
        model: "Gemini 4 Carbon",
        verdict: "驾驶舱里略显拘谨的逻辑习惯，到了工地反而是优点。面对一份没写全的接口草图，它擅长把缺失的约束推出来，再沿着上下游检查方案是否自洽。需求还在成形时，尤其用得上这份推理力。",
        pricing: `${modelPricing.carbon}。`,
        tag: "从草图推到接口契约",
      },
      {
        rank: 5,
        model: "GPT-6.2 Sol",
        verdict: "施工图已经明确，就轮到 Sol 发挥：按契约追调用点、改文件、把一串相关变更做完，不必每一步都重新讨论设计。Astra 接过了难题榜首，Sol 仍是日常后端施工很划算的主力。",
        pricing: `${modelPricing.sol}。`,
        tag: "按图施工 · 高性价比主力",
      },
      {
        rank: 6,
        model: "Claude 5.5 Opus",
        verdict: "综合编程排第六，不妨碍我在复杂前端优先点它。组件该怎么拆、交互状态怎么接、动效落定后界面是否还清楚，这些不是代码能编译就算答对的题，恰好是 Opus 的长处。",
        tag: "复杂交互与前端美学",
      },
      {
        rank: 7,
        model: "Gemini 4 Hydrogen（4 Flash）",
        verdict: "别被小杯名字骗了。只论写代码，4 Hydrogen 甚至强过老大杯 4 Argon。既有小 Carbon 的解题手感，又不用旗舰预算，适合高频派活。",
        pricing: `${modelPricing.hydrogen}。`,
        tag: "小杯反超老大杯",
      },
      {
        rank: 8,
        model: "DeepSeek-1017",
        verdict: "靠性价比守住末席。目标清楚、任务集中在纯编程时，它仍然值得用；但过拟合感明显，聊需求时尤其容易在事情还没说透之前急着给答案。预算紧、规格定了可以派工，别把便宜的施工位当成驾驶席。",
        tag: "预算候补 · 宜写码不宜主驾",
      },
    ],
  },
];