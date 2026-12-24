(function () {
  const AGENT_CODE = "1212";
  const FEATURED_IDS = [
    "ld-utd3gg",
    "ld-3w93w9",
    "ld-z77het",
    "ld-d55xbi",
    "s16-G97418451",
    "ld-fk0tlq",
    "ld-93k1zl",
    "s16-G46023090",
    "s16-G70032947",
    "s16-G49137624",
  ];

  const CATEGORIES = [
    { key: "featured", label: "精选主打" },
    { key: "chatgpt-account", label: "ChatGPT 成品" },
    { key: "chatgpt-recharge", label: "ChatGPT 代充" },
    { key: "gemini", label: "Gemini" },
    { key: "claude", label: "Claude" },
    { key: "grok", label: "Grok" },
    { key: "team", label: "Team" },
    { key: "muse", label: "Muse" },
    { key: "email", label: "邮箱" },
    { key: "all", label: "全部" },
  ];

  const CURATED_MAP = {
    "ld-zbh5vo": { cat: "chatgpt-account", badge: "资格号", title: "Plus 2个月半价资格号", spec: "账密+2FA · 需自行开通", keys: "plus 资格 半价 2个月 2fa gpt chatgpt 成品" },
    "ld-66sxzq": { cat: "chatgpt-account", badge: "资格号", title: "Plus 3个月半价资格号", spec: "账密+2FA · 需自行开通", keys: "plus 资格 半价 3个月 2fa gpt chatgpt 成品" },
    "s16-G25508255": { cat: "chatgpt-account", badge: "成品号", title: "Plus 日抛成品号", spec: "UPI渠道 · 支持Codex · 保1h", keys: "plus 日抛 成品 upi codex rt gpt" },
    "s16-G89780272": { cat: "chatgpt-account", badge: "成品号", title: "Plus 独享成品（质保15天）", spec: "Codex免验证 · 30天长效邮箱", keys: "plus 独享 成品 15天 codex gpt" },
    "ld-lf1hdd": { cat: "chatgpt-account", badge: "成品号", title: "Plus 美区成品（质保24h）", spec: "美区实卡独享 · 可用Codex", keys: "plus 美区 成品 24h 实卡 codex gpt" },
    "s16-G73369811": { cat: "chatgpt-account", badge: "成品号", title: "Plus 独享成品（质保30天）", spec: "Codex免验证 · 双质保30天", keys: "plus 独享 成品 30天 codex gpt" },
    "ld-9tv0mo": { cat: "chatgpt-account", badge: "成品号", title: "Plus 越南实卡成品号", spec: "独享 · 全程质保订阅/封号", keys: "plus 越南 实卡 成品 gpt" },
    "ld-3w93w9": { cat: "chatgpt-account", badge: "成品号", title: "Plus 日区实卡成品号", spec: "支持Codex · 质保30天订阅/封号", keys: "plus 日区 实卡 成品 codex gpt" },
    "ld-utd3gg": { cat: "chatgpt-account", badge: "成品号", title: "Plus 美区实卡成品号", spec: "支持Codex · 质保28天订阅/封号", keys: "plus 美区 实卡 成品 codex gpt" },
    "ld-yypyfo": { cat: "chatgpt-account", badge: "成品号", title: "Plus 正规秒充成品号", spec: "独享成品 · 拍下自动发货", keys: "plus 秒充 成品 gpt" },
    "ld-dfwb2i": { cat: "chatgpt-recharge", badge: "原号代充", title: "ChatGPT Go 埃及区直充", spec: "月卡代充 · 质保1个月", keys: "chatgpt go 埃及 直充 代充 gpt" },
    "ld-u5anka": { cat: "chatgpt-recharge", badge: "自助卡密", title: "Plus 半价自助充值卡密", spec: "正规秒充 · 原号自助激活", keys: "plus 半价 卡密 自助 原号代充 gpt" },
    "ld-m56yb7": { cat: "chatgpt-recharge", badge: "原号代充", title: "Plus 菲区原号直充", spec: "月卡直充 · 质保1个月", keys: "plus 菲区 原号 直充 代充 gpt" },
    "ld-z77het": { cat: "chatgpt-recharge", badge: "原号代充", title: "Plus 本店渠道直充卡密", spec: "秒充到账 · 30天质保 · 可开票", keys: "plus 直充 卡密 原号代充 开票 gpt" },
    "ld-dazaw1": { cat: "chatgpt-recharge", badge: "Pro代充", title: "Pro 5x 渠道直充卡密", spec: "瑞典/智利区 · 30天质保 · 可开票", keys: "pro 5x 直充 卡密 gpt chatgpt" },
    "s16-G65673516": { cat: "chatgpt-recharge", badge: "Pro代充", title: "Pro 100 (5x) 菲区CDK秒充", spec: "24h自助 · 30天质保带账单", keys: "pro 100 5x 菲区 cdk 秒充 gpt" },
    "ld-8wkr0k": { cat: "chatgpt-recharge", badge: "Pro代充", title: "Pro 200 菲区原号直充", spec: "现货自动发 · 30天质保 · 可开票", keys: "pro 200 菲区 原号 直充 gpt" },
    "s16-G94794700": { cat: "gemini", badge: "学生卡密", title: "Gemini 学生 Plus 卡密", spec: "1次卡密 · 不过退回卡密", keys: "gemini 学生 plus 卡密" },
    "s16-G97418451": { cat: "gemini", badge: "原号代充", title: "Gemini Pro 20刀原号代充", spec: "iOS渠道 · 质保订阅30天", keys: "gemini pro 20刀 原号代充 ios" },
    "ld-fk0tlq": { cat: "gemini", badge: "原号代充", title: "Gemini Pro iOS自助代充", spec: "原号直充 · 质保1个月 · 可开票", keys: "gemini pro ios 自助 代充" },
    "ld-ggfwn0": { cat: "gemini", badge: "原号代充", title: "Gemini AI Pro 20刀直充", spec: "正规秒充 · 原号直充", keys: "gemini ai pro 20刀 直充" },
    "ld-hcs39q": { cat: "gemini", badge: "Ultra代充", title: "Google AI Ultra 5X 直充", spec: "iOS自助直充 · 原号升级", keys: "gemini google ultra 5x 直充 ios" },
    "ld-hi3q2z": { cat: "gemini", badge: "Ultra代充", title: "Gemini Ultra 20X 旗舰直充", spec: "欧盟个人号 · 掉标补 · 可开票", keys: "gemini ultra 20x 旗舰 直充" },
    "ld-7v2sfk": { cat: "claude", badge: "普号", title: "Claude Outlook 普号", spec: "普通成品号 · 拍下即用", keys: "claude outlook 普号" },
    "ld-8pei7c": { cat: "claude", badge: "成品号", title: "Claude 满月老Gmail成品", spec: "3-4年老Gmail · 美区手搓", keys: "claude gmail 满月 成品" },
    "s16-G62470903": { cat: "claude", badge: "过验普号", title: "Claude 过验普号（Outlook）", spec: "微软Outlook · 已过验证", keys: "claude 过验 普号 outlook" },
    "ld-w6nx50": { cat: "claude", badge: "过KYC", title: "Claude 过KYC普号", spec: "微软Outlook · 已过Persona", keys: "claude kyc persona 普号 outlook" },
    "ld-d55xbi": { cat: "claude", badge: "Pro成品", title: "Claude Pro 20刀成品月卡", spec: "美区成品号 · 质保订阅", keys: "claude pro 20刀 成品 月卡 ccpro" },
    "s16-G66788518": { cat: "claude", badge: "Pro成品", title: "Claude Pro 美区独享成品", spec: "独享 ccpro · 美区成品号", keys: "claude pro 美区 独享 ccpro" },
    "ld-m5u08n": { cat: "grok", badge: "普号", title: "Grok 长效稳定普号", spec: "长效微软邮箱 · 适合开订阅", keys: "grok 普号 微软" },
    "ld-zhuw4s": { cat: "grok", badge: "月卡成品", title: "Grok Plus + 蓝V 月卡", spec: "不含Bot · 成品月卡", keys: "grok plus 蓝v 月卡" },
    "ld-93k1zl": { cat: "grok", badge: "旗舰月卡", title: "Grok Premium 4X 月卡", spec: "蓝V + Bot + Grok 4X", keys: "grok premium 4x 月卡 蓝v bot" },
    "s16-G46023090": { cat: "team", badge: "独享席位", title: "Team 1X 个人独享席位", spec: "5X车头 · 独享车位不踢车", keys: "team 1x 席位 车头" },
    "s16-G87825850": { cat: "team", badge: "商业席位", title: "Team 商业版标准子席位", spec: "商业版子号 · 标准席位", keys: "team 商业 子席位" },
    "ld-4ugsxn": { cat: "team", badge: "10x席位", title: "Team 10x 席位（新车）", spec: "16点车 · 下单后1h炸车质保", keys: "team 10x 席位 新车" },
    "s16-G99001373": { cat: "muse", badge: "助力卡密", title: "Muse 助力卡密（1次）", spec: "10亿词元 · 自助卡密", keys: "muse 助力 卡密 1次 10亿" },
    "s16-G86844650": { cat: "muse", badge: "成品号", title: "Muse 10亿词元成品号", spec: "新号成品 · 质保首登", keys: "muse 成品 10亿" },
    "s16-G44596000": { cat: "muse", badge: "助力卡密", title: "Muse 助力卡密（30次）", spec: "300亿词元 · 自助卡密", keys: "muse 助力 卡密 30次 300亿" },
    "s16-G70032947": { cat: "muse", badge: "典藏老号", title: "Muse 310亿典藏老号", spec: "账密登录 · 质保首登24h", keys: "muse 310亿 典藏 老号" },
    "ld-f976di": { cat: "email", badge: "Outlook", title: "Outlook 邮箱普号", spec: "微软邮箱 · 即买即用", keys: "outlook 邮箱" },
    "ld-noi06j": { cat: "email", badge: "长效邮箱", title: "Outlook 长效邮箱（含RT）", spec: "含refreshToken · 可开票", keys: "outlook 长效 邮箱 rt refreshtoken" },
    "s16-G58846046": { cat: "email", badge: "Gmail", title: "美区个人 Gmail（带2FA）", spec: "稳定周号 · 独立环境产出", keys: "gmail 美区 2fa 邮箱" },
    "s16-G49137624": { cat: "email", badge: "主推Gmail", title: "Gmail 主推号（2FA+辅邮）", spec: "登录不弹扫码 · 全项目可测", keys: "gmail 主推 2fa 辅邮 邮箱" },
    "s16-G50851899": { cat: "email", badge: "反重力", title: "美区 Gmail 反重力普号", spec: "已过二验 · 带2FA+RT", keys: "gmail 反重力 2fa rt 邮箱" },
  };

  const CAT_LABEL = {
    "chatgpt-account": "ChatGPT 成品",
    "chatgpt-recharge": "ChatGPT 代充",
    gemini: "Gemini",
    claude: "Claude",
    grok: "Grok",
    team: "Team",
    muse: "Muse",
    email: "邮箱",
  };

  const state = {
    cat: "featured",
    query: "",
    activeHit: 0,
  };

  let products = [];

  function $(id) {
    return document.getElementById(id);
  }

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

  function cleanFallback(title) {
    return String(title || "")
      .replace(/G、roK|gpok|Gr0k|GroK/gi, "Grok")
      .replace(/GP Plus|G Plus|G PLUS|G plus/g, "Plus")
      .replace(/秒冲/g, "秒充")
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
    return "chatgpt-account";
  }

  function enrich(item) {
    const curated = CURATED_MAP[item.id];
    const cat = curated ? curated.cat : detectCat(item);
    const title = curated ? curated.title : cleanFallback(item.title);
    const spec = curated ? curated.spec : item.delivery || "";
    const badge = curated ? curated.badge : item.delivery || "在售";
    const hay = [
      title,
      spec,
      badge,
      item.title,
      item.category,
      item.delivery,
      item.storeName,
      item.brand,
      item.stock,
      item.id,
      curated ? curated.keys : "",
      CAT_LABEL[cat] || "",
      item.store === "liandong" ? "链动 链动小铺 链动店" : "16688 16688店",
      cat.indexOf("chatgpt") === 0 ? "gpt chatgpt openai plus" : "",
      cat === "email" ? "邮箱 gmail outlook" : "",
    ]
      .join(" ")
      .toLowerCase();
    return Object.assign({}, item, {
      cat: cat,
      badge: badge,
      displayTitle: title,
      spec: spec,
      hay: hay,
    });
  }

  function matchesQuery(item, query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return true;
    return q.split(/\s+/).every(function (token) {
      return item.hay.indexOf(token) !== -1;
    });
  }

  function searchHits(query) {
    return products.filter(function (item) {
      return matchesQuery(item, query);
    });
  }

  function visibleProducts() {
    if (state.cat === "featured") {
      return FEATURED_IDS.map(function (id) {
        return products.find(function (item) {
          return item.id === id;
        });
      }).filter(Boolean);
    }
    if (state.cat === "all") return products.slice();
    return products.filter(function (item) {
      return item.cat === state.cat;
    });
  }

  function cardHtml(item) {
    return (
      '<a class="product-card" id="product-' +
      escapeHtml(item.id) +
      '" href="' +
      escapeHtml(item.url) +
      '" target="_blank" rel="noopener noreferrer" data-id="' +
      escapeHtml(item.id) +
      '">' +
      '<div class="card-top"><span class="badge">' +
      escapeHtml(item.badge) +
      '</span><span class="stock"><i aria-hidden="true"></i>' +
      escapeHtml(item.stock || "在售") +
      "</span></div>" +
      "<h3>" +
      escapeHtml(item.displayTitle) +
      "</h3>" +
      '<p class="spec">' +
      escapeHtml(item.spec) +
      " · " +
      escapeHtml(item.storeName) +
      "</p>" +
      '<div class="card-foot"><span class="price">' +
      formatPrice(item.price) +
      '</span><span class="buy">去下单 →</span></div></a>'
    );
  }

  function countFor(key) {
    if (key === "featured") return FEATURED_IDS.length;
    if (key === "all") return products.length;
    return products.filter(function (item) {
      return item.cat === key;
    }).length;
  }

  function renderTabs() {
    const row = $("tab-row");
    if (!row) return;
    row.innerHTML = CATEGORIES.map(function (cat) {
      const count = countFor(cat.key);
      const label = cat.key === "featured" ? cat.label : cat.label + " (" + count + ")";
      return (
        '<button class="tab-btn" type="button" data-cat="' +
        cat.key +
        '" aria-pressed="' +
        (state.cat === cat.key ? "true" : "false") +
        '">' +
        escapeHtml(label) +
        "</button>"
      );
    }).join("");
  }

  function renderCatalog() {
    const grid = $("product-grid");
    if (!grid) return;
    const list = visibleProducts();
    grid.innerHTML = list.map(cardHtml).join("");
    const count = $("match-count");
    if (count) {
      if (state.cat === "featured") count.textContent = "当前展示 " + list.length + " 款主打，全站共 " + products.length + " 款可搜索。";
      else count.textContent = "当前显示 " + list.length + " / " + products.length + " 款在售商品";
    }
    const empty = $("empty-state");
    if (empty) empty.classList.toggle("is-visible", list.length === 0);
    const expand = $("expand-all");
    if (expand) expand.hidden = state.cat !== "featured";
    const title = $("catalog-title");
    if (title) {
      const current = CATEGORIES.find(function (cat) {
        return cat.key === state.cat;
      });
      title.textContent = current ? current.label : "精选主打";
    }
    renderTabs();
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
      panel.innerHTML = '<p class="search-empty">没有匹配商品。试试 ChatGPT Plus、Claude Pro、成品、代充、Team、16688 或链动。</p>';
      return;
    }
    if (state.activeHit >= hits.length) state.activeHit = 0;
    panel.innerHTML = hits
      .map(function (item, index) {
        return (
          '<a class="search-hit' +
          (index === state.activeHit ? " is-active" : "") +
          '" href="' +
          escapeHtml(item.url) +
          '" target="_blank" rel="noopener noreferrer">' +
          "<div><p class=\"search-hit-title\">" +
          escapeHtml(item.displayTitle) +
          '</p><p class="search-hit-meta">' +
          escapeHtml(CAT_LABEL[item.cat] || item.category) +
          " · " +
          escapeHtml(item.storeName) +
          '</p></div><span class="search-hit-price">' +
          formatPrice(item.price) +
          '</span><span class="search-hit-buy">去下单 →</span></a>'
        );
      })
      .join("");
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
    state.cat = "all";
    renderCatalog();
    const card = document.getElementById("product-" + id);
    if (card) {
      card.classList.add("is-target");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function bindChrome() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", copyAgentCode);
    });
  }

  function bindHome() {
    $("tab-row") &&
      $("tab-row").addEventListener("click", function (event) {
        const btn = event.target.closest("[data-cat]");
        if (!btn) return;
        state.cat = btn.getAttribute("data-cat");
        renderCatalog();
      });
    $("expand-all") &&
      $("expand-all").addEventListener("click", function () {
        state.cat = "all";
        renderCatalog();
        $("catalog") && $("catalog").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    const input = $("hero-search");
    if (input) {
      input.addEventListener("input", function () {
        applyQuery(input.value);
      });
      input.addEventListener("focus", function () {
        if (input.value.trim()) renderSearchPanel(input.value);
      });
    }
    $("hero-search-form") &&
      $("hero-search-form").addEventListener("submit", function (event) {
        event.preventDefault();
        openTopMatch();
      });
    document.querySelectorAll("[data-hot]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        applyQuery(chip.getAttribute("data-hot"));
        input && input.focus();
      });
    });
    document.body.addEventListener("click", function (event) {
      if (!event.target.closest(".search-shell") && !event.target.closest("[data-hot]")) {
        const panel = $("search-panel");
        if (panel) panel.hidden = true;
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const panel = $("search-panel");
        if (panel) panel.hidden = true;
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
    renderCatalog();
    bindHome();
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) applyQuery(params.get("q"));
    highlightHash();
    window.addEventListener("hashchange", highlightHash);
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
