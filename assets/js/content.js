/* ============================================================
   content.js — 全站唯一内容源
   ★ 所有需要替换的占位文案都带 "TODO:" 前缀，全局搜索即可定位。
   ★ 不用 fetch / JSON 文件，file:// 下双击也能跑。
   ============================================================ */
window.PF = window.PF || {};

/* ---------- 文案（中英） ---------- */
PF.i18n = {
  zh: {
    "brand": "李汝楷的Unlocked Space",
    "nav.home": "首页",
    "nav.backhome": "回到首页",
    "nav.about": "个人简介",
    "nav.experience": "实习经历",
    "nav.coding": "Coding 作品",
    "nav.spatial": "空间设计",
    "progress.label": "浏览进度",
    "progress.done": "你已读完全部四个板块 — 感谢完整浏览",
    "footer.about": "关于",
    "footer.about.text": "跨越边界，持续造物",
    "footer.nav": "导航",
    "footer.contact": "联系",
    "footer.social": "社交",
    "footer.rights": "保留所有权利",
    "footer.made": "设计与构建 by 李汝楷",

    "home.hero.eyebrow": "从「物质空间」设计到「虚拟世界」代码",
    "home.hero.title": "跨越边界，持续造物",
    "home.hero.lede": "这里收录我的经历、作品与正在进行的项目，让我们做些有意义的「产品」",
    "home.hero.btn": "进入个人简介",
    "home.col.about.sub": "欢迎认识我",
    "home.col.experience.sub": "我在哪实践过",
    "home.col.coding.sub": "我曾用coding试图解决···",
    "home.col.spatial.sub": "我的原生形态",
    "home.col.note.about": "",
    "home.col.note.experience": "设计院到互联网，多段产品实习",
    "home.col.note.coding": "工具，脚本和小产品",
    "home.col.note.spatial": "家具-室内-建筑-城市-虚拟空间全尺度作品，深入3D与设计",
    "home.col.done": "已读",

    "feed.title": "正在发生",
    "feed.sub1": "最近在做的事与精选的作品",
    "feed.sub2": "悬停散开卡片，点击查看对应作品详情",
    "feed.bubble1": "@Rukai",
    "feed.bubble2": "精选",
    "feed.btn.primary": "进入空间设计",
    "feed.btn.ghost": "看看代码作品",

    "about.title": "个人简介",
    "about.name": "李汝楷",
    "about.intro": "我相信空间和程序都是解决问题的语言——一个作用于身体，一个作用于信息。",
    "about.skills.title": "技能",
    "about.awards.title": "证书荣誉",
    "about.details.title": "档案",
    "about.edu.title": "教育",
    "about.edu.extra.title": "校内经历",
    "about.photo.alt": "李汝楷个人照片",

    "exp.title": "实习经历",
    "exp.name": "李汝楷",
    "exp.role": "AI 产品经理 / 产品经理—设计师",
    "exp.contact": "联系我",
    "exp.sec.about": "关于",
    "exp.sec.roles": "角色",
    "exp.sec.jobs": "实习详情",
    "exp.sec.latest": "最近一段",
    "exp.sec.visits": "经历时间线",
    "exp.sec.touch": "取得联系",
    "exp.job.expand": "展开详情",
    "exp.job.collapse": "收起",
    "exp.group.net": "互联网 · 产品实习",
    "exp.group.arch": "建筑 · 设计实习",
    "exp.kv.age": "年龄",
    "exp.kv.gender": "性别",
    "exp.kv.place": "城市",
    "exp.kv.lang": "语言",
    "exp.touch.text": "对合作或交流感兴趣？欢迎给我写邮件。",
    "exp.touch.btn": "写邮件",

    "coding.title": "Coding 作品",
    "coding.sub": "工具，脚本和小产品",
    "coding.filter.all": "全部",

    "spatial.title": "空间设计",
    "spatial.sub": "家具-室内-建筑-城市-虚拟空间全尺度作品",
    "spatial.reader.label": "作品集翻阅器",
    "spatial.hint": "← / → 翻页 · 滚轮横向翻页 · 移动端左右滑动",
    "spatial.rotate": "竖屏页面较扁，旋转手机横屏查看更舒适",
    "spatial.fullscreen": "全屏翻阅",
    "spatial.exitfs": "退出全屏",
    "spatial.ph.note": "占位页 · 替换 assets/portfolio/portfolio.pdf 后自动生效",
    "spatial.loading": "作品集加载中…（32 页 / 30MB，首次需几秒）",
    "spatial.page.of": "/",
    "spatial.works": "作品索引",
    "spatial.works.hint": "点击跳转至作品集对应页"
  },
  en: {
    "brand": "Rukai Li's Unlocked Space",
    "nav.home": "Home",
    "nav.backhome": "Back to home",
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.coding": "Coding",
    "nav.spatial": "Spatial",
    "progress.label": "Reading progress",
    "progress.done": "All four sections read — thanks for the full tour",
    "footer.about": "About",
    "footer.about.text": "Cross boundaries, keep creating.",
    "footer.nav": "Navigate",
    "footer.contact": "Contact",
    "footer.social": "Social",
    "footer.rights": "All rights reserved",
    "footer.made": "Designed & built by Rukai Li",

    "home.hero.eyebrow": "From material-space design to virtual-world code",
    "home.hero.title": "Cross boundaries, keep creating",
    "home.hero.lede": "This site collects my experience, works and ongoing projects — let's build meaningful products together",
    "home.hero.btn": "Enter about",
    "home.col.about.sub": "Welcome, nice to meet you",
    "home.col.experience.sub": "Where I practiced",
    "home.col.coding.sub": "I once tried to solve things with code···",
    "home.col.spatial.sub": "My native form",
    "home.col.note.about": "",
    "home.col.note.experience": "From design institutes to internet — multiple product internships",
    "home.col.note.coding": "Tools, scripts and small products",
    "home.col.note.spatial": "Furniture · interior · architecture · urban · virtual — works at every scale, deep in 3D & design",
    "home.col.done": "Read",

    "feed.title": "Happening now",
    "feed.sub1": "What I’m working on lately + selected works",
    "feed.sub2": "Hover to fan the cards out — click one for the full work",
    "feed.bubble1": "@Rukai",
    "feed.bubble2": "Selected",
    "feed.btn.primary": "Enter spatial design",
    "feed.btn.ghost": "See coding works",

    "about.title": "About",
    "about.name": "Rukai Li",
    "about.intro": "I believe space and code are both languages for solving problems — one acts on the body, the other on information.",
    "about.skills.title": "Skills",
    "about.awards.title": "Honors",
    "about.details.title": "Profile",
    "about.edu.title": "Education",
    "about.edu.extra.title": "Campus",
    "about.photo.alt": "Portrait of Rukai Li",

    "exp.title": "Experience",
    "exp.name": "Rukai Li",
    "exp.role": "AI Product Manager / PM–Designer",
    "exp.contact": "Contact",
    "exp.sec.about": "About",
    "exp.sec.roles": "Roles",
    "exp.sec.jobs": "Internships",
    "exp.sec.latest": "Latest work",
    "exp.sec.visits": "Timeline",
    "exp.sec.touch": "Get in touch",
    "exp.job.expand": "Expand details",
    "exp.job.collapse": "Collapse",
    "exp.group.net": "Internet · Product",
    "exp.group.arch": "Architecture · Design",
    "exp.kv.age": "Age",
    "exp.kv.gender": "Gender",
    "exp.kv.place": "Place",
    "exp.kv.lang": "Languages",
    "exp.touch.text": "Interested in working together? Drop me an email.",
    "exp.touch.btn": "Write an email",

    "coding.title": "Coding works",
    "coding.sub": "Tools, scripts and small products",
    "coding.filter.all": "All",

    "spatial.title": "Spatial design",
    "spatial.sub": "Furniture · interior · architecture · urban · virtual — works at every scale",
    "spatial.reader.label": "Portfolio reader",
    "spatial.hint": "← / → to flip · horizontal wheel · swipe on touch",
    "spatial.rotate": "Rotate your phone to landscape for a better view",
    "spatial.fullscreen": "Fullscreen",
    "spatial.exitfs": "Exit fullscreen",
    "spatial.ph.note": "Placeholder · replace assets/portfolio/portfolio.pdf to go live",
    "spatial.loading": "Loading portfolio… (32 pages / 30MB)",
    "spatial.page.of": "/",
    "spatial.works": "Works index",
    "spatial.works.hint": "Click to jump to the work in the portfolio"
  }
};

/* ---------- 结构化数据 ---------- */
PF.data = {
  email: "lirukai125@163.com",
  siteUrl: "TODO: https://your-domain.com",
  social: [
    { zh: "GitHub", en: "GitHub", url: "TODO: https://github.com/" },
    { zh: "小红书", en: "RED", url: "TODO: https://" },
    { zh: "Behance", en: "Behance", url: "TODO: https://" }
  ],

  /* 首页扇形卡片堆 ×7：空间作品靠边靠下（k=±2,±3），Coding 作品靠中靠上（k=-1,0,1） */
  feedCards: [
    { zh: "安澜·渡青川", en: "Anlan · Qingchuan", tag: { zh: "空间", en: "Spatial" }, a: "#364C84", b: "#95B1EE", img: "assets/img/works/w1.jpg", href: "spatial.html#p=3" },
    { zh: "竹·发于石而生苍林", en: "Bamboo from Stone", tag: { zh: "空间", en: "Spatial" }, a: "#95B1EE", b: "#E7F1A8", img: "assets/img/works/w2.jpg", href: "spatial.html#p=13" },
    { zh: "立项书 AI-agent", en: "Proposal AI-agent", tag: { zh: "代码", en: "Code" }, a: "#364C84", b: "#95B1EE", img: "", href: "coding.html" },
    { zh: "MAYLOVE AI-BOT", en: "MAYLOVE AI-BOT", tag: { zh: "代码", en: "Code" }, a: "#95B1EE", b: "#E7F1A8", img: "", href: "coding.html" },
    { zh: "这个网站", en: "This website", tag: { zh: "代码", en: "Code" }, a: "#111111", b: "#364C84", img: "", href: "index.html" },
    { zh: "红灯初上", en: "Red Lanterns Aglow", tag: { zh: "空间", en: "Spatial" }, a: "#364C84", b: "#95B1EE", img: "assets/img/works/w3.jpg", href: "spatial.html#p=19" },
    { zh: "One-Health 玉林社区", en: "One-Health Yulin", tag: { zh: "空间", en: "Spatial" }, a: "#95B1EE", b: "#E7F1A8", img: "assets/img/works/w4.jpg", href: "spatial.html#p=23" }
  ],

  /* 空间设计作品索引（竖向轴线）：page = PDF 页码（1 起），点击跳转翻阅器对应页 */
  works: [
    {
      page: 3, img: "assets/img/works/w1.jpg",
      zh: { title: "安澜·渡青川", space: "都四枢纽高铁站及 TOD 片区城市设计", award: "第七届米兰设计周高校设计展 · 国家二等奖" },
      en: { title: "Anlan · Crossing Qingchuan", space: "Dusi-hub HSR station & TOD urban design", award: "7th Milan Design Week Collegiate Exhibition · National 2nd Prize" }
    },
    {
      page: 13, img: "assets/img/works/w2.jpg",
      zh: { title: "竹·发于石而生苍林", space: "高层建筑设计", award: "" },
      en: { title: "Bamboo Rising from Stone", space: "High-rise building design", award: "" }
    },
    {
      page: 19, img: "assets/img/works/w3.jpg",
      zh: { title: "红灯初上", space: "小型川剧院设计", award: "" },
      en: { title: "Red Lanterns Aglow", space: "Small Sichuan-opera theater design", award: "" }
    },
    {
      page: 23, img: "assets/img/works/w4.jpg",
      zh: { title: "One-Health 玉林都市微种植智能健康循环计划", space: "都市农业社区 · 城市设计", award: "第九届全国大学生 BIM 毕设大赛 · 国家一等奖" },
      en: { title: "One-Health: Yulin Micro-farming Health Loop", space: "Urban-farming community · urban design", award: "9th National BIM Graduation Design Competition · National 1st Prize" }
    }
  ],

  about: {
    /* 档案（语言整行，第二行小字附英语竞赛奖项） */
    profile: [
      { k: "exp.kv.age", zh: "25", en: "25" },
      { k: "exp.kv.gender", zh: "女", en: "Female" },
      { k: "exp.kv.lang", wide: true, zh: "英语（CET-4 600 / CET-6 537），熟练听说读写", sub: { zh: "全国大学生英语竞赛 · 省二等奖", en: "National English Competition · Provincial 2nd Prize" }, en: "English (CET-4 600 / CET-6 537) — fluent in listening, speaking, reading & writing" }
    ],
    /* 教育（与参考简历原文一致，含在校经历） */
    edu: [
      { date: "2024.9–2027.6", zh: "华南理工大学（985）（国家奖学金）硕士", en: "SCUT (985) · M.Arch (National Scholarship)",
        sub: { zh: "研究方向：建筑学 · AI 与计算性设计——基于 AI-agent 代理人流模拟分析与空间优化；生成式设计；城市实体-交互可视化平台", en: "Research: architecture × AI & computational design — AI-agent crowd-flow simulation & spatial optimization; generative design; urban physical-digital interactive visualization platform" } },
      { date: "2019.9–2024.6", zh: "西南交通大学（211）（top 5%，获保研资格）本科", en: "SWJTU (211) · B.Arch (top 5%, recommended for postgraduate)",
        sub: { zh: "英语能力：CET-4 600 分；CET-6 537 分", en: "English: CET-4 600, CET-6 537" } }
    ],
    /* 校内经历：辩论队 */
    eduExtra: [
      {
        role: { zh: "辩论队 · 队长", en: "Debate team · Captain" },
        items: [
          { zh: "组织校级/院级辩论赛，制定赛制，邀请校内/校外评委以及参赛选手，赛题筛选，场地租赁。", en: "Organized school- and college-level debate tournaments: designed formats, invited internal/external judges and contestants, curated debate topics, and arranged venues." },
          { zh: "活动宣发，物料/宣传制作，有效获得参赛选手；对接校外赞助，支持到地宣传和赞助洽谈。", en: "Led event promotion and marketing collateral to recruit contestants; handled off-campus sponsorship outreach and on-the-ground brand support." },
          { zh: "积极参与辩论赛，获得最佳辩手等称号。", en: "Actively competed in debate tournaments and earned honors including Best Debater." }
        ]
      }
    ],
    /* 技能：分板块说明 + 一行重点工具词云 */
    skillBlocks: [
      { zh: { t: "Vibe Coding", d: "Cursor / CodeBuddy / Claude Code / COZE 等工具，熟悉策划-生产-部署-上线全链路。" }, en: { t: "Vibe Coding", d: "Cursor / CodeBuddy / Claude Code / COZE etc. — familiar with the full plan → build → deploy → ship pipeline." } },
      { zh: { t: "其他技能", d: "设计能力：建模 — SketchUp / Rhino / 参数化 GH / Blender；渲染 — Unreal Engine / D5 / Lumion / Vray 等；平面 — Photoshop / ID / AI 等；熟悉多种数据分析工具。" }, en: { t: "Other skills", d: "Design — modeling: SketchUp / Rhino / Grasshopper / Blender; rendering: Unreal Engine / D5 / Lumion / Vray; graphic: Photoshop / InDesign / Illustrator; plus various data-analysis tools." } }
    ],
    skills: ["Cursor", "Claude Code", "COZE", "SketchUp", "Rhino", "D5"],
    /* 证书荣誉：两个分板块；按奖项等级排序，国际得奖置顶并高亮 */
    awardGroups: [
      { group: { zh: "大赛经历", en: "Competitions" }, items: [
        { hi: "intl", zh: "IDA 美国设计大奖赛 · 国际银奖", en: "IDA Design Awards · International Silver" },
        { hi: "intl", zh: "发展中国家建筑设计大赛 · 国际银奖", en: "Developing Countries Architectural Design Competition · International Silver" },
        { zh: "全国大学生 BIM 毕业设计大赛 · 全国一等奖", en: "National BIM Graduation Design Competition · National 1st Prize" },
        { zh: "米兰设计周高校设计展（A 类）· 全国一等奖", en: "Milan Design Week collegiate exhibition (A) · National 1st Prize" },
        { zh: "全国大学生工业化建筑与智慧建造竞赛 · 全国一等奖", en: "National industrialized architecture & intelligent construction competition · National 1st Prize" },
        { zh: "全国大学生数字艺术设计大赛（A 类）· 全国二等奖", en: "National digital art & design competition (A) · National 2nd Prize" },
        { zh: "全国大学生市场调查与分析大赛 · 省一等奖", en: "National market research & analysis competition · Provincial 1st Prize" },
        { zh: "全国大学生英语大赛（A 类）· 省二等奖", en: "National English competition (A) · Provincial 2nd Prize" }
      ] },
      { group: { zh: "奖励与荣誉", en: "Honors" }, items: [
        { hi: "sch", zh: "国家奖学金", en: "National Scholarship" },
        { zh: "三好学生", en: "Merit Student" },
        { zh: "三好学生标兵", en: "Outstanding Merit Student" },
        { zh: "优秀共青团员", en: "Excellent League Member" }
      ] }
    ]
  },

  exp: {
    roles: ["AI 产品经理", "ToB 类 ASR 语音产品", "ToC 语音产品", "AI 创意工具类产品"],
    /* 关于：两点概括（互联网实习 + 复合视角特质） */
    aboutPoints: [
      {
        label: { zh: "互联网 · 产品实习", en: "Internet · product internships" },
        text: { zh: "腾讯 CSIG（ASR 语音产品）、金山办公 WPS（AI 演示创意工具）、百度 YY（语音房产品用户增长）、小睡眠（AI 语音聊天师）——方向聚焦 AI 产品 / 创意类工具与语音类 Agent、工具类产品。", en: "Tencent CSIG (ASR voice products), Kingsoft WPS (AI presentation & creative tools), Baidu YY (voice-room user growth), Xiaoshuimian (AI voice companion) — focused on AI products, creative tools and voice agent / tool products." }
      },
      {
        label: { zh: "复合视角", en: "Hybrid perspective" },
        text: { zh: "建筑学训练 × 互联网产品实战：兼具设计师的空间叙事与审美视角、产品经理的数据驱动与商业化落地视角，习惯把 0→1 的事做成可售卖、可复用的标准产品。", en: "Architecture training × internet product practice — combining a designer's spatial-narrative and aesthetic lens with a PM's data-driven, commercialization mindset; turning 0→1 work into sellable, reusable standard products." }
      }
    ],
    /* 建筑 · 设计实习（默认折叠组，灰色标识） */
    archJobs: [
      { initial: "华", period: "2023.7–2023.9", zh: { company: "中国华西建筑设计院", role: "建筑设计实习生" }, en: { company: "China Huaxi Architectural Design Institute", role: "Architecture design intern" } },
      { initial: "基", period: "2022.7–2022.9", zh: { company: "基准方中建筑设计有限公司", role: "建筑设计实习生" }, en: { company: "JZFZ Architectural Design Co.", role: "Architecture design intern" } }
    ],
    jobs: [
      {
        initial: "T", period: "2026.6–至今",
        zh: {
          company: "腾讯科技（CSIG）", role: "AI 产品经理实习生",
          summary: '<b class="hl">智能语音 / ASR 产品：增值付费功能（独立负责 0→1 功能策划至商业化上架）</b>，ASR 语音识别转内容 LLM 智能处理；<b class="hl">8k/16k ASR 模型性能优化 – 数据建设与平台提效</b>；<b class="hl">标准化交付文档输出</b>。',
          details: [
            { key: true, t: "智能语音 / ASR 产品", b: '：增值付费功能（<b>独立负责 0→1 功能策划至商业化上架</b>）ASR 语音识别转内容 LLM 智能处理', subs: [
              '<span class="lb4">功能策划</span>调研会议 / 面诊 / 客服等高频音频场景的客户诉求，针对音频原始转写文本<span class="kw">可读性弱、难直接使用</span>的痛点，策划<span class="kw">文本结构化处理功能</span><span class="sub">（发言总结、待办提取、重点问答对、方言转译等）</span>。',
              '<span class="lb4">功能落地</span>完成功能<span class="kw">提示词设计</span>，按场景输出<span class="kw">功能 - 模型推荐配置组合</span>；设计 API 接口参数，并搭建功能体验页面。',
              '<span class="lb4">计费上架</span>组织能力测评完成<span class="kw">模型选型</span>，同步完成<span class="kw">成本核算</span>，设定<span class="kw">计费规则</span>并推进功能上架，形成标准化可售卖增值产品。'
            ] },
            { key: true, t: "8k/16k ASR 模型性能优化 - 数据建设与平台提效，支撑模型评测迭代", b: '：进行<span class="kw">多模型横向评测</span>，定位场景 / 性能短板；构建专项数据集驱动模型迭代：针对性设计外呼、金融等的<span class="kw">差异化数据挖掘策略</span>；<span class="kw">主导数据平台升级</span>，简化取数流程、质检指标自动核算，提升向研发侧输送数据效率；最终实现<span class="kw">方言 / 说话人分离</span>等方面模型效果提升。', subs: [
              '<span class="lb4">ASR 服务工程能力完善</span>推动<span class="kw">说话人分离效果优化</span>、SDK 数据状态可视化接口新增、服务并发扩容等专项落地。'
            ] },
            { t: "标准化交付文档输出", b: '：产出<span class="kw">产品使用手册 + 接口文档</span>，明确功能边界与调用方式，提升前场架构师与客户的对接效率。' }
          ]
        },
        en: {
          company: "Tencent (CSIG)", role: "AI Product Manager Intern",
          summary: '<b class="hl">Voice/ASR product: paid value-added feature (owned 0→1 to commercial launch)</b>, turning ASR transcripts into LLM-processed content; <b class="hl">8k/16k ASR model optimization – data pipelines & platform efficiency</b>; <b class="hl">standardized delivery docs</b>.',
          details: [
            { key: true, t: "Voice / ASR product", b: ': paid value-added feature (<b>owned 0→1 from planning to commercial launch</b>) — turning ASR transcripts into LLM-processed content', subs: [
              '<span class="lb4">Planning</span>Researched high-frequency audio scenarios (meetings, consultations, support); for transcripts that are <span class="kw">hard to read and reuse</span>, designed <span class="kw">structured-text features</span><span class="sub"> (summaries, to-dos, key Q&amp;A, dialect translation)</span>.',
              '<span class="lb4">Execution</span>Completed <span class="kw">prompt design</span> and scenario-based <span class="kw">feature-model config combos</span>; designed API parameters and built a demo page.',
              '<span class="lb4">Monetization</span>Drove <span class="kw">model selection</span>, <span class="kw">cost accounting</span> and <span class="kw">billing rules</span> to launch a standardized, sellable add-on.'
            ] },
            { key: true, t: "8k/16k ASR model optimization - data pipelines & platform efficiency", b: ': ran <span class="kw">multi-model benchmarks</span> to locate scenario/performance gaps; built domain datasets (outbound calls, finance) with differentiated <span class="kw">mining strategies</span>; <span class="kw">led data-platform upgrades</span> with automated QC metrics, improving <span class="kw">dialect / speaker-diarization</span> quality.', subs: [
              '<span class="lb4">ASR engineering</span>Pushed <span class="kw">diarization optimization</span>, SDK data-status visualization APIs and concurrency expansion.'
            ] },
            { t: "Standardized delivery docs", b: ': produced <span class="kw">product manuals + API docs</span>, clarifying capability boundaries for solution architects and clients.' }
          ]
        }
      },
      {
        initial: "W", period: "2026.1–2026.5",
        zh: {
          company: "金山办公（WPS）", role: "AI 产品经理实习生",
          summary: '<b class="hl">AI 演示产品工具：AI 生成 & 美化 PPT 功能搭建-迭代</b>，支持保留用户原文且获得高质量内容呈现 / 视觉效果的演示页面；<b class="hl">深度竞品调研 + AI 自研工具</b>。',
          details: [
            { key: true, t: "AI 演示产品工具", b: '：AI 生成 &amp; 美化 PPT 功能搭建 - 迭代，支持保留用户原文且获得高质量内容呈现 / 视觉效果的演示页面', subs: [
              '<span class="lb4">内容识别</span>针对「AI 美化易改动用户原文」的体验风险，建立<span class="kw">内容属性 - 位置关系标注体系</span>，精准提取内容与图文绑定关系，确保美化仅作用于视觉呈现、用户原文不被改动。',
              '<span class="lb4">生成美化</span><span class="sub">内容质量侧</span>搭建 <span class="num">30</span> 套<span class="kw">框架样板与占位符体系</span>，提升 AI 回填内容准确性与版式稳定性；<span class="sub">视觉侧</span>引入 <span class="kw">HTML + AI 生图双路径</span>——HTML 控制 PPT 元素排版，生图突破固定模板库的视觉效果；调整提示词控制上下文页面风格一致性。',
              '<span class="lb4">Agentic 交互升级</span>封装模型复杂分析，形成图示 + 简要语言，简化对用户信息暴露；增加中间流程<span class="kw">用户意图确认</span>，避免黑盒生成；建设 AI 生成内容支持 <span class="kw">LUI 的二次编辑</span>能力。'
            ] },
            { t: "深度竞品调研 + AI 自研工具", b: '：覆盖国内外 <span class="num">20+</span> 代表性竞品，搭建功能 × 体验评分框架：将生成链路 / 调整项丰富度 / 生成路径 / 美化效果等维度<span class="kw">建立量化评估指标</span>；<span class="kw">AI 自建竞品分析工具</span> - 建立埋点上报竞品厂家 / 生成技术路径，直观分析市场占比。' }
          ]
        },
        en: {
          company: "Kingsoft (WPS)", role: "AI Product Manager Intern",
          summary: '<b class="hl">AI presentation tool: AI PPT generation & beautification, built and iterated</b> — preserving user text while delivering high-quality visuals; <b class="hl">deep competitor research + self-built AI analysis tool</b>.',
          details: [
            { key: true, t: "AI presentation tool", b: ': AI PPT generation &amp; beautification, built and iterated — preserving user text while delivering high-quality content and visuals', subs: [
              '<span class="lb4">Content recognition</span>For the risk that "AI beautification may alter user text", built a <span class="kw">content-attribute / position annotation system</span> to extract content-image bindings, ensuring visuals only — original text untouched.',
              '<span class="lb4">Generation</span><span class="sub">Content side</span> built <span class="num">30</span> <span class="kw">framework templates &amp; placeholder system</span> for accurate, stable AI filling; <span class="sub">visual side</span> introduced an <span class="kw">HTML + AI-image dual path</span> — HTML controls PPT layout, generated images break fixed-template visuals; prompt tuning for cross-page style consistency.',
              '<span class="lb4">Agentic interaction</span>Wrapped model reasoning into diagrams + brief language; added mid-flow <span class="kw">user-intent confirmation</span> to avoid black-box generation; enabled <span class="kw">LUI-based secondary editing</span> of AI content.'
            ] },
            { t: "Deep competitor research + self-built AI tool", b: ': covered <span class="num">20+</span> global products with a feature × experience scoring framework, building <span class="kw">quantified metrics</span> across generation pipeline / adjustment richness / paths / beautification; <span class="kw">self-built AI competitor-analysis tool</span> with tracking to map vendors, tech paths and market share.' }
          ]
        }
      },
      {
        initial: "B", period: "2025.7–2025.10",
        zh: {
          company: "百度（YY）", role: "产品经理实习生",
          summary: '<b class="hl">流量策略 / 用增产品：YY 语音 / YY 直播任务系统玩法优化</b>，制定流量增长的策略，达成用户增长和活跃度提升；<b class="hl">数据分析 & 活动配置</b>；<b class="hl">风控监测</b>。',
          details: [
            { key: true, t: "流量策略 / 用增产品", b: '：<b>YY 语音 / YY 直播任务系统玩法优化，制定流量增长的策略，达成用户增长和活跃度提升</b>', subs: [
              '<span class="lb4">优化任务配置</span>调整展示优先级，置顶高价值任务<span class="kw">引导用户投入</span> &amp; 低转化任务<span class="kw">增加曝光</span>，提升任务完成率；',
              '<span class="lb4">丰富玩法引流</span>打通跨平台游戏道具兑换，促进 <span class="kw">APP 间换量</span>，增加到核心功能 - 语音房的跳转；设置<span class="kw">阶梯式奖励兑换 / 玩法</span>，分流核心 / 新用户，完成不同换量任务，精准引流；',
              '<span class="lb4">弹窗 / 入口提渗</span><span class="kw">设计多类弹窗</span>与触发机制<span class="sub">（新人 / 奖励 / 挽留 / 特殊弹窗等）</span>；<span class="kw">入口优化</span> - 新增主页 / 直播间 - 任务系统跳转入口，以及不同奖励领取态悬浮窗，增加触达。'
            ] },
            { t: "数据分析 &amp; 活动配置", b: '：基于 DAU 等指标对<span class="kw">回流 / 拉新 / 活跃</span>用户进行 7 日 / 15 日 / 30 日数据分析，动态调整玩法策略；配合上线短期 / 长期活动，并策划不同数值的<span class="kw">分级奖励配置</span>，迭代 <span class="num">3</span> 轮模式沉淀出<span class="kw">最高性价比</span>数值配置 <span class="kw">SOP</span>。' },
            { t: "风控监测", b: '：接入身份 / 设备监控等措施，控制盗刷奖励风险；' }
          ]
        },
        en: {
          company: "Baidu (YY)", role: "Product Manager Intern",
          summary: '<b class="hl">Growth strategy: YY Voice / YY Live task-system optimization</b> for user growth and activity; <b class="hl">data analysis & campaign configuration</b>; <b class="hl">risk control</b>.',
          details: [
            { key: true, t: "Growth strategy / user growth", b: ': <b>YY Voice / YY Live task-system gameplay optimization, driving user growth and activity</b>', subs: [
              '<span class="lb4">Task configuration</span>Re-prioritized display order — pinning high-value tasks to <span class="kw">drive investment</span> &amp; boosting low-conversion tasks for <span class="kw">exposure</span>, lifting completion rates;',
              '<span class="lb4">New gameplay</span>Enabled cross-platform item exchange for <span class="kw">inter-app traffic</span>, added jumps to core voice rooms; designed <span class="kw">tiered rewards / gameplay</span> to segment new/core users for precise acquisition;',
              '<span class="lb4">Popups &amp; entries</span><span class="kw">Designed multi-type popups</span> and triggers <span class="sub">(new-user, reward, retention, special)</span>; <span class="kw">entry optimization</span> — added task-system entries on home/live pages plus floating reward widgets.'
            ] },
            { t: "Data analysis &amp; campaign configuration", b: ': ran 7/15/30-day cohort analysis on <span class="kw">returning / new / active</span> users by DAU metrics, adjusting strategy dynamically; launched short/long-term campaigns with <span class="kw">tiered reward configs</span>, iterating <span class="num">3</span> rounds into a <span class="kw">best-value</span> <span class="kw">SOP</span>.' },
            { t: "Risk control", b: ': integrated identity / device monitoring against reward abuse;' }
          ]
        }
      },
      {
        initial: "S", period: "2025.1–2025.4",
        zh: {
          company: "小睡眠（心与潮信息科技）", role: "产品经理实习生",
          summary: '<b class="hl">AI 语音聊天师产品：策划 AI 聊天师</b>，通过语音交互陪伴用户聊天舒缓情绪，推送助眠音频等睡眠辅助服务；<b class="hl">会员 / 出海付费策划</b>。',
          details: [
            { key: true, t: "AI 语音聊天师产品", b: '：策划 AI 聊天师，通过语音交互陪伴用户聊天舒缓情绪，推送助眠音频等睡眠辅助服务。', subs: [
              '<span class="lb4">知识库建立</span>构建包含情绪安抚话术 - 专业科普的分层知识库，通过精细标签体系提升回复内容的命中率。',
              '<span class="lb4">人设策略</span>设计多种触发场景，建立多模态交互方式（语音 + 文本）；采用<span class="kw">人设分流</span>（功能助手 - 陪伴师）细化<span class="kw">意图识别</span>，优化对话自然度。',
              '<span class="lb4">推送付费机制</span>基于上下文语义动态触发付费音频推荐，引导用户进入聊天师付费陪聊服务。'
            ] },
            { t: "会员 / 出海付费策划", b: '：社区功能——私信 / 话题等建设；会员功能——会员付费装扮、APP 出海会员订阅付费方式策划。' }
          ]
        },
        en: {
          company: "Xiaoshuimian (Xinyuchao Tech)", role: "Product Manager Intern",
          summary: '<b class="hl">AI voice-companion product: designed an AI chat companion</b> that comforts users via voice interaction and pushes sleep-aid audio; <b class="hl">membership / overseas monetization</b>.',
          details: [
            { key: true, t: "AI voice-companion product", b: ': designed an AI chat companion that comforts users via voice interaction and pushes sleep-aid audio services.', subs: [
              '<span class="lb4">Knowledge base</span>Built a layered KB (comfort scripts + professional science) with a fine-grained tag system to raise answer hit rates.',
              '<span class="lb4">Persona strategy</span>Designed trigger scenarios and multimodal interaction (voice + text); used <span class="kw">persona routing</span> (assistant vs. companion) to refine <span class="kw">intent recognition</span> and naturalness.',
              '<span class="lb4">Paid recommendations</span>Context-aware triggering of paid audio, guiding users into paid companion chats.'
            ] },
            { t: "Membership / overseas monetization", b: ': community features — DMs / topics; membership perks — paid skins and overseas subscription planning.' }
          ]
        }
      }
    ]
  },

  coding: {
    filters: [
      { id: "all", k: "coding.filter.all" },
      { id: "agent", zh: "AI Agent", en: "AI Agent" },
      { id: "tool", zh: "小工具", en: "Tools" },
      { id: "product", zh: "小产品", en: "Products" }
    ],
    projects: [
      {
        cat: "product", badge: { zh: "独立开发", en: "Solo build" }, year: "2026.8",
        stack: ["语音随记", "Web 原型", "交互设计"],
        img: "assets/img/works/coding-aha.jpg", url: "https://marinda-li.github.io/aha-prototype/",
        zh: { t: "Aha · 语音随记 App", s: "Aha｜一声就记下，捕捉转瞬即逝的创作火花", d: "一款创作者专属语音随记工具。不做长期存档的笔记库，只为快速抓取随时迸发的灵感。语音一键录入，想法化作便利贴卡片汇入灵感流，支持单条灵感卡片分享；标签与时间双视图，轻松回看你的思绪碎片。告别传统笔记的整理负担，灵光一闪，开口即留存。" },
        en: { t: "Aha · Voice Memo App", s: "Aha | Jot it down in one take — capture fleeting creative sparks", d: "A voice-memo app made for creators. Not a long-term archive, but a way to catch ideas the moment they strike. One-tap voice recording turns thoughts into sticky-note cards flowing into your inspiration stream, with single-card sharing; tag and timeline views make it easy to revisit fragments of your mind. No more organizing burden of traditional notes — inspiration flashes, you speak, it's saved." }
      },
      {
        cat: "tool", badge: { zh: "独立开发", en: "Solo build" }, year: "2026.6",
        stack: ["Next.js", "OCR", "ECharts"],
        img: "assets/img/works/coding-ocr.jpg", url: "https://questionnaire-ocr-tool.vercel.app/",
        zh: { t: "问卷 OCR 数字化工具", d: "面向纸质问卷/现场调研的一站式数字化工具。支持调查者，问卷填写者用手机拍下纸质问卷，系统自动识别题目并填入，支持自动复核和入库；支持答案数据自动整理，以及自主勾选多维数据导出，与数据分析和可视化数据面板，实现线下纸质问卷数字化管理的链路。" },
        en: { t: "Questionnaire OCR Digitization Tool", d: "An all-in-one digitization tool for paper questionnaires and field research. Surveyors and respondents snap a photo of the paper form with a phone; the system auto-recognizes questions and fills in answers, with auto-review and one-click archiving. Answer data is organized automatically, with self-selected multi-dimensional export plus a data-analysis and visualization dashboard — closing the loop of offline paper-questionnaire digital management." }
      },
      {
        cat: "agent", a: "#364C84", b: "#95B1EE", badge: { zh: "核心成员", en: "Core member" }, year: "2025.12–2026.1", stack: ["AI Agent", "Prompt", "文档处理"],
        zh: { t: "AI-agent 立项书撰写 · 重庆暖洋洋社会工作中心", d: "AI-Agent 0→1 搭建：支持机构项目立项书 0→1 撰写 / 已有立项书上传内容优化，提升申报得分点命中率。" },
        en: { t: "AI-agent proposal writer · Nuanyangyang Social Work Center", d: "AI-agent built 0→1: drafts grant proposals from scratch and optimizes uploaded drafts, raising the hit rate of scoring criteria." }
      },
      {
        cat: "agent", a: "#95B1EE", b: "#E7F1A8", badge: { zh: "最佳成员", en: "Best member" }, year: "2025.4–2025.6", stack: ["COZE", "知识库", "问卷分析"],
        zh: { t: "AI-BOT 产品 · MAYLOVE 莓辣（百万粉机构）", d: "AI-BOT 0→1 搭建：支持回答用户性教育知识，推送往期内容及商品链接，识别高风险场景，满足客服 & 商业化需求。" },
        en: { t: "AI-BOT · MAYLOVE (1M-follower org)", d: "AI-bot built 0→1: answers sex-ed questions, pushes past content and product links, detects high-risk scenarios — serving both support and monetization needs." }
      }
    ]
  }
};

/* ---------- 空间设计翻阅器配置 ----------
   换稿流程：把新 PDF 命名为 portfolio.pdf 放进 assets/portfolio/，
   再把 mode 改为 'pdf'，重新部署即可。页数/尺寸/比例自动读取。
   注意：pdf 模式必须通过 http(s) 访问（file:// 会被 CORS 拦截）。 */
PF.portfolio = {
  mode: "pdf",                  // 'placeholder' | 'pdf'
  src: "assets/portfolio/portfolio.pdf",
  placeholderPages: 8,
  ratio: 842 / 595,
  pdfjs: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.min.mjs",
  pdfjsWorker: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.2.67/pdf.worker.min.mjs"
};
