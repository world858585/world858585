(function () {
  const AGENT_CODE = "1212";
  const STORE_LINKS = {
    liandong: "https://wzyp.cn/shop/RHWKFSFQ",
    "16688": "https://www.16688.com.cn/shop/S469191",
  };

  const BRANDS = {
    chatgpt: { key: "chatgpt", label: "ChatGPT", tab: "ChatGPT 全能主力", short: "全能主力" },
    claude: { key: "claude", label: "Claude", tab: "Claude 代码长文", short: "代码长文" },
    gemini: { key: "gemini", label: "Gemini", tab: "Gemini 多模生态", short: "多模生态" },
    grok: { key: "grok", label: "Grok", tab: "Grok 实时检索", short: "实时检索" },
    team: { key: "team", label: "Team", tab: "Team 独享席位", short: "独享席位" },
    muse: { key: "muse", label: "Muse", tab: "Muse 词元助力", short: "词元助力" },
    email: { key: "email", label: "海外邮箱", tab: "海外邮箱 基础配套", short: "基础配套" },
  };

  const FULFILL_LABEL = {
    account: "成品号",
    recharge: "原号代充",
    team: "Team 席位",
    code: "卡密",
  };

  const ICONS = {
    chatgpt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M12 3.1 19 7.1v9.8L12 20.9 5 16.9V7.1L12 3.1Z"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M12 8.1a3.9 3.9 0 1 1 0 7.8 3.9 3.9 0 0 1 0-7.8Z"/><path fill="currentColor" d="M12 10.4a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2Z"/></svg>',
    claude: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.4 13.1 8l4.7-3.4-2.2 4.8 5.4.2-4.6 2.8 3.2 4.4-5-2.1L12 21.6l-2.6-6.9-5 2.1 3.2-4.4L3 9.6l5.4-.2L6.2 4.6 10.9 8 12 2.4Z"/></svg>',
    gemini: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.2c.4 3.8 2.2 6.4 5.8 7.8-3.6 1.4-5.4 4-5.8 7.8-.4-3.8-2.2-6.4-5.8-7.8C9.8 8.6 11.6 6 12 2.2Z"/></svg>',
    grok: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path fill="currentColor" d="M7.1 16.8 15.8 5.9l1.6 1.2-8.7 10.9-1.6-1.2Z"/><path fill="currentColor" d="M14.8 16.6 16.6 18l-1.1 1.4-1.8-1.4 1.1-1.4Z"/></svg>',
    muse: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M3.2 9.2c2.2-3.4 3.8-3.4 6 0s3.8 3.4 6 0 3.8-3.4 5.6-.8"/><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M3.2 15.2c2.2-3.4 3.8-3.4 6 0s3.8 3.4 6 0 3.8-3.4 5.6-.8"/></svg>',
    team: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8.2" cy="8" r="2.6" fill="currentColor"/><circle cx="15.8" cy="8" r="2.6" fill="currentColor"/><path fill="currentColor" d="M3.6 18.8c.5-3.1 2.5-4.8 4.6-4.8s4.1 1.7 4.6 4.8H3.6Zm8.2 0c.3-2 1.4-3.5 3-4.2 1.8.8 3 2.4 3.4 4.2h-6.4Z"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.7" d="M3.6 7.2h16.8v10.4H3.6z"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="m4.2 7.8 7.8 5.4 7.8-5.4"/><rect x="15.6" y="3.4" width="4.4" height="3.4" rx="0.6" fill="currentColor"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10.5 3.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm0 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm8.8 13.1-1.4 1.4-3.3-3.3 1.4-1.4 3.3 3.3Z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.6 20 6v6.2c0 4.6-3.2 8.1-8 9.2-4.8-1.1-8-4.6-8-9.2V6l8-3.4Zm0 2.2L6 7.1v5.1c0 3.4 2.2 6.1 6 7.1 3.8-1 6-3.7 6-7.1V7.1l-6-2.3Z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.2 2.4 5.6 13.1h5.1L9.8 21.6l8.6-11.4h-5.3l.1-7.8Z"/></svg>',
    stores: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 5.5h7.2v13H4v-13Zm8.8 0H20v13h-7.2v-13ZM6 8v2.2h3.2V8H6Zm8.8 0v2.2H18V8h-3.2Z"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8.2 3.5h9.3v12.2H8.2V3.5Zm-2.7 3.2h1.5v10.8h8.8v1.5H5.5V6.7Z"/></svg>',
    home: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3.4 21 11h-2.2v8.4h-5.1v-5.2h-3.4v5.2H5.2V11H3L12 3.4Z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.2 7.2V6.4A4.8 4.8 0 0 1 12 1.6a4.8 4.8 0 0 1 4.8 4.8v.8H20v13.2H4V7.2h3.2Zm1.8 0h6V6.4A3 3 0 0 0 12 3.4a3 3 0 0 0-3 3v.8Z"/></svg>',
    wand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m14.8 3.2 1.3 2.7 2.7 1.3-2.7 1.3-1.3 2.7-1.3-2.7L10.8 7.2l2.7-1.3 1.3-2.7ZM5.4 12.2l8.8 8.8 1.6-1.6-8.8-8.8-1.6 1.6Zm-.8-3.4 1.1 2.2 2.2 1.1-2.2 1.1-1.1 2.2-1.1-2.2L1.3 12.1l2.2-1.1 1.1-2.2Z"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M5 4.2h6.2c1.2 0 2.2.5 2.8 1.3.6-.8 1.6-1.3 2.8-1.3H23v14.4h-6.2c-.9 0-1.6.3-2.2.8V6.8c-.5-.6-1.2-.9-2.2-.9H5v12.6h6.2c1 0 1.7.3 2.2.9v1.8c-.8-.7-1.8-1.1-3-1.1H3.2V4.2H5Z"/></svg>',
    handshake: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3.4 10.2 8 6.8l3.2 2.2 1.6-1.2 3.4 2.4 4.4-2.2 1.2 2.2-5.2 2.6-3.3-2.3-1.5 1.1 4.6 3.3-1.4 1.8-5.4-3.9-2.4 1.8-3.8-2.4Z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.2 5.2 20 12l-6.8 6.8-1.5-1.5 4.2-4.2H4v-2.2h12l-4.2-4.2 1.4-1.5Z"/></svg>',
  };

  const DISPLAY_TITLES = {
    "ld-hi3q2z": "Gemini Ultra 20X 原号代充",
    "ld-u5anka": "ChatGPT Plus 半价自助卡密",
    "ld-m56yb7": "ChatGPT Plus 菲区直充月卡",
    "ld-dfwb2i": "ChatGPT Go 埃及区直充月卡",
    "ld-hcs39q": "Gemini Ultra 5X iOS 自助充值",
    "ld-93k1zl": "Grok Premium 月卡 · 蓝V+Bot",
    "ld-zhuw4s": "Grok Plus 月卡 · 含蓝V",
    "ld-d55xbi": "Claude Pro 月卡成品号 · 美区",
    "ld-w6nx50": "Claude 普号 · Outlook 已过验证",
    "ld-7v2sfk": "Claude Outlook 普号",
    "ld-3w93w9": "ChatGPT Plus 月卡成品号 · 日区实卡",
    "ld-lf1hdd": "ChatGPT Plus 月卡成品号 · 美区实卡",
    "ld-66sxzq": "ChatGPT Plus 资格号 · 3个月",
    "ld-zbh5vo": "ChatGPT Plus 资格号 · 2个月",
    "ld-yypyfo": "ChatGPT Plus 成品号",
    "ld-noi06j": "Outlook 长效邮箱 · 含 Token",
    "ld-m5u08n": "Grok 稳定普号 · 微软邮箱",
    "ld-f976di": "Outlook 邮箱账号",
    "ld-fk0tlq": "Gemini Pro 原号代充 · iOS",
    "ld-ggfwn0": "Gemini Pro 原号直充 · 月卡",
    "ld-4ugsxn": "Team 10x 席位 · 新车第一轮",
    "ld-utd3gg": "ChatGPT Plus 成品号 · 美区实卡",
    "ld-9tv0mo": "ChatGPT Plus 成品号 · 越南实卡",
    "ld-8pei7c": "Claude 成品号 · 老 Gmail",
    "ld-8wkr0k": "ChatGPT Pro 200 菲区直充",
    "ld-dazaw1": "ChatGPT Pro 5X 卡密直充",
    "ld-z77het": "ChatGPT Plus 卡密直充 · 30天",
    "s16-G46023090": "Team 单席位 · 5X 车头",
    "s16-G49137624": "Gmail 邮箱 · 2FA 双保险",
    "s16-G58846046": "Gmail 美区邮箱 · 带 2FA",
    "s16-G50851899": "Gmail 美区邮箱 · 已过二验",
    "s16-G70032947": "Muse 成品号 · 310亿 Token",
    "s16-G87825850": "Team 子号标准席位",
    "s16-G25508255": "ChatGPT Plus 成品号 · 日抛",
    "s16-G86844650": "Muse 成品号 · 10亿 Token",
    "s16-G44596000": "Muse 助力卡密 · 30次",
    "s16-G99001373": "Muse 助力卡密 · 1次",
    "s16-G89780272": "ChatGPT Plus 独享成品号 · 15天",
    "s16-G73369811": "ChatGPT Plus 独享成品号 · 30天",
    "s16-G62470903": "Claude 普号 · Outlook",
    "s16-G66788518": "Claude Pro 成品号 · 美区独享",
    "s16-G97418451": "Gemini Pro 原号代充 · iOS",
    "s16-G94794700": "Gemini 学生卡密 · 1次",
    "s16-G65673516": "ChatGPT Pro 5X 菲区卡密",
  };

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
    if (Number.isInteger(number)) return "¥" + number.toLocaleString("zh-CN");
    return "¥" + number.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function detectBrandKey(item) {
    const title = item.title || "";
    const category = item.category || "";
    if (/grok|gr0k|g、rok|gpok/i.test(title)) return "grok";
    if (/邮箱/.test(category) || item.delivery === "邮箱账号") return "email";
    if (/Team/i.test(category) || /team|车头|席位/i.test(title)) return "team";
    if (/claude|ccpro/i.test(title)) return "claude";
    if (/gemini|google ai/i.test(title)) return "gemini";
    if (/muse/i.test(title)) return "muse";
    return "chatgpt";
  }

  function detectFulfillment(item) {
    const title = item.title || "";
    const delivery = item.delivery || "";
    if (delivery === "Team 席位") return "team";
    if (delivery === "助力卡密") return "code";
    if (delivery === "原号代充") return "recharge";
    if (delivery === "成品号" || delivery === "邮箱账号") return "account";
    if (/team|车位|席位/i.test(title)) return "team";
    if (/自助卡密|助力卡密/.test(title)) return "code";
    if (/原号代充|直充|秒充|秒冲|卡密充值/.test(title)) return "recharge";
    return "account";
  }

  function cleanRaw(title) {
    return String(title || "")
      .replace(/G、roK|gpok|Gr0k|GroK/gi, "Grok")
      .replace(/GP Plus|G Plus|G PLUS|G plus/g, "ChatGPT Plus")
      .replace(/秒冲/g, "秒充")
      .replace(/[🇵🇭^]/g, "")
      .replace(/（源头）|\(源头\)|推荐指数：|限时秒杀！！|【不会用不要拍】/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildSpecTags(item) {
    const title = item.title || "";
    const tags = [];
    const warranty = title.match(/质保\s*(\d+)\s*天|(\d+)\s*天.*?质保|双质保\s*(\d+)\s*天|质保一个月|质保\s*24\s*H|质保首登/);
    if (/双质保\s*30\s*天|质保30天|全程质保订阅和封号/.test(title)) tags.push("30天双质保");
    else if (/双质保\s*15\s*天/.test(title)) tags.push("15天双质保");
    else if (/质保\s*28\s*天/.test(title)) tags.push("28天质保");
    else if (/质保订阅\s*30\s*天|质保一个月|质保一个月订阅/.test(title)) tags.push("质保一个月");
    else if (/质保\s*24\s*H|保1小时/.test(title)) tags.push("短时质保");
    else if (/质保首登/.test(title)) tags.push("质保首登");
    else if (/质保/.test(title) || warranty) tags.push("质保见商品页");
    if (/codex/i.test(title)) tags.push("支持 Codex");
    if (/2fa/i.test(title)) tags.push("含 2FA");
    if (/独享/.test(title)) tags.push("独享");
    if (/蓝V|蓝v/.test(title)) tags.push("含蓝V");
    if (/开票|发票/.test(title)) tags.push("可开票");
    if (/实卡/.test(title)) tags.push("实卡支付");
    if (/成品号/.test(title) && tags.length < 3) tags.push(/独享/.test(title) ? "独享成品号" : "成品号");
    if (item.delivery === "原号代充" && tags.length < 3) tags.push("原号代充");
    if (item.delivery === "Team 席位" && tags.length < 3) tags.push("Team 席位");
    if (item.delivery === "助力卡密" && tags.length < 3) tags.push("自助卡密");
    if (item.delivery === "邮箱账号" && tags.length < 3) tags.push("邮箱账号");
    if (/日区/.test(title)) tags.push("日区");
    if (/美区/.test(title)) tags.push("美区");
    if (/菲区|菲律宾/.test(title)) tags.push("菲区");
    if (/iOS|IOS/.test(title)) tags.push("iOS 渠道");
    const unique = [];
    tags.forEach(function (tag) {
      if (unique.indexOf(tag) === -1) unique.push(tag);
    });
    [FULFILL_LABEL[detectFulfillment(item)] || item.delivery, item.storeName].forEach(function (tag) {
      if (unique.length < 2 && tag && unique.indexOf(tag) === -1) unique.push(tag);
    });
    return unique.slice(0, 3);
  }

  function fallbackTitle(item, brandKey, fulfillmentType) {
    const brand = BRANDS[brandKey] ? BRANDS[brandKey].label : "商品";
    const fulfill = FULFILL_LABEL[fulfillmentType] || "";
    return (brand + " " + fulfill).trim();
  }

  function enrichProduct(item) {
    const brandKey = detectBrandKey(item);
    const fulfillmentType = detectFulfillment(item);
    const displayTitle = DISPLAY_TITLES[item.id] || fallbackTitle(item, brandKey, fulfillmentType);
    return Object.assign({}, item, {
      brandKey: brandKey,
      fulfillmentType: fulfillmentType,
      displayTitle: displayTitle,
      specTags: buildSpecTags(item),
      rawTitle: item.title,
      cleanedTitle: cleanRaw(item.title),
    });
  }

  function haystack(item) {
    const bits = [
      item.rawTitle,
      item.displayTitle,
      item.category,
      item.delivery,
      item.storeName,
      item.brand,
      item.stock,
      item.id,
      BRANDS[item.brandKey] ? BRANDS[item.brandKey].label : "",
      FULFILL_LABEL[item.fulfillmentType] || "",
    ];
    if (item.brandKey === "chatgpt") bits.push("gpt chatgpt openai gp plus go pro");
    if (item.brandKey === "claude") bits.push("claude ccpro");
    if (item.brandKey === "gemini") bits.push("gemini google ultra");
    if (item.brandKey === "grok") bits.push("grok xai gpok");
    if (item.brandKey === "muse") bits.push("muse token 词元 助力");
    if (item.brandKey === "email") bits.push("邮箱 email mail gmail outlook");
    if (item.brandKey === "team") bits.push("team 车位 席位");
    if (item.store === "liandong") bits.push("链动 链动小铺");
    return bits.join(" ").toLowerCase();
  }

  function deliveryNotes(item) {
    if (item.fulfillmentType === "account" && item.brandKey === "email") {
      return ["核对邮箱能否登录，以及是否含 2FA 或辅助邮箱。", "验收后尽快改密，并接管验证方式。", "质保与交付内容以店铺商品页文字为准。"];
    }
    if (item.fulfillmentType === "account") {
      return ["成品号发货后请及时修改密码，并妥善保存 2FA。", "先核对账号、密码、邮箱是否与商品说明一致。", "质保是否覆盖订阅或封号，以对应商品页为准。"];
    }
    if (item.fulfillmentType === "recharge") {
      return ["原号代充请保持账号当前无冲突订阅。", "是否需要提供登录信息，以该商品页说明为准。", "完成后用原账号确认会员状态和到期时间。"];
    }
    if (item.fulfillmentType === "team") {
      return ["Team 席位请按商品质保周期使用。", "常见做法是邀请你自己的邮箱加入工作空间。", "不要把席位理解成独享整号，具体以商品页为准。"];
    }
    return ["按商品页完成自助兑换或卡密使用。", "先看号池数量或使用次数说明。", "卡密类商品不要直接套用成品号验收步骤。"];
  }

  function whyRecommend(item, fulfill) {
    if (fulfill === "account") return "不想折腾注册和海外支付，选带质保说明的成品号更省心。";
    if (fulfill === "recharge") return "已有常用账号、想保留历史记录时，原号代充更合适。";
    if (fulfill === "team") return "能接受工作空间形态时，Team 席位通常标价更低。";
    return "需要自助兑换或助力次数时，先看卡密商品的号池说明。";
  }

  const state = {
    query: "",
    brand: "all",
    store: "all",
    fulfill: "all",
    sort: "featured",
    wizardBrand: "",
    wizardFulfill: "",
    sheetId: "",
    overlayOpen: false,
  };

  let products = [];

  function $(id) {
    return document.getElementById(id);
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.hidden = false;
    toast.textContent = message;
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.hidden = true;
    }, 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {}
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

  function matchesQuery(item, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = item._hay;
    return q.split(/\s+/).every(function (token) {
      return hay.indexOf(token) !== -1;
    });
  }

  function filteredProducts() {
    const list = products.filter(function (item) {
      if (state.brand !== "all" && item.brandKey !== state.brand) return false;
      if (state.store !== "all" && item.store !== state.store) return false;
      if (state.fulfill !== "all" && item.fulfillmentType !== state.fulfill) return false;
      if (!matchesQuery(item, state.query)) return false;
      return true;
    });
    if (state.sort === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
    return list;
  }

  function brandStats(brandKey) {
    const list = products.filter(function (item) { return item.brandKey === brandKey; });
    const min = list.reduce(function (acc, item) { return Math.min(acc, item.price); }, Infinity);
    return { count: list.length, min: min };
  }

  function priceRange(predicate) {
    const list = products.filter(predicate);
    if (!list.length) return "暂无在售";
    const min = Math.min.apply(null, list.map(function (item) { return item.price; }));
    const max = Math.max.apply(null, list.map(function (item) { return item.price; }));
    if (min === max) return formatPrice(min);
    return formatPrice(min) + " – " + formatPrice(max);
  }

  function productCard(item, extraClass) {
    const brand = BRANDS[item.brandKey];
    return (
      '<article class="product-card' + (extraClass ? " " + extraClass : "") + '" id="product-' + escapeHtml(item.id) + '" data-id="' + escapeHtml(item.id) + '" data-brand="' + item.brandKey + '">' +
        '<div class="product-accent"></div>' +
        '<div class="product-body">' +
          '<div class="product-top">' +
            '<span class="brand-badge">' + ICONS[item.brandKey] + escapeHtml(brand.label) + "</span>" +
            '<div class="meta-pills"><span class="mini-pill">' + escapeHtml(FULFILL_LABEL[item.fulfillmentType]) + '</span><span class="mini-pill">' + escapeHtml(item.storeName) + "</span></div>" +
          "</div>" +
          "<h3>" + escapeHtml(item.displayTitle) + "</h3>" +
          '<div class="spec-row">' + item.specTags.map(function (tag) { return '<span class="spec-tag">' + escapeHtml(tag) + "</span>"; }).join("") + "</div>" +
          '<div class="product-foot">' +
            '<div class="price">' + formatPrice(item.price) + "</div>" +
            '<div class="card-actions">' +
              '<button class="btn btn-line" type="button" data-open-sheet="' + escapeHtml(item.id) + '">详情</button>' +
              '<a class="btn btn-solid" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">前往下单 ↗</a>' +
            "</div>" +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function renderBrandTabs() {
    const row = $("brand-tabs");
    if (!row) return;
    const tabs = [{ key: "all", tab: "全部 (" + products.length + ")" }].concat(
      Object.keys(BRANDS).map(function (key) {
        const count = products.filter(function (item) { return item.brandKey === key; }).length;
        return { key: key, tab: BRANDS[key].tab + " (" + count + ")" };
      })
    );
    row.innerHTML = tabs.map(function (tab) {
      return '<button class="tab-btn" type="button" data-brand="' + tab.key + '" aria-pressed="' + (state.brand === tab.key ? "true" : "false") + '">' + escapeHtml(tab.tab) + "</button>";
    }).join("");
  }

  function renderCatalog() {
    const grid = $("product-grid");
    if (!grid) return;
    const list = filteredProducts();
    grid.innerHTML = list.map(function (item) { return productCard(item); }).join("");
    const count = $("match-count");
    if (count) count.textContent = "当前显示 " + list.length + " / " + products.length + " 款在售商品";
    const empty = $("empty-state");
    if (empty) empty.classList.toggle("is-visible", list.length === 0);
    renderBrandTabs();
    document.querySelectorAll("[data-fulfill]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-fulfill") === state.fulfill ? "true" : "false");
    });
  }

  function renderHeroRails() {
    const keys = ["chatgpt", "claude", "gemini", "grok"];
    const rail = $("brand-rail");
    const strip = $("brand-strip");
    const html = keys.map(function (key) {
      const stats = brandStats(key);
      const brand = BRANDS[key];
      return { key: key, brand: brand, stats: stats };
    });
    if (rail) {
      rail.innerHTML = "<p class=\"hero-kicker\">主力品牌实时起价</p>" + html.map(function (row) {
        return '<button class="rail-row" type="button" data-jump-brand="' + row.key + '">' + ICONS[row.key] + "<div><strong>" + row.brand.label + " · " + row.brand.short + "</strong><span>在售 " + row.stats.count + " 款</span></div><div class=\"rail-price\">" + (row.stats.count ? formatPrice(row.stats.min) + " 起" : "暂无") + "</div></button>";
      }).join("");
    }
    if (strip) {
      strip.innerHTML = html.map(function (row) {
        return '<button class="brand-quick" type="button" data-jump-brand="' + row.key + '"><strong>' + row.brand.label + "</strong><span>" + row.stats.count + " 款 · " + (row.stats.count ? formatPrice(row.stats.min) + " 起" : "暂无") + "</span></button>";
      }).join("");
    }
  }

  function renderCompare() {
    const account = $("range-account");
    const recharge = $("range-recharge");
    const team = $("range-team");
    if (account) account.textContent = priceRange(function (item) { return item.delivery === "成品号"; });
    if (recharge) recharge.textContent = priceRange(function (item) { return item.delivery === "原号代充"; });
    if (team) team.textContent = priceRange(function (item) { return item.delivery === "Team 席位" || item.fulfillmentType === "team"; });
  }

  function renderStores() {
    const ld = products.filter(function (item) { return item.store === "liandong"; }).length;
    const s16 = products.filter(function (item) { return item.store === "16688"; }).length;
    const ldNode = $("store-count-ld");
    const s16Node = $("store-count-16");
    if (ldNode) ldNode.textContent = "当前在售 " + ld + " 款";
    if (s16Node) s16Node.textContent = "当前在售 " + s16 + " 款";
  }

  function wizardMatches() {
    return products.filter(function (item) {
      if (state.wizardBrand === "team") return item.brandKey === "team" || item.fulfillmentType === "team";
      if (state.wizardBrand === "muse") {
        if (item.brandKey !== "muse" && item.brandKey !== "email") return false;
      } else if (state.wizardBrand && item.brandKey !== state.wizardBrand) {
        return false;
      }
      if (!state.wizardFulfill) return true;
      if (state.wizardFulfill === "value") return item.fulfillmentType === "team" || item.fulfillmentType === "code";
      return item.fulfillmentType === state.wizardFulfill;
    });
  }

  function updateWizardAvailability() {
    const brand = state.wizardBrand;
    document.querySelectorAll("[data-wizard-fulfill]").forEach(function (btn) {
      const fulfill = btn.getAttribute("data-wizard-fulfill");
      const available = products.some(function (item) {
        const brandOk = !brand || (brand === "muse" ? item.brandKey === "muse" || item.brandKey === "email" : brand === "team" ? item.brandKey === "team" || item.fulfillmentType === "team" : item.brandKey === brand);
        if (!brandOk) return false;
        if (fulfill === "value") return item.fulfillmentType === "team" || item.fulfillmentType === "code";
        return item.fulfillmentType === fulfill;
      });
      btn.disabled = Boolean(brand) && !available;
    });
  }

  function renderWizard() {
    const box = $("wizard-results");
    if (!box) return;
    updateWizardAvailability();
    if (!state.wizardBrand || !state.wizardFulfill) {
      box.innerHTML = '<p class="why-note">先选品牌，再选交付方式，下面会列出 2–3 款当前在售商品。</p>';
      return;
    }
    const list = wizardMatches().slice().sort(function (a, b) { return a.price - b.price; }).slice(0, 3);
    if (!list.length) {
      box.innerHTML = '<p class="why-note">当前组合暂无在售商品，请换一种交付方式。</p>';
      return;
    }
    box.innerHTML = '<p class="why-note">' + escapeHtml(whyRecommend(list[0], list[0].fulfillmentType)) + "</p><div class=\"rec-grid\">" + list.map(function (item) { return productCard(item); }).join("") + "</div>";
  }

  function openSheet(id) {
    const item = products.find(function (entry) { return entry.id === id; });
    const root = $("sheet-root");
    if (!item || !root) return;
    state.sheetId = id;
    root.hidden = false;
    document.body.style.overflow = "hidden";
    $("sheet-brand").innerHTML = ICONS[item.brandKey] + " " + escapeHtml(BRANDS[item.brandKey].label);
    $("sheet-title").textContent = item.displayTitle;
    $("sheet-price").textContent = formatPrice(item.price);
    $("sheet-store").textContent = item.storeName + " · " + FULFILL_LABEL[item.fulfillmentType];
    $("sheet-tags").innerHTML = item.specTags.map(function (tag) { return '<span class="spec-tag">' + escapeHtml(tag) + "</span>"; }).join("");
    $("sheet-raw").textContent = item.rawTitle;
    $("sheet-notes").innerHTML = deliveryNotes(item).map(function (line) { return "<li>" + escapeHtml(line) + "</li>"; }).join("");
    const buy = $("sheet-buy");
    buy.href = item.url;
    buy.textContent = "前往" + item.storeName + "下单 ↗";
    $("sheet-close").focus();
  }

  function closeSheet() {
    const root = $("sheet-root");
    if (!root) return;
    root.hidden = true;
    state.sheetId = "";
    document.body.style.overflow = "";
  }

  function jumpToBrand(brandKey) {
    state.brand = brandKey;
    state.query = "";
    const hero = $("hero-search");
    const catalogSearch = $("catalog-search");
    if (hero) hero.value = "";
    if (catalogSearch) catalogSearch.value = "";
    renderCatalog();
    const catalog = $("catalog");
    if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyQuery(query, scroll) {
    state.query = query;
    const hero = $("hero-search");
    const catalogSearch = $("catalog-search");
    if (hero && hero.value !== query) hero.value = query;
    if (catalogSearch && catalogSearch.value !== query) catalogSearch.value = query;
    renderCatalog();
    renderDropdown(query);
    if (scroll) {
      const catalog = $("catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderDropdown(query) {
    const dropdown = $("hero-dropdown");
    if (!dropdown) return;
    if (!query.trim()) {
      dropdown.hidden = true;
      dropdown.innerHTML = "";
      return;
    }
    const hits = products.filter(function (item) { return matchesQuery(item, query); }).slice(0, 6);
    dropdown.hidden = false;
    if (!hits.length) {
      dropdown.innerHTML = '<p class="why-note">没有匹配商品。试试 ChatGPT、Claude、Grok 或店铺名。</p>';
      return;
    }
    dropdown.innerHTML = hits.map(function (item) {
      return '<button class="search-hit" type="button" data-open-sheet="' + escapeHtml(item.id) + '"><p class="search-hit-title">' + escapeHtml(item.displayTitle) + '</p><div class="search-hit-meta">' + escapeHtml(item.storeName) + " · " + formatPrice(item.price) + "</div></button>";
    }).join("");
  }

  function resetFilters() {
    state.query = "";
    state.brand = "all";
    state.store = "all";
    state.fulfill = "all";
    state.sort = "featured";
    if ($("hero-search")) $("hero-search").value = "";
    if ($("catalog-search")) $("catalog-search").value = "";
    if ($("store-filter")) $("store-filter").value = "all";
    if ($("sort-filter")) $("sort-filter").value = "featured";
    renderCatalog();
  }

  function highlightHashProduct() {
    const hash = window.location.hash || "";
    if (hash.indexOf("#product-") !== 0) return;
    const id = hash.slice("#product-".length);
    resetFilters();
    const card = document.getElementById("product-" + id);
    if (card) {
      card.classList.add("is-target");
      card.scrollIntoView({ block: "center" });
    }
    openSheet(id);
  }

  function setBottomActive() {
    const links = document.querySelectorAll(".bottom-nav [data-nav]");
    if (!links.length) return;
    const ids = ["hero", "catalog", "wizard", "guides", "partner"];
    let current = "hero";
    ids.forEach(function (id) {
      const node = document.getElementById(id);
      if (!node) return;
      if (node.getBoundingClientRect().top < 140) current = id;
    });
    if (document.body.classList.contains("guide-page")) current = "guides";
    links.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === current);
    });
  }

  function bindChrome() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", copyAgentCode);
    });
    const overlay = $("search-overlay");
    const overlayInput = $("overlay-search");
    document.querySelectorAll("[data-open-search]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if ($("hero-search")) {
          $("hero-search").focus();
          $("hero").scrollIntoView({ behavior: "smooth" });
          return;
        }
        if (overlay) {
          overlay.hidden = false;
          overlayInput && overlayInput.focus();
        }
      });
    });
    if (overlay) {
      overlay.addEventListener("click", function (event) {
        if (event.target === overlay) overlay.hidden = true;
      });
    }
    if (overlayInput) {
      overlayInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          window.location.href = "/?q=" + encodeURIComponent(overlayInput.value) + "#catalog";
        }
      });
    }
    window.addEventListener("scroll", setBottomActive, { passive: true });
    setBottomActive();
  }

  function bindHome() {
    $("brand-tabs") && $("brand-tabs").addEventListener("click", function (event) {
      const btn = event.target.closest("[data-brand]");
      if (!btn) return;
      state.brand = btn.getAttribute("data-brand");
      renderCatalog();
    });
    document.querySelectorAll("[data-fulfill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.fulfill = btn.getAttribute("data-fulfill");
        renderCatalog();
      });
    });
    $("store-filter") && $("store-filter").addEventListener("change", function () {
      state.store = $("store-filter").value;
      renderCatalog();
    });
    $("sort-filter") && $("sort-filter").addEventListener("change", function () {
      state.sort = $("sort-filter").value;
      renderCatalog();
    });
    $("reset-filters") && $("reset-filters").addEventListener("click", resetFilters);
    $("hero-search") && $("hero-search").addEventListener("input", function () {
      applyQuery($("hero-search").value, false);
    });
    $("catalog-search") && $("catalog-search").addEventListener("input", function () {
      applyQuery($("catalog-search").value, false);
    });
    $("hero-search-form") && $("hero-search-form").addEventListener("submit", function (event) {
      event.preventDefault();
      applyQuery($("hero-search").value, true);
    });
    document.querySelectorAll("[data-hot]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        applyQuery(chip.getAttribute("data-hot"), true);
      });
    });
    document.body.addEventListener("click", function (event) {
      const jump = event.target.closest("[data-jump-brand]");
      if (jump) jumpToBrand(jump.getAttribute("data-jump-brand"));
      const sheetBtn = event.target.closest("[data-open-sheet]");
      if (sheetBtn) {
        event.preventDefault();
        openSheet(sheetBtn.getAttribute("data-open-sheet"));
      }
      const card = event.target.closest(".product-card");
      if (card && !event.target.closest("a") && !event.target.closest("button")) {
        openSheet(card.getAttribute("data-id"));
      }
      const filterFulfill = event.target.closest("[data-compare-fulfill]");
      if (filterFulfill) {
        state.fulfill = filterFulfill.getAttribute("data-compare-fulfill");
        state.brand = "all";
        renderCatalog();
        $("catalog").scrollIntoView({ behavior: "smooth" });
      }
    });
    document.querySelectorAll("[data-wizard-brand]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.wizardBrand = btn.getAttribute("data-wizard-brand");
        state.wizardFulfill = "";
        document.querySelectorAll("[data-wizard-brand]").forEach(function (node) {
          node.setAttribute("aria-pressed", node === btn ? "true" : "false");
        });
        document.querySelectorAll("[data-wizard-fulfill]").forEach(function (node) {
          node.setAttribute("aria-pressed", "false");
        });
        renderWizard();
      });
    });
    document.querySelectorAll("[data-wizard-fulfill]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        state.wizardFulfill = btn.getAttribute("data-wizard-fulfill");
        document.querySelectorAll("[data-wizard-fulfill]").forEach(function (node) {
          node.setAttribute("aria-pressed", node === btn ? "true" : "false");
        });
        renderWizard();
      });
    });
    $("sheet-close") && $("sheet-close").addEventListener("click", closeSheet);
    $("sheet-backdrop") && $("sheet-backdrop").addEventListener("click", closeSheet);
    $("sheet-copy") && $("sheet-copy").addEventListener("click", copyAgentCode);
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeSheet();
        if ($("search-overlay")) $("search-overlay").hidden = true;
        if ($("hero-dropdown")) $("hero-dropdown").hidden = true;
      }
    });
    const findBtn = document.querySelector('[data-nav="catalog"]');
    if (findBtn) {
      findBtn.addEventListener("click", function (event) {
        event.preventDefault();
        const input = $("catalog-search") || $("hero-search");
        if (input) input.focus();
        $("catalog") && $("catalog").scrollIntoView({ behavior: "smooth" });
      });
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

  async function initHome() {
    const catalog = await loadCatalog();
    products = (catalog.items || []).map(enrichProduct);
    products.forEach(function (item) { item._hay = haystack(item); });
    renderHeroRails();
    renderCompare();
    renderStores();
    renderCatalog();
    renderWizard();
    bindHome();
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) applyQuery(params.get("q"), true);
    highlightHashProduct();
    if (window.location.hash && window.location.hash.indexOf("#product-") !== 0) {
      const target = document.querySelector(window.location.hash);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    }
    window.addEventListener("hashchange", highlightHashProduct);
  }

  bindChrome();
  if ($("product-grid")) {
    initHome().catch(function () {
      const empty = $("empty-state");
      if (empty) {
        empty.classList.add("is-visible");
        empty.textContent = "商品目录暂时无法读取，请稍后刷新，或直接进入链动小铺 / 16688。";
      }
    });
  }
})();
