(function () {
  const AGENT_CODE = "1212";
  const FEATURED_LIMIT = 30;
  const STORE_16688_URL = "https://www.16688.com.cn/shop/S469191";
  const STORE_CHAIN_URL = "https://wzyp.cn/shop/RHWKFSFQ";
  // These two product pages currently report unavailable; do not infer stock.
  const UNVERIFIED_PRODUCT_IDS = ["s16-G46023090", "s16-G89780272"];

  // 与两店新细分类对齐（2027-01-03），顺序照竞品
  const UNIFIED_CATEGORIES = ["G Plus成品","G Plus代充/CDK","G Plus日抛/首登","G Team","G Pro成品","G Pro代充","Codex额度","Gemini成品","Gemini代充","Claude成品","Claude代充","Claude普号","Muse成品","Muse助力","API额度","海外邮箱","U卡","短信验证","其他AI"];
  function categoryKey(name){return String(name||"").replace(/\s+/g,"").toLowerCase();}


  function deriveStoreCategoryRaw(item) {
    const t=(item.title||"").toLowerCase(); const raw=item.title||"";
    const recharge=/代充|直充|充值|代冲|卡充|卡冲|cdk/.test(t)&&!/成品/.test(raw);
    if(/教程|图文|焚诀/.test(raw)&&!/成品号|代充|直充/.test(raw)) return "其他AI";
    if(/api/.test(t)&&/额度|体验卡|中转/.test(raw)) return "API额度";
    if(/muse/.test(t)&&/邀请|助力/.test(raw)) return "Muse助力";
    if(/muse/.test(t)) return "Muse成品";
    if(/接马|接码|接🐎|接🐴|短信验证|接短信/.test(raw)) return "短信验证";
    if(/codex/.test(t)&&/额度|点数|畅用|中转/.test(raw)) return "Codex额度";
    if(/畅用卡/.test(raw)) return "Codex额度";
    if(/team|拼车/.test(t)||/拼车|席位/.test(raw)) return "G Team";
    if(/claude|cc\s*pro|kiro/.test(t)||/max\s*(5|20)x/.test(t)){
      if(/普号/.test(raw)&&!/pro成品|成品号/.test(raw)) return "Claude普号";
      return recharge?"Claude代充":"Claude成品";
    }
    if(/gemini|google ai/.test(t)||/反重力/.test(raw)){
      if(/成品|家庭组|号池|席位/.test(raw)&&!recharge) return "Gemini成品";
      return "Gemini代充";
    }
    if(/pro\s*(5|10|20|25|50)x|pro\s*(100|200|500)\b|g\s*pro|gp\s*pro/.test(t)) return recharge?"G Pro代充":"G Pro成品";
    if((/icloud|gmail|outlook|hotmail/.test(t)||/邮箱/.test(raw))&&!/plus|成品号/.test(t+raw)) return "海外邮箱";
    if(/plus|chatgpt|gpt|codex|openai|k12/.test(t)||/鸡皮踢|教育版/.test(raw)){
      if(/资格/.test(raw)) return "其他AI";
      if(/日抛|首登|质保1小时|质保1天|质保一天/.test(raw)&&!/非日抛/.test(raw)) return "G Plus日抛/首登";
      if(recharge) return "G Plus代充/CDK";
      if(/free/.test(t)) return "Codex额度";
      return "G Plus成品";
    }
    if(/u卡|虚拟卡|visa|mastercard/.test(t)||/虚拟卡|U卡|万事达/.test(raw)) return "U卡";
    if(/gmail|outlook|hotmail|icloud/.test(t)||/邮箱/.test(raw)) return "海外邮箱";
    if(/api|中转/.test(t)||/额度|点数|兑换码/.test(raw)) return "API额度";
    return "其他AI";
  }
  function deriveStoreCategory(item){ if(!item._storeCat) item._storeCat=deriveStoreCategoryRaw(item); return item._storeCat; }
  const BRANDS = [
    { key: "featured", label: "精选" },
    { key: "codex", label: "Codex额度" },
    { key: "daypass", label: "Plus日抛" },
    { key: "carpool", label: "拼车" },
    { key: "all", label: "全部" },
  ];

  const SUBTYPES = {
    chatgpt: [
      { key: "all", label: "全部" },
      { key: "chatgpt-card", label: "成品号（实卡·质保）" },
      { key: "chatgpt-trial", label: "资格号·日抛" },
      { key: "chatgpt-recharge", label: "原号代充" },
      { key: "chatgpt-pro", label: "Pro 高阶" },
    ],
    gemini: [
      { key: "all", label: "全部" },
      { key: "gemini-pro", label: "Pro 原号代充" },
      { key: "gemini-student", label: "学生卡密" },
      { key: "gemini-ultra", label: "Ultra 旗舰" },
    ],
    claude: [
      { key: "all", label: "全部" },
      { key: "claude-plain", label: "普号" },
      { key: "claude-verified", label: "过验·KYC号" },
      { key: "claude-pro", label: "Pro 月卡" },
    ],
    grok: [
      { key: "all", label: "全部" },
      { key: "grok-plain", label: "普号" },
      { key: "grok-plus", label: "Plus 蓝V" },
      { key: "grok-premium", label: "Premium 4X" },
    ],
    team: [
      { key: "all", label: "全部" },
      { key: "team-solo", label: "个人独享" },
      { key: "team-biz", label: "商业子席" },
      { key: "team-10x", label: "10x 席位" },
    ],
    muse: [
      { key: "all", label: "全部" },
      { key: "muse-boost", label: "助力卡密" },
      { key: "muse-account", label: "成品号" },
    ],
    email: [
      { key: "all", label: "全部" },
      { key: "email-outlook", label: "Outlook" },
      { key: "email-gmail", label: "Gmail" },
    ],
    all: [
      { key: "all", label: "全部方式" },
      { key: "成品号", label: "成品号" },
      { key: "原号代充", label: "原号代充" },
      { key: "Team 席位", label: "Team 席位" },
      { key: "助力卡密", label: "助力卡密" },
      { key: "邮箱账号", label: "邮箱账号" },
    ],
  };

  const STORES = [
    { key: "all", label: "全部店铺" },
    { key: "liandong", label: "链动小铺" },
    { key: "16688", label: "16688" },
  ];

  const MANUAL = {
    account: {
      title: "成品号使用说明",
      items: [
        "到手内容以商品页和发货信息为准，常见包括账号、密码，部分商品含邮箱、2FA 或 RT。",
        "登录后先核对能否进入账号，以及标题写明的会员状态。",
        "验收后尽快修改密码；如发货含邮箱或 2FA，按商品说明接管验证方式。",
        "质保时长和是否覆盖订阅、封号，一律以对应店铺商品页当下文字为准。",
      ],
    },
    recharge: {
      title: "原号代充与卡密",
      items: [
        "原号代充是把会员加到你自己的账号上，不是交付一个新成品号。",
        "充值前核对商品页要求：是否需要提交账号、是否为自助卡密、渠道和质保。",
        "卡密类商品按商品页步骤自助激活；直充类按发货或页面说明完成。",
        "到账后用原账号确认会员状态和到期时间。",
      ],
    },
    team: {
      title: "Team 席位与邮箱 / Muse",
      items: [
        "Team 席位常见做法是邀请你自己的邮箱加入工作空间，与共用同一套账号密码不是同一回事。",
        "Outlook / Gmail 按发货信息登录；标题写明 2FA 或 RT 的，按发货内容完成验证。",
        "Muse 助力卡密按商品页说明使用，并留意标题中的号池数量提示。",
        "Muse 成品号按发货账密登录，质保以商品页为准。",
      ],
    },
    stores: {
      title: "双店下单与售后",
      items: [
        "链动小铺与 16688 都是本店下单入口，选你现在能打开、方便付款的那一家。",
        "点商品行直达对应店铺下单页；卡密和账号信息以该店发货页为准。",
        "售后与订单查询请在对应下单店铺的订单页联系本店客服。",
        "分销合作请提供代理码 1212。",
      ],
    },
  };

  const CURATED_MAP = {
    "ld-zbh5vo": { cat: "chatgpt-account", sub: "chatgpt-trial", title: "Plus 2个月半价资格号", spec: "需自行开通", keys: "plus 资格 半价 2个月 2fa gpt chatgpt 成品" },
    "ld-66sxzq": { cat: "chatgpt-account", sub: "chatgpt-trial", title: "Plus 3个月半价资格号", spec: "需自行开通", keys: "plus 资格 半价 3个月 2fa gpt chatgpt 成品" },
    "s16-G25508255": { cat: "chatgpt-account", sub: "chatgpt-trial", title: "Plus 日抛成品号", spec: "日抛保1h", keys: "plus 日抛 成品 upi codex rt gpt" },
    "s16-G89780272": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 独享质保15天", spec: "质保15天", keys: "plus 独享 成品 15天 codex gpt" },
    "ld-lf1hdd": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 美区质保24h", spec: "质保24h", keys: "plus 美区 成品 24h 实卡 codex gpt" },
    "s16-G73369811": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 独享质保30天", spec: "质保30天", keys: "plus 独享 成品 30天 codex gpt" },
    "ld-9tv0mo": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 越南实卡成品号", spec: "越南实卡", keys: "plus 越南 实卡 成品 gpt" },
    "ld-3w93w9": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 日区实卡成品号", spec: "日区实卡", keys: "plus 日区 实卡 成品 codex gpt" },
    "ld-utd3gg": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 美区实卡成品号", spec: "美区实卡", keys: "plus 美区 实卡 成品 codex gpt" },
    "ld-yypyfo": { cat: "chatgpt-account", sub: "chatgpt-card", title: "Plus 正规秒充成品号", spec: "秒充发货", keys: "plus 秒充 成品 gpt" },
    "ld-dfwb2i": { cat: "chatgpt-recharge", sub: "chatgpt-recharge", title: "ChatGPT Go 埃及直充", spec: "Go月卡", keys: "chatgpt go 埃及 直充 代充 gpt" },
    "ld-u5anka": { cat: "chatgpt-recharge", sub: "chatgpt-recharge", title: "Plus 半价充值卡密", spec: "半价卡密", keys: "plus 半价 卡密 自助 原号代充 gpt" },
    "ld-m56yb7": { cat: "chatgpt-recharge", sub: "chatgpt-recharge", title: "Plus 菲区原号直充", spec: "菲区月卡", keys: "plus 菲区 原号 直充 代充 gpt" },
    "ld-z77het": { cat: "chatgpt-recharge", sub: "chatgpt-recharge", title: "Plus 渠道直充卡密", spec: "30天质保", keys: "plus 直充 卡密 原号代充 开票 gpt" },
    "ld-dazaw1": { cat: "chatgpt-recharge", sub: "chatgpt-pro", title: "Pro 5x 渠道直充卡密", spec: "Pro 5x", keys: "pro 5x 直充 卡密 gpt chatgpt" },
    "s16-G65673516": { cat: "chatgpt-recharge", sub: "chatgpt-pro", title: "Pro 100 菲区CDK", spec: "菲区CDK", keys: "pro 100 5x 菲区 cdk 秒充 gpt" },
    "ld-8wkr0k": { cat: "chatgpt-recharge", sub: "chatgpt-pro", title: "Pro 200 菲区原号直充", spec: "Pro 200", keys: "pro 200 菲区 原号 直充 gpt" },
    "s16-G94794700": { cat: "gemini", sub: "gemini-student", title: "Gemini 学生 Plus 卡密", spec: "学生卡密", keys: "gemini 学生 plus 卡密" },
    "s16-G97418451": { cat: "gemini", sub: "gemini-pro", title: "Gemini Pro 原号代充", spec: "iOS渠道", keys: "gemini pro 20刀 原号代充 ios" },
    "ld-fk0tlq": { cat: "gemini", sub: "gemini-pro", title: "Gemini Pro iOS代充", spec: "iOS自助", keys: "gemini pro ios 自助 代充" },
    "ld-ggfwn0": { cat: "gemini", sub: "gemini-pro", title: "Gemini Pro 20刀直充", spec: "20刀直充", keys: "gemini ai pro 20刀 直充" },
    "ld-hcs39q": { cat: "gemini", sub: "gemini-ultra", title: "Google AI Ultra 5X 直充", spec: "Ultra 5X", keys: "gemini google ultra 5x 直充 ios" },
    "ld-hi3q2z": { cat: "gemini", sub: "gemini-ultra", title: "Gemini Ultra 20X直充", spec: "Ultra 20X", keys: "gemini ultra 20x 旗舰 直充" },
    "ld-7v2sfk": { cat: "claude", sub: "claude-plain", title: "Claude Outlook 普号", spec: "Outlook普号", keys: "claude outlook 普号" },
    "ld-8pei7c": { cat: "claude", sub: "claude-plain", title: "Claude 满月Gmail", spec: "满月Gmail", keys: "claude gmail 满月 成品" },
    "s16-G62470903": { cat: "claude", sub: "claude-verified", title: "Claude 过验普号", spec: "过验普号", keys: "claude 过验 普号 outlook" },
    "ld-w6nx50": { cat: "claude", sub: "claude-verified", title: "Claude 过KYC普号", spec: "过KYC", keys: "claude kyc persona 普号 outlook" },
    "ld-d55xbi": { cat: "claude", sub: "claude-pro", title: "Claude Pro 成品月卡", spec: "美区月卡", keys: "claude pro 20刀 成品 月卡 ccpro" },
    "s16-G66788518": { cat: "claude", sub: "claude-pro", title: "Claude Pro 美区独享成品", spec: "美区独享", keys: "claude pro 美区 独享 ccpro" },
    "ld-m5u08n": { cat: "grok", sub: "grok-plain", title: "Grok 长效稳定普号", spec: "长效普号", keys: "grok 普号 微软" },
    "ld-zhuw4s": { cat: "grok", sub: "grok-plus", title: "Grok Plus + 蓝V 月卡", spec: "Plus蓝V", keys: "grok plus 蓝v 月卡" },
    "ld-93k1zl": { cat: "grok", sub: "grok-premium", title: "Grok Premium 4X 月卡", spec: "4X月卡", keys: "grok premium 4x 月卡 蓝v bot" },
    "s16-G46023090": { cat: "team", sub: "team-solo", title: "Team 1X 独享席位", spec: "独享不踢", keys: "team 1x 席位 车头" },
    "s16-G87825850": { cat: "team", sub: "team-biz", title: "Team 商业子席位", spec: "商业子席", keys: "team 商业 子席位" },
    "ld-4ugsxn": { cat: "team", sub: "team-10x", title: "Team 10x 非轮转席位", spec: "降智车", keys: "team 10x 非轮转 降智车 siwc" },
    "s16-G99001373": { cat: "muse", sub: "muse-boost", title: "Muse 助力卡密（1次）", spec: "1次", keys: "muse 助力 卡密 1次 10亿" },
    "s16-G86844650": { cat: "muse", sub: "muse-account", title: "Muse 10亿词元成品号", spec: "10亿词元", keys: "muse 成品 10亿" },
    "s16-G44596000": { cat: "muse", sub: "muse-boost", title: "Muse 助力卡密（30次）", spec: "30次", keys: "muse 助力 卡密 30次 300亿" },
    "s16-G70032947": { cat: "muse", sub: "muse-account", title: "Muse 310亿典藏老号", spec: "310亿老号", keys: "muse 310亿 典藏 老号" },
    "ld-f976di": { cat: "email", sub: "email-outlook", title: "Outlook 邮箱普号", spec: "Outlook", keys: "outlook 邮箱" },
    "ld-noi06j": { cat: "email", sub: "email-outlook", title: "Outlook 长效邮箱", spec: "含RT", keys: "outlook 长效 邮箱 rt refreshtoken" },
    "s16-G58846046": { cat: "email", sub: "email-gmail", title: "美区 Gmail 带2FA", spec: "带2FA", keys: "gmail 美区 2fa 邮箱" },
    "s16-G49137624": { cat: "email", sub: "email-gmail", title: "Gmail 主推号", spec: "2FA辅邮", keys: "gmail 主推 2fa 辅邮 邮箱" },
    "s16-G50851899": { cat: "email", sub: "email-gmail", title: "美区 Gmail 反重力普号", spec: "反重力", keys: "gmail 反重力 2fa rt 邮箱" },
  };

  const state = {
    brand: "featured",
    subtype: "all",
    store: "all",
    storeCategory: null,
    query: "",
    activeHit: 0,
    manual: "account",
    priceBand: "all",
    sortMode: "band",
    detailId: "",
  };

  let products = [];

  function $(id) { return document.getElementById(id); }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPrice(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "¥—";
    if (Number.isInteger(number)) return "¥" + String(number);
    return "¥" + String(number);
  }

  function stockLabel(item) {
    const label = item && (item.stockLabel || item.stock);
    return String(label || "").trim() || "库存充足";
  }

  function itemInStock(item) {
    if (!item) return false;
    if (item.inStock === false) return false;
    return !/缺货|售罄|无货|没货/.test(stockLabel(item));
  }

  function machineStock(item) {
    if (!itemInStock(item)) return 0;
    const match = stockLabel(item).match(/剩余\s*(\d+)\s*件/);
    if (match) return Number(match[1]);
    return 99;
  }

  function cleanFallback(title) {
    return String(title || "")
      .replace(/G、roK|gpok|Gr0k|GroK/gi, "Grok")
      .replace(/GP Plus|G Plus|G PLUS|G plus/g, "Plus")
      .replace(/秒冲/g, "秒充")
      .replace(/源头直供|源头厂家担保|源头产出|一手源头/g, "")
      .replace(/(?:店铺|尼克|雪诺|GG)?自营/g, "")
      .replace(/源头/g, "")
      .replace(/[【】\[\]（）()]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 28);
  }

  function detectCat(item) {
    const category = item.category || "";
    if (category.indexOf("ChatGPT 成品") !== -1) return "chatgpt-account";
    if (category.indexOf("ChatGPT 原号代充") !== -1) return "chatgpt-recharge";
    if (category.indexOf("Gemini") !== -1) return "gemini";
    if (category.indexOf("Claude") !== -1) return "claude";
    if (category.indexOf("Grok") !== -1) return "grok";
    if (category.indexOf("Team") !== -1) return "team";
    if (category.indexOf("Muse") !== -1) return "muse";
    if (category.indexOf("邮箱") !== -1) return "email";
    if (category.indexOf("API") !== -1) return "api";
    if (category.indexOf("AI工具") !== -1) return "tools";
    if (category.indexOf("接马") !== -1) return "jm";
    return "chatgpt-account";
  }

  function brandOf(cat) {
    if (cat === "chatgpt-account" || cat === "chatgpt-recharge") return "chatgpt";
    return cat;
  }

  function detectSubtype(item, cat) {
    const raw = ((item.title || "") + " " + (item.category || "") + " " + (item.delivery || "")).toLowerCase();
    if (cat === "chatgpt-account" || cat === "chatgpt-recharge") {
      if (/pro\s*\d|pro\s*5x|pro100|pro200|pro 5x/.test(raw) || /\bpro\b/.test(raw) && !/plus/.test(raw)) return "chatgpt-pro";
      if (/资格|日抛/.test(raw)) return "chatgpt-trial";
      if (cat === "chatgpt-recharge" || item.delivery === "原号代充") return "chatgpt-recharge";
      return "chatgpt-card";
    }
    if (cat === "gemini") {
      if (/ultra/.test(raw)) return "gemini-ultra";
      if (/学生/.test(raw)) return "gemini-student";
      return "gemini-pro";
    }
    if (cat === "claude") {
      if (/pro|ccpro/.test(raw)) return "claude-pro";
      if (/kyc|过验|已过|persona/.test(raw)) return "claude-verified";
      return "claude-plain";
    }
    if (cat === "grok") {
      if (/premium|4x/.test(raw)) return "grok-premium";
      if (/plus|蓝v/.test(raw)) return "grok-plus";
      return "grok-plain";
    }
    if (cat === "team") {
      if (/10x/.test(raw)) return "team-10x";
      if (/商业/.test(raw)) return "team-biz";
      return "team-solo";
    }
    if (cat === "muse") return item.delivery === "助力卡密" || /助力|卡密/.test(raw) ? "muse-boost" : "muse-account";
    if (cat === "email") return /gmail|谷歌/.test(raw) ? "email-gmail" : "email-outlook";
    return item.delivery || "all";
  }

  function storeLabel(item) { return item.store === "16688" ? "16688" : "链动小铺"; }
  function storeClass(item) { return item.store === "16688" ? "s16" : "ld"; }
  function couponLabel(item) { return item.store === "16688" ? "满100减5 · 下单自动减" : "满50减2 / 满100减5 / 满200减12 · 下单自动减"; }

  function factList(item) {
    const raw = String(item.title || "");
    const facts = [];
    facts.push("交付方式：" + (item.delivery || "以商品页为准"));
    facts.push("下单店铺：" + storeLabel(item));
    const checks = [
      [/美区/, "标题标注地区：美区"],
      [/日区/, "标题标注地区：日区"],
      [/越南/, "标题标注地区：越南"],
      [/菲区|菲律宾/, "标题标注地区：菲区"],
      [/埃及/, "标题标注地区：埃及"],
      [/瑞典/, "标题标注地区：瑞典"],
      [/智利/, "标题标注地区：智利"],
      [/欧盟/, "标题标注地区：欧盟"],
      [/iOS|IOS/, "标题标注渠道：iOS"],
      [/独享/, "标题标注：独享"],
      [/账密|账号\+密码|帐密|张密/, "标题包含：账密"],
      [/2FA|2fa/, "标题包含：2FA"],
      [/\bRT\b|refreshToken|refresh/, "标题包含：RT"],
      [/Codex|codex/, "标题包含：Codex"],
      [/可开票|可开发票/, "标题标注：可开票"],
      [/不是成品号|充你的号|自己的号/, "标题说明：充到你自己的账号"],
    ];
    checks.forEach(function (pair) {
      if (pair[0].test(raw)) facts.push(pair[1]);
    });
    const warranty = raw.match(/质保[^，。|｜\]】\s]{0,16}/);
    if (warranty) facts.push("标题质保原文：" + warranty[0]);
    facts.push("店铺原标题：" + raw);
    return facts;
  }

  function usageSteps(item) {
    const delivery = item.delivery || "";
    if (delivery === "原号代充") {
      return [
        "打开商品页，确认这是充到你自己账号的代充或卡密，不是成品号。",
        "按商品页说明提交账号，或使用卡密自助激活。",
        "到账后登录原账号，确认会员状态和到期时间。",
      ];
    }
    if (delivery === "Team 席位") {
      return [
        "打开商品页，确认席位类型和需要提交的邮箱。",
        "按发货或页面说明接受邀请，加入对应工作空间。",
        "确认席位可用；到期与掉席处理以商品页为准。",
      ];
    }
    if (delivery === "助力卡密") {
      return [
        "下单后按店铺发货页获取卡密。",
        "按商品页说明使用助力卡密。",
        "留意标题中的号池数量提示，异常时带订单号到该店订单页联系本店。",
      ];
    }
    if (delivery === "邮箱账号") {
      return [
        "下单后按发货信息登录邮箱。",
        "如标题写明 2FA 或 RT，按发货内容完成验证。",
        "验收后尽快修改密码，并保存订单号。",
      ];
    }
    return [
      "打开商品页，核对标题中的交付内容和质保。",
      "下单后按发货信息登录，核对账号、密码及标题写明的 2FA、邮箱或 RT。",
      "验收后尽快修改密码；质保范围以商品页为准。",
    ];
  }

  function enrich(item) {
    const curated = CURATED_MAP[item.id];
    const cat = curated ? curated.cat : detectCat(item);
    const title = curated ? curated.title : cleanFallback(item.title);
    const spec = curated ? curated.spec : item.delivery || "";
    const subtype = curated ? curated.sub : detectSubtype(item, cat);
    const delivery = item.delivery || "";
    const hay = [
      title,
      spec,
      item.title,
      item.category,
      item.delivery,
      item.storeName,
      item.brand,
      item.id,
      curated ? curated.keys : "",
      item.store === "liandong" ? "链动 链动小铺 链动店" : "16688 16688店",
      cat.indexOf("chatgpt") === 0 ? "gpt chatgpt openai" : "",
      cat === "email" ? "邮箱 gmail outlook" : "",
      /muse/i.test(item.title||"") && /邀请|助力|卡密/.test(item.title||"") ? "muse邀请助力 muse 邀请 助力 邀请一次 助力卡密" : "",
      /拼车/.test(item.title||"") ? "plus拼车 拼车" : "",
      /日抛|质保1小时|质保1天/.test(item.title||"") && /plus/i.test(item.title||"") ? "plus日抛 日抛" : "",
      /codex/i.test(item.title||"") && /额度|点数|畅用|中转/.test(item.title||"") ? "codex额度 codex 额度 中转额度" : "",
    ]
      .join(" ")
      .toLowerCase();
    return Object.assign({}, item, {
      cat: cat,
      brandKey: brandOf(cat),
      subtype: subtype,
      delivery: delivery,
      displayTitle: title,
      spec: spec,
      hay: hay,
      facts: factList(item),
      steps: usageSteps({ delivery: delivery }),
    });
  }

  function matchesQuery(item, query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return true;
    const hayCompact = item.hay.replace(/\s+/g, "");
    return q.split(/\s+/).every(function (token) {
      return item.hay.indexOf(token) !== -1 || hayCompact.indexOf(token) !== -1;
    });
  }

  function inStore(item) {
    return state.store === "all" || item.store === state.store;
  }

  function featuredItems() {
    // 导航站分层精选：低价引流(<=80) + 主力(80-300) + 高端(300-3000)，便宜贵都有
    var groups=[
      {re:/muse.*(邀请|助力)/i,ex:/接马|成品号/i},
      {re:/codex.*(额度|点数|畅用)/i,ex:/接马|邀请/i},
      {re:/plus.*(日抛|质保1小时|质保1天|质保一天)/i,ex:/grok|gemini|非日抛|资格/i},
      {re:/拼车/i,ex:/资格/i},
      {re:/team.*(席位|2x|5x|10x|标准)/i,ex:/优惠码|协议支付|接马/i},
      {re:/plus.*(成品|独享)/i,ex:/grok|gr0k|gork|gemini|xai|资格|不是|拼车|日抛/i},
      {re:/gemini pro.*(号池|席位|家庭组|成品)/i,ex:/接马|资格/i},
      {re:/claude pro.*(成品|代充|充值)/i,ex:/普号|接马/i},
      {re:/plus.*(代充|直充|官方充值|卡充)/i,ex:/grok|gr0k|gork|gemini|xai|续费|资格|半价/i},
      {re:/pro\s*(5|10|20|50)x/i,ex:/接马/i},
      {re:/claude.*max/i,ex:/接马/i},
      {re:/gemini.*ultra/i,ex:/接马/i}
    ];
    var bands=[{lo:0.05,hi:80,n:12},{lo:80.01,hi:300,n:9},{lo:300.01,hi:3000,n:9}];
    var out=[],seen={};
    bands.forEach(function(band,tier){
      var pool=products.filter(function(item){return itemInStock(item)&&machineStock(item)>=1&&item.price>=band.lo&&item.price<=band.hi&&UNVERIFIED_PRODUCT_IDS.indexOf(item.id)===-1&&!/接马|邀请卡|visa|资格|半价资格|普号|不是成品|手动别购买|优惠码|office|microsoft/i.test(item.title);});
      var got=0;
      for(var round=0;round<4&&got<band.n;round++){
        groups.forEach(function(g){
          if(got>=band.n) return;
          var cand=pool.filter(function(i){return g.re.test(i.title)&&!g.ex.test(i.title)&&!seen[i.id];}).sort(function(a,b){return a.price-b.price;})[0];
          if(cand){seen[cand.id]=1;cand._tier=tier;out.push(cand);got++;}
        });
      }
    });
    return out.sort(function(a,b){return (a._tier-b._tier)||(a.price-b.price);}).slice(0,FEATURED_LIMIT);
  }

  function dedupeList(list){
    var seen={};
    return list.filter(function(i){const k=i.displayTitle.replace(/[0-9¥￥\s]/g,'').slice(0,18); if(seen[k])return false; seen[k]=1; return true;});
  }
  // 分类价格带：按该分类有货价格三分位，低价/主力/高端各20件，贵的不藏
  function bandSplit(list){
    var sorted=dedupeList(list.filter(function(i){return itemInStock(i)&&i.price>=0.05;}).sort(function(a,b){return a.price-b.price;}));
    if(sorted.length<=60){
      var t=Math.ceil(sorted.length/3);
      return {low:sorted.slice(0,t),main:sorted.slice(t,t*2),high:sorted.slice(t*2),all:sorted};
    }
    var low=sorted.slice(0,20);
    var highPool=sorted.filter(function(i){return i.price<=20000;});
    var high=(highPool.length>=20?highPool.slice(-20):sorted.slice(-20));
    var used={}; low.concat(high).forEach(function(i){used[i.id]=1;});
    var mid=Math.floor(sorted.length/2), main=[], step=0;
    while(main.length<20&&step<sorted.length){
      [mid+step,mid-step-1].forEach(function(idx){
        if(main.length<20&&idx>=0&&idx<sorted.length&&!used[sorted[idx].id]){used[sorted[idx].id]=1;main.push(sorted[idx]);}
      });
      step++;
    }
    main.sort(function(a,b){return a.price-b.price;});
    return {low:low,main:main,high:high,all:sorted};
  }
  function bandHead(label,items){
    if(!items.length) return "";
    return '<div class="band-head" style="grid-column:1/-1;padding:14px 14px 6px;font-weight:800;font-size:15px">'+label+' <span style="font-weight:400;color:#70736b;font-size:13px">¥'+items[0].price+' – ¥'+items[items.length-1].price+'</span></div>';
  }

  var SPECIAL_BRANDS={codex:/codex.*(额度|点数|畅用)/i,daypass:/plus.*(日抛|质保1天|质保一天|质保1小时)/i,carpool:/拼车/i};
  var SPECIAL_EX={codex:/接马|邀请/i,daypass:/grok|gemini|资格|不是成品|非日抛/i,carpool:/资格/i};
  function brandScope(storeKey) {
    let list;
    if (state.storeCategory) list = products.slice();
    else if (state.brand === "featured") list = featuredItems();
    else if (SPECIAL_BRANDS[state.brand]) list = products.filter(function(item){return SPECIAL_BRANDS[state.brand].test(item.title)&&!(SPECIAL_EX[state.brand]&&SPECIAL_EX[state.brand].test(item.title))&&!/好友邀请|邀请奖励|手动别购买/.test(item.title);});
    else if (state.brand === "all") list = products.slice();
    else list = products.filter(function (item) { return item.brandKey === state.brand; });
    if (state.storeCategory) list = list.filter(function (item) {
      return categoryKey(deriveStoreCategory(item)) === categoryKey(state.storeCategory.name);
    });
    if (storeKey && storeKey !== "all") list = list.filter(function (item) { return item.store === storeKey; });
    else if (!storeKey) list = list.filter(inStore);
    return list;
  }

  function scopedProducts() {
    return brandScope();
  }

  function matchesSubtype(item) {
    if (state.subtype === "all") return true;
    if (state.brand === "all") return item.delivery === state.subtype;
    return item.subtype === state.subtype;
  }

  function visibleProducts() {
    return scopedProducts().filter(matchesSubtype);
  }

  function searchHits(query) {
    return products.filter(function (item) { return itemInStock(item) && matchesQuery(item, query); }).sort(function(a,b){const as=itemInStock(a)?0:1,bs=itemInStock(b)?0:1; if(as!==bs)return as-bs; return a.price-b.price;});
  }

  function countBrand(key) {
    let list;
    if (key === "featured") list = featuredItems();
    else if (SPECIAL_BRANDS[key]) list = products.filter(function(item){return SPECIAL_BRANDS[key].test(item.title)&&!(SPECIAL_EX[key]&&SPECIAL_EX[key].test(item.title))&&!/好友邀请|邀请奖励|手动别购买/.test(item.title);});
    else if (key === "all") list = products.slice();
    else list = products.filter(function (item) { return item.brandKey === key; });
    return list.filter(inStore).length;
  }

  function showSubtypes() {
    return state.brand !== "featured" && !state.storeCategory;
  }

  function renderStoreCategories() {
    const brandRow = $("brand-row");
    if (brandRow) brandRow.innerHTML = BRANDS.map(function(b){return '<button class="chip" type="button" data-brand="'+b.key+'" aria-pressed="'+(state.brand===b.key&&!state.storeCategory?'true':'false')+'">'+escapeHtml(b.label)+'</button>';}).join("");
    const catRow = $("cat-row");
    if (!catRow) return;
    catRow.setAttribute("aria-label", "统一商品分类");
    catRow.setAttribute("role", "toolbar");
    catRow.innerHTML = UNIFIED_CATEGORIES.map(function (name, index) {
        const selected = state.storeCategory && categoryKey(state.storeCategory.name) === categoryKey(name);
        return '<button class="chip" type="button" data-category="' + index + '" aria-pressed="' + (selected ? "true" : "false") + '" aria-label="' + escapeHtml(name) + '">' + escapeHtml(name) + "</button>";
      }).join("");
    const navGrid = $("category-nav-grid");
    if (navGrid && products.length) {
      navGrid.innerHTML = UNIFIED_CATEGORIES.map(function (name, index) {
        let lo=null, hi=null;
        products.forEach(function(item){
          if(!itemInStock(item)||item.price<0.05||item.price>20000) return;
          if(categoryKey(deriveStoreCategory(item))!==categoryKey(name)) return;
          if(lo===null||item.price<lo) lo=item.price;
          if(hi===null||item.price>hi) hi=item.price;
        });
        const range = lo===null ? "进店查看" : ("¥"+lo+" 起 · 高端 ¥"+hi);
        return '<button class="nav-cat-card" type="button" data-category="'+index+'"><strong>'+escapeHtml(name)+'</strong><span>'+range+'</span></button>';
      }).join("");
    }
  }

  function rowHtml(item) {
    const spec = [item.delivery, item.spec].filter(Boolean).join(" · ");
    const inStock = itemInStock(item);
    return (
      '<div class="product-row" id="product-' + escapeHtml(item.id) + '" data-id="' + escapeHtml(item.id) +
      '" data-in-stock="' + (inStock ? "true" : "false") + '" data-stock="' + machineStock(item) + '">' +
      '<a class="row-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="store-tag ' + storeClass(item) + '">' + escapeHtml(storeLabel(item)) + "</span>" +
      '<span class="row-main"><span class="row-title">' + escapeHtml(item.displayTitle) +
      '</span><span class="row-spec">' + escapeHtml(spec) + '</span><span class="coupon-badge">' + escapeHtml(couponLabel(item)) + "</span></span>" +
      '<span class="row-stock">' + escapeHtml(stockLabel(item)) + "</span>" +
      '<span class="row-price">' + formatPrice(item.price) + "</span></a>" +
      '<button class="row-info" type="button" data-detail="' + escapeHtml(item.id) + '">说明</button>' +'</div>'
    );
  }

  function renderStoreLinks() {
    const ld = products.filter(function (item) { return item.store === "liandong"; }).length;
    const s16 = products.filter(function (item) { return item.store === "16688"; }).length;
    if ($("store-count-ld")) $("store-count-ld").textContent = ld + " 款";
    if ($("store-count-16")) $("store-count-16").textContent = s16 + " 款";
  }

  function renderPriceRow() {
    const row = $("price-row");
    if (!row) return;
    const show = !!(state.storeCategory || SPECIAL_BRANDS[state.brand] || state.brand==="all");
    row.hidden = !show;
    if (!show) { row.innerHTML=""; return; }
    const bands=[["all","全部价格带"],["low","低价引流"],["main","主力推荐"],["high","高端款"]];
    const sorts=[["band","按价格带"],["asc","价格低→高"],["desc","价格高→低"]];
    row.innerHTML = bands.map(function(b){return '<button class="chip" type="button" data-price-band="'+b[0]+'" aria-pressed="'+(state.priceBand===b[0])+'">'+b[1]+'</button>';}).join("")
      + sorts.map(function(s){return '<button class="chip" type="button" data-sort-mode="'+s[0]+'" aria-pressed="'+(state.sortMode===s[0])+'">'+s[1]+'</button>';}).join("");
  }
  function renderFilters() {
    renderPriceRow();
    const subRow = $("sub-row");
    const storeSwitch = $("store-switch");
    renderStoreCategories();
    if (storeSwitch) { storeSwitch.style.display = state.storeCategory ? "none" : "";
      storeSwitch.innerHTML = STORES.map(function (store) {
        const count = brandScope(store.key).filter(matchesSubtype).length;
        return (
          '<button type="button" data-store-filter="' + store.key + '" aria-pressed="' +
          (state.store === store.key ? "true" : "false") + '">' +
          escapeHtml(store.label) + " <em>" + count + "</em></button>"
        );
      }).join("");
    }
    if (subRow) {
      const open = showSubtypes();
      subRow.hidden = !open;
      if (!open) {
        state.subtype = "all";
        subRow.innerHTML = "";
        return;
      }
      const options = SUBTYPES[state.brand] || SUBTYPES.all;
      const scope = scopedProducts();
      const present = {};
      scope.forEach(function (item) {
        const key = state.brand === "all" ? item.delivery : item.subtype;
        if (key) present[key] = (present[key] || 0) + 1;
      });
      const visible = options.filter(function (item) {
        return item.key === "all" || present[item.key];
      });
      if (state.subtype !== "all" && !present[state.subtype]) state.subtype = "all";
      subRow.innerHTML = visible.map(function (item) {
        const count = item.key === "all" ? scope.length : present[item.key];
        return (
          '<button class="chip" type="button" data-subtype="' + item.key + '" aria-pressed="' +
          (state.subtype === item.key ? "true" : "false") + '">' +
          escapeHtml(item.label) + "</button>"
        );
      }).join("");
    }
  }

  function renderCatalog() {
    const root = $("product-list");
    if (!root) return;
    let list = visibleProducts().slice();
    let groupedHtml = null;
    if (state.storeCategory || SPECIAL_BRANDS[state.brand] || state.brand==="all") {
      const bands = bandSplit(list);
      if (state.sortMode === "asc") list = bands.all.slice(0,60);
      else if (state.sortMode === "desc") list = bands.all.slice(-60).reverse();
      else if (state.priceBand !== "all") list = bands[state.priceBand] || [];
      else {
        list = bands.low.concat(bands.main, bands.high);
        groupedHtml = bandHead("低价引流",bands.low)+bands.low.map(rowHtml).join("")
          + bandHead("主力推荐",bands.main)+bands.main.map(rowHtml).join("")
          + bandHead("高端款",bands.high)+bands.high.map(rowHtml).join("");
      }
    }
    if (state.brand==="featured" && !state.storeCategory) {
      const tiers=[[],[],[]]; list.forEach(function(i){tiers[i._tier||0].push(i);}); tiers.forEach(function(t){t.sort(function(a,b){return a.price-b.price;});});
      groupedHtml = bandHead("低价引流",tiers[0])+tiers[0].map(rowHtml).join("")
        + bandHead("主力推荐",tiers[1])+tiers[1].map(rowHtml).join("")
        + bandHead("高端款",tiers[2])+tiers[2].map(rowHtml).join("");
    }
    if (!(state.storeCategory || SPECIAL_BRANDS[state.brand] || state.brand==="all" || state.brand==="featured")) list = list.sort(function (a, b) {
      const as=itemInStock(a)?0:1, bs=itemInStock(b)?0:1; if(as!==bs) return as-bs; const aj=a.price<1?1:0, bj=b.price<1?1:0; if(aj!==bj) return aj-bj; return a.price-b.price;
    });
    root.innerHTML = (groupedHtml!==null ? groupedHtml : list.slice(0,200).map(rowHtml).join("")) + ((state.storeCategory || SPECIAL_BRANDS[state.brand] || state.brand==="all") ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:14px"><a href="'+STORE_CHAIN_URL+'" target="_blank" style="display:block;padding:16px;border-radius:14px;background:#0a7d4f;color:#fff;text-decoration:none;font-weight:800;text-align:center">逛链动小铺<br><span style="font-weight:400;font-size:13px">全部商品 · 点击进店</span></a><a href="'+STORE_16688_URL+'" target="_blank" style="display:block;padding:16px;border-radius:14px;background:#1a56db;color:#fff;text-decoration:none;font-weight:800;text-align:center">逛16688店铺<br><span style="font-weight:400;font-size:13px">全部商品 · 点击进店</span></a></div>' : "") + (list.length>200 ? '<p class="search-head">共 ' + list.length + ' 款，已显示前 200 款，请用上方搜索或分类缩小范围，点击商品直达详情页。</p>' : "");
    root.classList.toggle("is-split", list.length > 1);
    const current = BRANDS.find(function (brand) { return brand.key === state.brand; });
    if ($("list-title")) $("list-title").textContent = state.storeCategory ? state.storeCategory.name+" · 低价/主力/高端" : (state.brand==="featured" ? "精选 · 低价引流/主力/高端" : (current ? current.label : "商品目录"));
    if ($("empty-state")) $("empty-state").textContent = state.storeCategory ? "本站暂未收录或核实此分类的商品，请搜索商品或进入对应店铺查看。" : "当前筛选下没有商品。";
    if ($("empty-state")) $("empty-state").classList.toggle("is-visible", list.length === 0);
    renderFilters();
  }

  function renderSearchPanel(query) {
    const panel = $("search-panel");
    if (!panel) return;
    const q = String(query || "").trim();
    if (!q) {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    const hits = searchHits(q);
    panel.hidden = false;
    if (!hits.length) {
      panel.innerHTML = '<p class="search-empty">本站没有匹配商品，可去店铺浏览更多。</p><a class="search-store-link" href="' + STORE_16688_URL + '" target="_blank" rel="noopener noreferrer">逛16688店铺 · 查看全部商品 ↗</a>';
      return;
    }
    if (state.activeHit >= hits.length) state.activeHit = 0;
    panel.innerHTML =
      '<p class="search-head">找到 ' + hits.length + " 款 · 低价/主力/高端都有 · 点击直达对应商品页</p>" +
      (hits.some(function (item) { return item.store === "16688"; }) ? '<a class="search-store-link" href="' + STORE_16688_URL + '" target="_blank" rel="noopener noreferrer">逛16688店铺 · 查看全部商品 ↗</a>' : "") +
      (function(){ var b=bandSplit(hits); var picks=b.low.concat(b.main,b.high); return picks; })().map(function (item, index) {
        const spec = [item.delivery, item.spec].filter(Boolean).join(" · ");
        return (
          '<a class="search-hit' + (index === state.activeHit ? " is-active" : "") +
          '" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="store-tag ' + storeClass(item) + '">' + escapeHtml(storeLabel(item)) + "</span>" +
          "<span><p class=\"search-hit-title\">" + escapeHtml(item.displayTitle) +
          '</p><p class="search-hit-meta">' + escapeHtml(spec + " · " + stockLabel(item) + " · " + couponLabel(item)) +
          '</p></span><span class="search-hit-price">' + formatPrice(item.price) + "</span></a>"
        );
      }).join("");
  }

  function openTopMatch() {
    const input = $("hero-search");
    const hits = searchHits(input ? input.value : state.query);
    if (!hits.length) return;
    const item = hits[state.activeHit] || hits[0];
    window.open(item.url, "_blank", "noopener,noreferrer");
  }

  function applyQuery(query) {
    state.query = query;
    state.activeHit = 0;
    const input = $("hero-search");
    if (input && input.value !== query) input.value = query;
    renderSearchPanel(query);
  }

  function renderManual() {
    const tabs = $("manual-tabs");
    const panel = $("manual-panel");
    if (!tabs || !panel) return;
    const keys = ["account", "recharge", "team", "stores"];
    tabs.innerHTML = keys.map(function (key) {
      return (
        '<button class="chip" type="button" data-manual="' + key + '" aria-pressed="' +
        (state.manual === key ? "true" : "false") + '">' + escapeHtml(MANUAL[key].title) + "</button>"
      );
    }).join("");
    const current = MANUAL[state.manual] || MANUAL.account;
    panel.innerHTML =
      "<h3>" + escapeHtml(current.title) + "</h3><ul>" +
      current.items.map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("") +
      "</ul>";
  }

  function closeDrawer() {
    const root = $("drawer");
    if (!root) return;
    root.hidden = true;
    state.detailId = "";
    document.body.style.overflow = "";
  }

  function openDrawer(id) {
    const item = products.find(function (entry) { return entry.id === id; });
    const root = $("drawer");
    const body = $("drawer-body");
    const cta = $("drawer-cta");
    if (!item || !root || !body || !cta) return;
    state.detailId = id;
    $("drawer-title").textContent = item.displayTitle;
    $("drawer-store").className = "store-tag " + storeClass(item);
    $("drawer-store").textContent = storeLabel(item);
    body.innerHTML =
      '<div class="drawer-meta"><span class="drawer-chip">' + escapeHtml(item.category || "") +
      '</span><span class="drawer-chip">' + escapeHtml(item.delivery || "") +
      '</span><span class="drawer-chip">' + escapeHtml(stockLabel(item)) + "</span></div>" +
      '<p class="drawer-price">' + formatPrice(item.price) + "</p>" +
      '<p class="store-browse-hint">想看更多？点击下方进店浏览全部商品。</p>' +
      "<h3>商品详细说明</h3><ul>" +
      item.facts.map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("") +
      "</ul><h3>使用步骤</h3><ol>" +
      item.steps.map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("") +
      '</ol><p class="drawer-note">实时库存、价格和质保以店铺商品页为准。售后请在对应下单店铺订单页联系本店客服。</p>';
    cta.innerHTML =
      '<a href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">查看' +
      escapeHtml(storeLabel(item)) + "商品页 →</a>" +
      (item.store === "16688" ? '<a class="drawer-store-link" href="' + STORE_16688_URL + '" target="_blank" rel="noopener noreferrer">进16688店铺逛逛 · 查看全部商品 ↗</a>' : '<a class="drawer-store-link" href="' + STORE_CHAIN_URL + '" target="_blank" rel="noopener noreferrer">进链动小铺逛逛 · 查看全部商品 ↗</a>');
    root.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.hidden = false;
    toast.textContent = message;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () { toast.hidden = true; }, 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return; } catch (error) {}
    }
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(input);
    if (!ok) throw new Error("copy failed");
  }

  async function copyAgentCode() {
    try {
      await copyText(AGENT_CODE);
      showToast("已复制代理码 1212");
    } catch (error) {
      showToast("复制失败，请手动记下 1212");
    }
  }

  async function loadCatalog() {
    try {
      const response = await fetch("catalog.json", { cache: "no-store" });
      if (!response.ok) throw new Error("catalog fetch failed");
      return await response.json();
    } catch (error) {
      const embedded = $("catalog-data");
      if (embedded) return JSON.parse(embedded.textContent);
      throw error;
    }
  }

  function locateProduct(id) {
    state.brand = "all";
    state.subtype = "all";
    state.store = "all";
    state.storeCategory = null;
    renderCatalog();
    const row = document.getElementById("product-" + id);
    if (row) {
      row.classList.add("is-target");
      row.scrollIntoView({ behavior: "auto", block: "center" });
    }
  }

  function bindChrome() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", copyAgentCode);
    });
  }

  function bindHome() {
    document.body.addEventListener("click", function (event) {
      const detailBtn = event.target.closest("[data-detail]");
      if (detailBtn) {
        event.preventDefault();
        event.stopPropagation();
        openDrawer(detailBtn.getAttribute("data-detail"));
        return;
      }
      if (event.target.closest("[data-close-drawer]")) {
        closeDrawer();
        return;
      }
      const categoryBtn = event.target.closest("[data-store-category]");
      if (categoryBtn) {
        const parts = categoryBtn.getAttribute("data-store-category").split(":");
        const name = UNIFIED_CATEGORIES[Number(parts[1])];
        if (name) {
          state.storeCategory = { store: parts[0], name: name };
          state.store = parts[0];
          state.brand = "all";
          state.subtype = "all";
          renderCatalog();
          const panel = $("store-category-panel");
          if (panel) panel.open = false;
          const catalog = $("catalog");
          if (catalog) catalog.scrollIntoView({ behavior: "auto", block: "start" });
        }
        return;
      }
      const unifiedCategoryBtn = event.target.closest("[data-category]");
      if (unifiedCategoryBtn) {
        const selected = unifiedCategoryBtn.getAttribute("data-category");
        const catName = UNIFIED_CATEGORIES[Number(selected)];
        state.storeCategory = { name: catName };
        state.priceBand="all"; state.sortMode="band";
        state.brand = "all";
        state.store = "all";
        state.subtype = "all";
        renderCatalog();
        const lt = $("list-title"); if (lt) lt.scrollIntoView({behavior:"auto",block:"start"});
        return;
      }
      const bandBtn = event.target.closest("[data-price-band]");
      if (bandBtn) { state.priceBand = bandBtn.getAttribute("data-price-band"); state.sortMode="band"; renderCatalog(); return; }
      const sortBtn = event.target.closest("[data-sort-mode]");
      if (sortBtn) { state.sortMode = sortBtn.getAttribute("data-sort-mode"); if(state.sortMode!=="band") state.priceBand="all"; renderCatalog(); return; }
      const brandBtn = event.target.closest("[data-brand]");
      if (brandBtn) {
        state.brand = brandBtn.getAttribute("data-brand");
        state.storeCategory = null; state.priceBand="all"; state.sortMode="band";
        state.subtype = "all";
        renderCatalog();
        return;
      }
      const storeBtn = event.target.closest("[data-store-filter]");
      if (storeBtn) {
        state.store = storeBtn.getAttribute("data-store-filter");
        renderCatalog();
        return;
      }
      const subtypeBtn = event.target.closest("[data-subtype]");
      if (subtypeBtn) {
        state.subtype = subtypeBtn.getAttribute("data-subtype");
        renderCatalog();
        return;
      }
      const manualBtn = event.target.closest("[data-manual]");
      if (manualBtn) {
        state.manual = manualBtn.getAttribute("data-manual");
        renderManual();
        return;
      }
      const hot = event.target.closest("[data-hot]");
      if (hot) {
        applyQuery(hot.getAttribute("data-hot"));
        $("hero-search") && $("hero-search").focus();
        return;
      }
      if (!event.target.closest(".search-shell")) {
        const panel = $("search-panel");
        if (panel) panel.hidden = true;
      }
    });
    const input = $("hero-search");
    if (input) {
      input.addEventListener("input", function () { applyQuery(input.value); });
      input.addEventListener("focus", function () {
        if (input.value.trim()) renderSearchPanel(input.value);
      });
    }
    $("hero-search-form") &&
      $("hero-search-form").addEventListener("submit", function (event) {
        event.preventDefault();
        openTopMatch();
      });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const panel = $("search-panel");
        if (panel) panel.hidden = true;
        closeDrawer();
      }
      if (event.key === "Enter" && document.activeElement === input) {
        event.preventDefault();
        openTopMatch();
      }
      if ((event.key === "ArrowDown" || event.key === "ArrowUp") && document.activeElement === input) {
        const hits = searchHits(input.value);
        if (!hits.length) return;
        event.preventDefault();
        if (event.key === "ArrowDown") state.activeHit = (state.activeHit + 1) % hits.length;
        else state.activeHit = (state.activeHit - 1 + hits.length) % hits.length;
        renderSearchPanel(input.value);
      }
    });
  }

  function highlightHash() {
    const hash = window.location.hash || "";
    if (hash.indexOf("#product-") !== 0) return;
    locateProduct(hash.slice("#product-".length));
  }

  async function initHome() {
    const catalog = await loadCatalog();
    products = (catalog.items || []).map(enrich);
        renderStoreLinks();
    renderCatalog();
    renderManual();
    bindHome();
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) applyQuery(params.get("q"));
    highlightHash();
    window.addEventListener("hashchange", highlightHash);
  }

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isWeChatOrQQ() {
    const ua = navigator.userAgent || "";
    return /MicroMessenger/i.test(ua) || /\bQQ\//i.test(ua);
  }

  function isIOS() {
    const ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }

  const pwaState = { deferred: null };

  function pwaLogoSrc() {
    return location.pathname.indexOf("/guides/") !== -1 ? "/assets/logo.webp" : "assets/logo.webp";
  }

  function ensurePwaSheet() {
    if ($("pwa-sheet")) return;
    const root = document.createElement("div");
    root.className = "pwa-root";
    root.id = "pwa-sheet";
    root.hidden = true;
    root.innerHTML =
      '<div class="pwa-backdrop" data-close-pwa></div>' +
      '<div class="pwa-panel" role="dialog" aria-modal="true" aria-labelledby="pwa-title">' +
      '<div class="pwa-handle" aria-hidden="true"></div>' +
      '<div class="pwa-top"><h2 id="pwa-title">添加到桌面</h2>' +
      '<button class="drawer-close" type="button" data-close-pwa aria-label="关闭添加到桌面">×</button></div>' +
      '<div class="pwa-preview"><img src="' + pwaLogoSrc() + '" width="64" height="64" alt="">' +
      "<div><strong>佩佩AI</strong><span>peipeiai.cc</span></div></div>" +
      '<div class="pwa-body" id="pwa-body"></div></div>';
    document.body.appendChild(root);
  }

  function renderPwaBody() {
    const body = $("pwa-body");
    if (!body) return;
    if (isWeChatOrQQ()) {
      body.innerHTML =
        '<p class="pwa-banner">当前在微信/QQ 内置浏览器中，请先点击右上角「···」选择「在默认浏览器中打开」，再添加到桌面。</p>' +
        '<div class="pwa-copy"><code>https://peipeiai.cc/</code>' +
        '<button class="btn btn-line" type="button" data-copy-home>复制链接</button></div>';
      return;
    }
    if (pwaState.deferred) {
      body.innerHTML =
        "<p>把佩佩AI放到手机桌面，下次打开更方便。商品和价格仍以页面最新内容为准。</p>" +
        '<div class="pwa-actions"><button class="btn btn-solid" type="button" data-pwa-install>一键添加到手机桌面</button></div>';
      return;
    }
    if (isIOS()) {
      body.innerHTML =
        "<p>在 iPhone / iPad 上，用 Safari 按下面两步添加：</p>" +
        '<ol class="pwa-steps"><li>点击浏览器底部「分享」图标</li>' +
        "<li>下滑点击「添加到主屏幕」，再点右上角「添加」</li></ol>";
      return;
    }
    body.innerHTML =
      "<p>在浏览器菜单中选择「添加到主屏幕」「安装应用」或「创建快捷方式」。也可以复制本店链接发给需要的人。</p>" +
      '<div class="pwa-copy"><code>https://peipeiai.cc/</code>' +
      '<button class="btn btn-line" type="button" data-copy-home>复制链接</button></div>';
  }

  function openPwaSheet() {
    ensurePwaSheet();
    renderPwaBody();
    const root = $("pwa-sheet");
    if (!root) return;
    root.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closePwaSheet() {
    const root = $("pwa-sheet");
    if (!root) return;
    root.hidden = true;
    if (!$("drawer") || $("drawer").hidden) document.body.style.overflow = "";
  }

  async function installPwa() {
    if (!pwaState.deferred) return;
    const promptEvent = pwaState.deferred;
    pwaState.deferred = null;
    promptEvent.prompt();
    try { await promptEvent.userChoice; } catch (error) {}
    closePwaSheet();
    syncAddHomeButton();
  }

  async function copyHomeLink() {
    try {
      await copyText("https://peipeiai.cc/");
      showToast("已复制 https://peipeiai.cc/");
    } catch (error) {
      showToast("复制失败，请手动记下 peipeiai.cc");
    }
  }

  function syncAddHomeButton() {
    const standalone = isStandalone();
    document.documentElement.classList.toggle("is-standalone", standalone);
    document.querySelectorAll("[data-open-pwa]").forEach(function (btn) {
      btn.hidden = standalone;
    });
  }

  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    const register = function () {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register);
  }

  function bindPwa() {
    ensurePwaSheet();
    syncAddHomeButton();
    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();
      pwaState.deferred = event;
    });
    window.addEventListener("appinstalled", function () {
      pwaState.deferred = null;
      syncAddHomeButton();
      closePwaSheet();
    });
    document.body.addEventListener("click", function (event) {
      if (event.target.closest("[data-open-pwa]")) {
        openPwaSheet();
        return;
      }
      if (event.target.closest("[data-close-pwa]")) {
        closePwaSheet();
        return;
      }
      if (event.target.closest("[data-pwa-install]")) {
        installPwa();
        return;
      }
      if (event.target.closest("[data-copy-home]")) {
        copyHomeLink();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closePwaSheet();
    });
    registerServiceWorker();
  }

  bindChrome();
  bindPwa();
  if ($("product-list")) {
    initHome().catch(function () {
      const empty = $("empty-state");
      if (empty) {
        empty.classList.add("is-visible");
        empty.textContent = "商品目录暂时无法读取，请稍后刷新，或直接进入链动小铺 / 16688。";
      }
    });
  }
})();
