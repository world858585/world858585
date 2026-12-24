(function () {
  const AGENT_CODE = "1212";
  const FEATURED_IDS = ["ld-3w93w9", "s16-G66788518", "s16-G97418451", "ld-93k1zl", "s16-G46023090"];
  const CATEGORIES = [
    "全部商品",
    "ChatGPT 成品号",
    "ChatGPT 原号代充",
    "OpenAI Team 席位",
    "Claude 成品号",
    "Gemini 原号代充",
    "Grok / XAI 成品号",
    "Muse 成品号",
    "Muse 助力卡密",
    "海外邮箱账号",
  ];

  const catalogNode = document.getElementById("catalog-data");
  const catalog = catalogNode ? JSON.parse(catalogNode.textContent) : { items: [] };
  const items = catalog.items || [];

  const state = {
    query: "",
    category: "全部商品",
    store: "all",
    delivery: "all",
    sort: "featured",
    activeHit: 0,
    overlayOpen: false,
  };

  const els = {
    nav: document.getElementById("site-nav"),
    navToggle: document.getElementById("nav-toggle"),
    heroInput: document.getElementById("hero-search"),
    heroDropdown: document.getElementById("hero-dropdown"),
    overlay: document.getElementById("search-overlay"),
    overlayInput: document.getElementById("overlay-search"),
    overlayDropdown: document.getElementById("overlay-dropdown"),
    headerSearch: document.getElementById("header-search"),
    pills: document.getElementById("category-pills"),
    storeFilter: document.getElementById("store-filter"),
    deliveryFilter: document.getElementById("delivery-filter"),
    sortFilter: document.getElementById("sort-filter"),
    resetBtn: document.getElementById("reset-filters"),
    matchCount: document.getElementById("match-count"),
    grid: document.getElementById("product-grid"),
    empty: document.getElementById("empty-state"),
    copyButtons: Array.from(document.querySelectorAll("[data-copy-code]")),
    copyStatus: document.getElementById("copy-status"),
  };

  function formatPrice(value) {
    const number = Number(value);
    if (Number.isInteger(number)) return "¥" + number.toLocaleString("zh-CN");
    return "¥" + number.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function extractTags(item) {
    const title = item.title;
    const tags = [];
    if (/质保/.test(title)) tags.push("质保");
    if (/codex/i.test(title)) tags.push("Codex");
    if (/开票|发票/.test(title)) tags.push("可开票");
    if (/2fa/i.test(title)) tags.push("2FA");
    if (/独享/.test(title)) tags.push("独享");
    if (/蓝V|蓝v/.test(title)) tags.push("蓝V");
    if (/直充|代充/.test(title) || item.delivery === "原号代充") tags.push(item.delivery);
    return tags.slice(0, 4);
  }

  function haystack(item) {
    const bits = [
      item.title,
      item.category,
      item.delivery,
      item.storeName,
      item.brand,
      item.stock,
      item.id,
    ];
    const title = item.title.toLowerCase();
    if (item.brand === "OpenAI") bits.push("gpt chatgpt openai gp");
    if (item.brand === "Claude") bits.push("claude ccpro sonnet");
    if (item.brand === "Gemini") bits.push("gemini google");
    if (item.brand === "Grok") bits.push("grok xai gpok grok");
    if (item.brand === "Muse") bits.push("muse token 词元");
    if (item.brand === "邮箱" || item.category === "海外邮箱账号") bits.push("邮箱 email mail");
    if (/plus/i.test(item.title)) bits.push("plus");
    if (/pro/i.test(item.title) || /pro/i.test(item.category)) bits.push("pro");
    if (/ultra/i.test(item.title)) bits.push("ultra");
    if (/codex/i.test(item.title)) bits.push("codex");
    if (/蓝V|蓝v/.test(item.title)) bits.push("蓝v");
    if (item.delivery === "Team 席位") bits.push("team 车位 席位");
    if (item.delivery === "原号代充") bits.push("代充 直充");
    if (item.delivery === "成品号") bits.push("成品");
    if (item.delivery === "助力卡密") bits.push("助力 卡密");
    if (/质保/.test(item.title)) bits.push("质保");
    if (/开票|发票/.test(item.title)) bits.push("开票");
    if (/gmail/i.test(item.title)) bits.push("gmail");
    if (/outlook/i.test(item.title)) bits.push("outlook");
    if (item.store === "liandong") bits.push("链动 链动小铺");
    if (item.store === "16688") bits.push("16688");
    if (title.includes("2fa")) bits.push("2fa");
    return bits.join(" ").toLowerCase();
  }

  const indexed = items.map(function (item, index) {
    return { item: item, index: index, hay: haystack(item), tags: extractTags(item) };
  });

  function matchesQuery(entry, query) {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return q.split(/\s+/).every(function (token) {
      return entry.hay.indexOf(token) !== -1;
    });
  }

  function filteredEntries() {
    const list = indexed.filter(function (entry) {
      const item = entry.item;
      if (state.category !== "全部商品" && item.category !== state.category) return false;
      if (state.store !== "all" && item.store !== state.store) return false;
      if (state.delivery !== "all" && item.delivery !== state.delivery) return false;
      if (!matchesQuery(entry, state.query)) return false;
      return true;
    });
    if (state.sort === "price-asc") {
      list.sort(function (a, b) { return a.item.price - b.item.price; });
    } else if (state.sort === "price-desc") {
      list.sort(function (a, b) { return b.item.price - a.item.price; });
    } else {
      list.sort(function (a, b) { return a.index - b.index; });
    }
    return list;
  }

  function searchHits(query) {
    return indexed
      .filter(function (entry) { return matchesQuery(entry, query); })
      .slice(0, 8);
  }

  function renderPills() {
    const counts = {};
    CATEGORIES.forEach(function (name) { counts[name] = 0; });
    indexed.forEach(function (entry) {
      const item = entry.item;
      if (state.store !== "all" && item.store !== state.store) return;
      if (state.delivery !== "all" && item.delivery !== state.delivery) return;
      if (!matchesQuery(entry, state.query)) return;
      counts["全部商品"] += 1;
      counts[item.category] += 1;
    });
    els.pills.innerHTML = CATEGORIES.map(function (name) {
      const pressed = state.category === name ? "true" : "false";
      return (
        '<button class="pill" type="button" data-category="' +
        name +
        '" aria-pressed="' +
        pressed +
        '">' +
        name +
        '<span class="count">' +
        counts[name] +
        "</span></button>"
      );
    }).join("");
  }

  function renderCatalog() {
    const list = filteredEntries();
    const visible = {};
    list.forEach(function (entry) { visible[entry.item.id] = true; });
    Array.from(els.grid.children).forEach(function (card) {
      const id = card.getAttribute("data-id");
      card.classList.toggle("is-hidden", !visible[id]);
    });
    list.forEach(function (entry) {
      const card = els.grid.querySelector('[data-id="' + entry.item.id + '"]');
      if (card) els.grid.appendChild(card);
    });
    els.matchCount.textContent = "当前显示 " + list.length + " 件";
    els.empty.classList.toggle("is-visible", list.length === 0);
    renderPills();
  }

  function hitMarkup(entry, selected) {
    const item = entry.item;
    return (
      '<div class="search-hit" role="option" tabindex="-1" data-id="' +
      item.id +
      '" aria-selected="' +
      (selected ? "true" : "false") +
      '">' +
      '<div><p class="search-hit-title">' +
      escapeHtml(item.title) +
      '</p><div class="search-hit-meta"><span>' +
      escapeHtml(item.category) +
      '</span><span class="store-pill">' +
      escapeHtml(item.storeName) +
      "</span></div></div>" +
      '<div class="search-hit-side"><span class="price">' +
      formatPrice(item.price) +
      '</span><a class="buy-link" href="' +
      item.url +
      '" target="_blank" rel="noopener noreferrer">直达下单 →</a></div></div>'
    );
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderDropdown(container, query) {
    if (!query.trim()) {
      container.hidden = true;
      container.innerHTML = "";
      return [];
    }
    const hits = searchHits(query);
    if (!hits.length) {
      container.hidden = false;
      container.innerHTML = '<p class="search-empty">没有匹配商品。试试 ChatGPT、Claude、Codex 或店铺名。</p>';
      return [];
    }
    if (state.activeHit >= hits.length) state.activeHit = 0;
    container.hidden = false;
    container.innerHTML = hits
      .map(function (entry, index) { return hitMarkup(entry, index === state.activeHit); })
      .join("");
    return hits;
  }

  function currentDropdown() {
    return state.overlayOpen ? els.overlayDropdown : els.heroDropdown;
  }

  function currentInput() {
    return state.overlayOpen ? els.overlayInput : els.heroInput;
  }

  function refreshSearchUi() {
    const query = currentInput().value;
    state.query = query;
    renderDropdown(els.heroDropdown, state.overlayOpen ? "" : query);
    renderDropdown(els.overlayDropdown, state.overlayOpen ? query : "");
    renderCatalog();
  }

  function jumpToProduct(id) {
    const card = els.grid.querySelector('[data-id="' + id + '"]');
    if (!card) return;
    state.category = "全部商品";
    state.store = "all";
    state.delivery = "all";
    els.storeFilter.value = "all";
    els.deliveryFilter.value = "all";
    renderCatalog();
    card.classList.remove("is-hidden");
    card.classList.add("is-target");
    card.scrollIntoView({ block: "center" });
    card.setAttribute("tabindex", "-1");
    card.focus({ preventScroll: true });
    window.setTimeout(function () { card.classList.remove("is-target"); }, 2200);
    closeSearch();
  }

  function openOverlay() {
    state.overlayOpen = true;
    els.overlay.classList.add("is-open");
    els.overlay.hidden = false;
    els.overlayInput.value = els.heroInput.value;
    els.overlayInput.focus();
    refreshSearchUi();
  }

  function closeSearch() {
    state.overlayOpen = false;
    els.overlay.classList.remove("is-open");
    els.overlay.hidden = true;
    els.heroDropdown.hidden = true;
    els.overlayDropdown.hidden = true;
  }

  function onSearchKey(event) {
    const dropdown = currentDropdown();
    const hits = Array.from(dropdown.querySelectorAll(".search-hit"));
    if (event.key === "ArrowDown" && hits.length) {
      event.preventDefault();
      state.activeHit = (state.activeHit + 1) % hits.length;
      refreshSearchUi();
    } else if (event.key === "ArrowUp" && hits.length) {
      event.preventDefault();
      state.activeHit = (state.activeHit - 1 + hits.length) % hits.length;
      refreshSearchUi();
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (hits[state.activeHit]) {
        jumpToProduct(hits[state.activeHit].getAttribute("data-id"));
      } else {
        document.getElementById("catalog").scrollIntoView();
        closeSearch();
      }
    } else if (event.key === "Escape") {
      closeSearch();
      currentInput().blur();
    }
  }

  function bindDropdown(container) {
    container.addEventListener("mousedown", function (event) {
      const link = event.target.closest("a.buy-link");
      if (link) return;
      const hit = event.target.closest(".search-hit");
      if (!hit) return;
      event.preventDefault();
      jumpToProduct(hit.getAttribute("data-id"));
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        /* Fall through to the textarea copy path. */
      }
    }
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.top = "0";
    input.style.left = "0";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.focus();
    input.select();
    input.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(input);
    if (!ok) throw new Error("copy failed");
  }

  function setCopyFeedback(ok) {
    const message = ok ? "已复制代理码 1212" : "复制失败，请手动记下 1212";
    els.copyButtons.forEach(function (button) {
      button.textContent = ok ? "已复制 1212" : "复制失败，请手记";
    });
    if (els.copyStatus) els.copyStatus.textContent = message;
    window.clearTimeout(setCopyFeedback.timer);
    setCopyFeedback.timer = window.setTimeout(function () {
      els.copyButtons.forEach(function (button) {
        button.textContent = "复制代理码 1212";
      });
    }, 2200);
  }

  els.copyButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      try {
        await copyText(AGENT_CODE);
        setCopyFeedback(true);
      } catch (error) {
        setCopyFeedback(false);
      }
    });
  });

  if (els.navToggle && els.nav) {
    els.navToggle.addEventListener("click", function () {
      const open = els.nav.classList.toggle("open");
      els.navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    els.nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        els.nav.classList.remove("open");
        els.navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  els.pills.addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    state.category = button.getAttribute("data-category");
    renderCatalog();
  });

  els.storeFilter.addEventListener("change", function () {
    state.store = els.storeFilter.value;
    renderCatalog();
  });
  els.deliveryFilter.addEventListener("change", function () {
    state.delivery = els.deliveryFilter.value;
    renderCatalog();
  });
  els.sortFilter.addEventListener("change", function () {
    state.sort = els.sortFilter.value;
    renderCatalog();
  });
  els.resetBtn.addEventListener("click", function () {
    state.query = "";
    state.category = "全部商品";
    state.store = "all";
    state.delivery = "all";
    state.sort = "featured";
    els.heroInput.value = "";
    els.overlayInput.value = "";
    els.storeFilter.value = "all";
    els.deliveryFilter.value = "all";
    els.sortFilter.value = "featured";
    closeSearch();
    renderCatalog();
  });

  document.querySelectorAll("[data-hot]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      const value = chip.getAttribute("data-hot");
      els.heroInput.value = value;
      state.query = value;
      state.activeHit = 0;
      refreshSearchUi();
      els.heroInput.focus();
    });
  });

  els.heroInput.addEventListener("input", function () {
    state.overlayOpen = false;
    state.activeHit = 0;
    refreshSearchUi();
  });
  els.overlayInput.addEventListener("input", function () {
    state.activeHit = 0;
    refreshSearchUi();
  });
  els.heroInput.addEventListener("keydown", onSearchKey);
  els.overlayInput.addEventListener("keydown", onSearchKey);
  els.headerSearch.addEventListener("click", openOverlay);
  document.querySelector(".search-box").addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("catalog").scrollIntoView();
    refreshSearchUi();
  });

  bindDropdown(els.heroDropdown);
  bindDropdown(els.overlayDropdown);

  els.overlay.addEventListener("click", function (event) {
    if (event.target === els.overlay) closeSearch();
  });

  document.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    const meta = event.metaKey || event.ctrlKey;
    if ((meta && key === "k") || (key === "/" && !/input|textarea|select/i.test(event.target.tagName))) {
      event.preventDefault();
      openOverlay();
    } else if (event.key === "Escape") {
      closeSearch();
    }
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".search-shell") && !event.target.closest(".search-overlay") && !event.target.closest("#header-search")) {
      els.heroDropdown.hidden = true;
    }
  });

  function highlightHashProduct() {
    var hash = window.location.hash || "";
    if (hash.indexOf("#product-") !== 0) return;
    jumpToProduct(hash.slice("#product-".length));
  }

  renderCatalog();
  highlightHashProduct();
  window.addEventListener("hashchange", highlightHashProduct);
  FEATURED_IDS.forEach(function () {});
})();
