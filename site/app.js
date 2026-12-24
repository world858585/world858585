(function () {
  const AGENT_CODE = "1212";
  const FEATURED_IDS = [
    "ld-utd3gg",
    "s16-G73369811",
    "ld-z77het",
    "ld-d55xbi",
    "s16-G97418451",
    "ld-93k1zl",
    "s16-G46023090",
    "s16-G70032947",
  ];

  const BRANDS = [
    { key: "featured", label: "精选" },
    { key: "chatgpt", label: "ChatGPT" },
    { key: "claude", label: "Claude" },
    { key: "gemini", label: "Gemini" },
    { key: "grok", label: "Grok" },
    { key: "team", label: "Team 席位" },
    { key: "muse", label: "Muse" },
    { key: "email", label: "海外邮箱" },
    { key: "all", label: "全部" },
  ];

  const DELIVERIES = [
    { key: "all", label: "全部方式" },
    { key: "成品号", label: "成品号" },
    { key: "原号代充", label: "原号代充" },
    { key: "Team 席位", label: "Team 席位" },
    { key: "助力卡密", label: "助力卡密" },
    { key: "邮箱账号", label: "邮箱账号" },
  ];

  const STORES = [
    { key: "all", label: "全部店铺" },
    { key: "liandong", label: "链动小铺" },
    { key: "16688", label: "16688" },
  ];

  const CURATED_MAP = {
    "ld-zbh5vo": { cat: "chatgpt-account", title: "Plus 2个月半价资格号", spec: "账密+2FA · 需自行开通", keys: "plus 资格 半价 2个月 2fa gpt chatgpt 成品" },
    "ld-66sxzq": { cat: "chatgpt-account", title: "Plus 3个月半价资格号", spec: "账密+2FA · 需自行开通", keys: "plus 资格 半价 3个月 2fa gpt chatgpt 成品" },
    "s16-G25508255": { cat: "chatgpt-account", title: "Plus 日抛成品号", spec: "UPI渠道 · 支持Codex · 保1h", keys: "plus 日抛 成品 upi codex rt gpt" },
    "s16-G89780272": { cat: "chatgpt-account", title: "Plus 独享成品（质保15天）", spec: "Codex免验证 · 30天长效邮箱", keys: "plus 独享 成品 15天 codex gpt" },
    "ld-lf1hdd": { cat: "chatgpt-account", title: "Plus 美区成品（质保24h）", spec: "美区实卡独享 · 可用Codex", keys: "plus 美区 成品 24h 实卡 codex gpt" },
    "s16-G73369811": { cat: "chatgpt-account", title: "Plus 独享成品（质保30天）", spec: "Codex免验证 · 双质保30天", keys: "plus 独享 成品 30天 codex gpt" },
    "ld-9tv0mo": { cat: "chatgpt-account", title: "Plus 越南实卡成品号", spec: "独享 · 全程质保订阅/封号", keys: "plus 越南 实卡 成品 gpt" },
    "ld-3w93w9": { cat: "chatgpt-account", title: "Plus 日区实卡成品号", spec: "支持Codex · 质保30天订阅/封号", keys: "plus 日区 实卡 成品 codex gpt" },
    "ld-utd3gg": { cat: "chatgpt-account", title: "Plus 美区实卡成品号", spec: "支持Codex · 质保28天订阅/封号", keys: "plus 美区 实卡 成品 codex gpt" },
    "ld-yypyfo": { cat: "chatgpt-account", title: "Plus 正规秒充成品号", spec: "独享成品 · 拍下自动发货", keys: "plus 秒充 成品 gpt" },
    "ld-dfwb2i": { cat: "chatgpt-recharge", title: "ChatGPT Go 埃及区直充", spec: "月卡代充 · 质保1个月", keys: "chatgpt go 埃及 直充 代充 gpt" },
    "ld-u5anka": { cat: "chatgpt-recharge", title: "Plus 半价自助充值卡密", spec: "正规秒充 · 原号自助激活", keys: "plus 半价 卡密 自助 原号代充 gpt" },
    "ld-m56yb7": { cat: "chatgpt-recharge", title: "Plus 菲区原号直充", spec: "月卡直充 · 质保1个月", keys: "plus 菲区 原号 直充 代充 gpt" },
    "ld-z77het": { cat: "chatgpt-recharge", title: "Plus 本店渠道直充卡密", spec: "秒充到账 · 30天质保 · 可开票", keys: "plus 直充 卡密 原号代充 开票 gpt" },
    "ld-dazaw1": { cat: "chatgpt-recharge", title: "Pro 5x 渠道直充卡密", spec: "瑞典/智利区 · 30天质保 · 可开票", keys: "pro 5x 直充 卡密 gpt chatgpt" },
    "s16-G65673516": { cat: "chatgpt-recharge", title: "Pro 100 (5x) 菲区CDK秒充", spec: "24h自助 · 30天质保带账单", keys: "pro 100 5x 菲区 cdk 秒充 gpt" },
    "ld-8wkr0k": { cat: "chatgpt-recharge", title: "Pro 200 菲区原号直充", spec: "现货自动发 · 30天质保 · 可开票", keys: "pro 200 菲区 原号 直充 gpt" },
    "s16-G94794700": { cat: "gemini", title: "Gemini 学生 Plus 卡密", spec: "1次卡密 · 不过退回卡密", keys: "gemini 学生 plus 卡密" },
    "s16-G97418451": { cat: "gemini", title: "Gemini Pro 20刀原号代充", spec: "iOS渠道 · 质保订阅30天", keys: "gemini pro 20刀 原号代充 ios" },
    "ld-fk0tlq": { cat: "gemini", title: "Gemini Pro iOS自助代充", spec: "原号直充 · 质保1个月 · 可开票", keys: "gemini pro ios 自助 代充" },
    "ld-ggfwn0": { cat: "gemini", title: "Gemini AI Pro 20刀直充", spec: "正规秒充 · 原号直充", keys: "gemini ai pro 20刀 直充" },
    "ld-hcs39q": { cat: "gemini", title: "Google AI Ultra 5X 直充", spec: "iOS自助直充 · 原号升级", keys: "gemini google ultra 5x 直充 ios" },
    "ld-hi3q2z": { cat: "gemini", title: "Gemini Ultra 20X 旗舰直充", spec: "欧盟个人号 · 掉标补 · 可开票", keys: "gemini ultra 20x 旗舰 直充" },
    "ld-7v2sfk": { cat: "claude", title: "Claude Outlook 普号", spec: "普通成品号 · 拍下即用", keys: "claude outlook 普号" },
    "ld-8pei7c": { cat: "claude", title: "Claude 满月老Gmail成品", spec: "3-4年老Gmail · 美区手搓", keys: "claude gmail 满月 成品" },
    "s16-G62470903": { cat: "claude", title: "Claude 过验普号（Outlook）", spec: "微软Outlook · 已过验证", keys: "claude 过验 普号 outlook" },
    "ld-w6nx50": { cat: "claude", title: "Claude 过KYC普号", spec: "微软Outlook · 已过Persona", keys: "claude kyc persona 普号 outlook" },
    "ld-d55xbi": { cat: "claude", title: "Claude Pro 20刀成品月卡", spec: "美区成品号 · 质保订阅", keys: "claude pro 20刀 成品 月卡 ccpro" },
    "s16-G66788518": { cat: "claude", title: "Claude Pro 美区独享成品", spec: "独享 ccpro · 美区成品号", keys: "claude pro 美区 独享 ccpro" },
    "ld-m5u08n": { cat: "grok", title: "Grok 长效稳定普号", spec: "长效微软邮箱 · 适合开订阅", keys: "grok 普号 微软" },
    "ld-zhuw4s": { cat: "grok", title: "Grok Plus + 蓝V 月卡", spec: "不含Bot · 成品月卡", keys: "grok plus 蓝v 月卡" },
    "ld-93k1zl": { cat: "grok", title: "Grok Premium 4X 月卡", spec: "蓝V + Bot + Grok 4X", keys: "grok premium 4x 月卡 蓝v bot" },
    "s16-G46023090": { cat: "team", title: "Team 1X 个人独享席位", spec: "5X车头 · 独享车位不踢车", keys: "team 1x 席位 车头" },
    "s16-G87825850": { cat: "team", title: "Team 商业版标准子席位", spec: "商业版子号 · 标准席位", keys: "team 商业 子席位" },
    "ld-4ugsxn": { cat: "team", title: "Team 10x 席位（新车）", spec: "16点车 · 下单后1h炸车质保", keys: "team 10x 席位 新车" },
    "s16-G99001373": { cat: "muse", title: "Muse 助力卡密（1次）", spec: "10亿词元 · 自助卡密", keys: "muse 助力 卡密 1次 10亿" },
    "s16-G86844650": { cat: "muse", title: "Muse 10亿词元成品号", spec: "新号成品 · 质保首登", keys: "muse 成品 10亿" },
    "s16-G44596000": { cat: "muse", title: "Muse 助力卡密（30次）", spec: "300亿词元 · 自助卡密", keys: "muse 助力 卡密 30次 300亿" },
    "s16-G70032947": { cat: "muse", title: "Muse 310亿典藏老号", spec: "账密登录 · 质保首登24h", keys: "muse 310亿 典藏 老号" },
    "ld-f976di": { cat: "email", title: "Outlook 邮箱普号", spec: "微软邮箱 · 即买即用", keys: "outlook 邮箱" },
    "ld-noi06j": { cat: "email", title: "Outlook 长效邮箱（含RT）", spec: "含refreshToken · 可开票", keys: "outlook 长效 邮箱 rt refreshtoken" },
    "s16-G58846046": { cat: "email", title: "美区个人 Gmail（带2FA）", spec: "稳定周号 · 独立环境产出", keys: "gmail 美区 2fa 邮箱" },
    "s16-G49137624": { cat: "email", title: "Gmail 主推号（2FA+辅邮）", spec: "登录不弹扫码 · 全项目可测", keys: "gmail 主推 2fa 辅邮 邮箱" },
    "s16-G50851899": { cat: "email", title: "美区 Gmail 反重力普号", spec: "已过二验 · 带2FA+RT", keys: "gmail 反重力 2fa rt 邮箱" },
  };

  const state = {
    brand: "featured",
    delivery: "all",
    store: "all",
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

  function brandOf(item) {
    if (item.cat === "chatgpt-account" || item.cat === "chatgpt-recharge") return "chatgpt";
    return item.cat;
  }

  function storeLabel(item) {
    return item.store === "16688" ? "16688" : "链动小铺";
  }

  function storeClass(item) {
    return item.store === "16688" ? "s16" : "ld";
  }

  function enrich(item) {
    const curated = CURATED_MAP[item.id];
    const cat = curated ? curated.cat : detectCat(item);
    const title = curated ? curated.title : cleanFallback(item.title);
    const spec = curated ? curated.spec : item.delivery || "";
    const delivery = item.delivery || "";
    const hay = [
      title,
      spec,
      item.title,
      item.category,
      item.delivery,
      item.storeName,
      item.brand,
      item.stock,
      item.id,
      curated ? curated.keys : "",
      item.store === "liandong" ? "链动 链动小铺 链动店" : "16688 16688店",
      cat.indexOf("chatgpt") === 0 ? "gpt chatgpt openai plus" : "",
      cat === "email" ? "邮箱 gmail outlook" : "",
    ]
      .join(" ")
      .toLowerCase();
    return Object.assign({}, item, {
      cat: cat,
      brandKey: brandOf({ cat: cat }),
      delivery: delivery,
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

  function inStore(item) {
    return state.store === "all" || item.store === state.store;
  }

  function featuredItems() {
    return FEATURED_IDS.map(function (id) {
      return products.find(function (item) {
        return item.id === id;
      });
    }).filter(Boolean);
  }

  function scopedProducts() {
    let list;
    if (state.brand === "featured") list = featuredItems();
    else if (state.brand === "all") list = products.slice();
    else list = products.filter(function (item) { return item.brandKey === state.brand; });
    return list.filter(inStore);
  }

  function visibleProducts() {
    return scopedProducts().filter(function (item) {
      return state.delivery === "all" || item.delivery === state.delivery;
    });
  }

  function searchHits(query) {
    return products.filter(function (item) {
      return matchesQuery(item, query);
    });
  }

  function countBrand(key) {
    let list;
    if (key === "featured") list = featuredItems();
    else if (key === "all") list = products.slice();
    else list = products.filter(function (item) { return item.brandKey === key; });
    return list.filter(inStore).length;
  }

  function rowHtml(item) {
    const spec = [item.delivery, item.spec].filter(Boolean).join(" · ");
    const stock = item.stock ? ' <span class="row-stock">' + escapeHtml(item.stock) + "</span>" : "";
    return (
      '<a class="product-row" id="product-' +
      escapeHtml(item.id) +
      '" href="' +
      escapeHtml(item.url) +
      '" target="_blank" rel="noopener noreferrer" data-id="' +
      escapeHtml(item.id) +
      '" data-store="' +
      escapeHtml(item.store) +
      '">' +
      '<span class="store-tag ' +
      storeClass(item) +
      '">' +
      escapeHtml(storeLabel(item)) +
      "</span>" +
      '<span class="row-main"><span class="row-title">' +
      escapeHtml(item.displayTitle) +
      '</span><span class="row-spec">' +
      escapeHtml(spec) +
      stock +
      "</span></span>" +
      '<span class="row-price">' +
      formatPrice(item.price) +
      '</span><span class="row-go" aria-hidden="true">→</span></a>'
    );
  }

  function renderStoreLinks() {
    const ld = products.filter(function (item) { return item.store === "liandong"; }).length;
    const s16 = products.filter(function (item) { return item.store === "16688"; }).length;
    const ldNode = $("store-count-ld");
    const s16Node = $("store-count-16");
    if (ldNode) ldNode.textContent = ld + " 款";
    if (s16Node) s16Node.textContent = s16 + " 款";
  }

  function renderFilters() {
    const catRow = $("cat-row");
    const subRow = $("sub-row");
    const storeRow = $("store-row");
    if (catRow) {
      catRow.innerHTML = BRANDS.map(function (brand) {
        const count = countBrand(brand.key);
        return (
          '<button class="chip" type="button" data-brand="' +
          brand.key +
          '" aria-pressed="' +
          (state.brand === brand.key ? "true" : "false") +
          '">' +
          escapeHtml(brand.label + " (" + count + ")") +
          "</button>"
        );
      }).join("");
    }
    if (storeRow) {
      storeRow.innerHTML = STORES.map(function (store) {
        return (
          '<button class="chip" type="button" data-store-filter="' +
          store.key +
          '" aria-pressed="' +
          (state.store === store.key ? "true" : "false") +
          '">' +
          escapeHtml(store.label) +
          "</button>"
        );
      }).join("");
    }
    if (subRow) {
      const scope = scopedProducts();
      const present = {};
      scope.forEach(function (item) {
        if (item.delivery) present[item.delivery] = (present[item.delivery] || 0) + 1;
      });
      const options = DELIVERIES.filter(function (item) {
        return item.key === "all" || present[item.key];
      });
      if (state.delivery !== "all" && !present[state.delivery]) state.delivery = "all";
      subRow.innerHTML = options
        .map(function (item) {
          const count = item.key === "all" ? scope.length : present[item.key];
          return (
            '<button class="chip" type="button" data-delivery="' +
            item.key +
            '" aria-pressed="' +
            (state.delivery === item.key ? "true" : "false") +
            '">' +
            escapeHtml(item.label + " (" + count + ")") +
            "</button>"
          );
        })
        .join("");
    }
  }

  function renderCatalog() {
    const root = $("product-list");
    if (!root) return;
    const list = visibleProducts().slice().sort(function (a, b) {
      if (state.brand === "featured") {
        return FEATURED_IDS.indexOf(a.id) - FEATURED_IDS.indexOf(b.id);
      }
      return a.price - b.price;
    });
    root.innerHTML = list.map(rowHtml).join("");
    root.classList.toggle("is-split", list.length > 1);
    const head = $("list-title");
    const meta = $("list-meta");
    const current = BRANDS.find(function (brand) { return brand.key === state.brand; });
    if (head) head.textContent = current ? current.label : "精选";
    if (meta) meta.textContent = list.length + " 款";
    const empty = $("empty-state");
    if (empty) empty.classList.toggle("is-visible", list.length === 0);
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
      panel.innerHTML = '<p class="search-empty">没有匹配商品。试试 ChatGPT Plus、Claude Pro、Gemini、Team、16688 或链动小铺。</p>';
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
          '<span class="store-tag ' +
          storeClass(item) +
          '">' +
          escapeHtml(storeLabel(item)) +
          "</span>" +
          "<span><p class=\"search-hit-title\">" +
          escapeHtml(item.displayTitle) +
          '</p><p class="search-hit-meta">' +
          escapeHtml(item.delivery || item.spec) +
          '</p></span><span class="search-hit-price">' +
          formatPrice(item.price) +
          "</span></a>"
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
    state.brand = "all";
    state.delivery = "all";
    state.store = "all";
    renderCatalog();
    const row = document.getElementById("product-" + id);
    if (row) {
      row.classList.add("is-target");
      row.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function bindChrome() {
    document.querySelectorAll("[data-copy-code]").forEach(function (btn) {
      btn.addEventListener("click", copyAgentCode);
    });
  }

  function bindHome() {
    $("filter-bar") &&
      $("filter-bar").addEventListener("click", function (event) {
        const brandBtn = event.target.closest("[data-brand]");
        if (brandBtn) {
          state.brand = brandBtn.getAttribute("data-brand");
          state.delivery = "all";
          renderCatalog();
          return;
        }
        const storeBtn = event.target.closest("[data-store-filter]");
        if (storeBtn) {
          state.store = storeBtn.getAttribute("data-store-filter");
          renderCatalog();
          return;
        }
        const deliveryBtn = event.target.closest("[data-delivery]");
        if (deliveryBtn) {
          state.delivery = deliveryBtn.getAttribute("data-delivery");
          renderCatalog();
        }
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
    document.body.addEventListener("click", function (event) {
      if (!event.target.closest(".search-shell")) {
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
    renderStoreLinks();
    renderCatalog();
    bindHome();
    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) applyQuery(params.get("q"));
    highlightHash();
    window.addEventListener("hashchange", highlightHash);
  }

  bindChrome();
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
