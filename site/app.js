(function () {
  const AGENT_CODE = "1212";
  const toast = document.getElementById("toast");
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll(".product-card"));
  const emptyState = document.getElementById("empty-state");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "absolute";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
  }

  document.querySelectorAll("[data-copy-code]").forEach(function (button) {
    button.addEventListener("click", async function () {
      try {
        await copyText(AGENT_CODE);
        showToast("代理码 1212 已复制");
      } catch (error) {
        showToast("复制失败，请手动记下 1212");
      }
    });
  });

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function applyFilter(filter) {
    let visible = 0;
    cards.forEach(function (card) {
      const types = (card.getAttribute("data-types") || "").split(/\s+/);
      const match = filter === "all" || types.indexOf(filter) !== -1;
      card.hidden = !match;
      if (match) visible += 1;
    });
    filterButtons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-filter") === filter ? "true" : "false");
    });
    if (emptyState) {
      emptyState.style.display = visible ? "none" : "block";
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyFilter(button.getAttribute("data-filter") || "all");
    });
  });

  const wizard = {
    step: 0,
    answers: {},
  };
  const wizardRoot = document.getElementById("wizard");
  const wizardResult = document.getElementById("wizard-result");
  const wizardReset = document.getElementById("wizard-reset");

  const questions = [
    {
      id: "keep",
      title: "你要不要继续用自己现在的账号，并保留里面的记录？",
      options: [
        { value: "keep", label: "要保留自己的账号和记录" },
        { value: "new", label: "没有账号，或可以换一套新账号" },
        { value: "unsure", label: "还不确定，先看三种方式的差别" },
      ],
    },
    {
      id: "style",
      title: "接下来你更能接受哪种使用方式？",
      options: [
        { value: "fast", label: "尽快拿到能登录的会员，并愿意到手后改密" },
        { value: "workspace", label: "继续用自己的邮箱，并能接受工作空间 / Team 席位" },
        { value: "solo", label: "自己用即可，先看说明更清楚的成品号或代充" },
      ],
    },
  ];

  function recommend() {
    const keep = wizard.answers.keep;
    const style = wizard.answers.style;
    if (keep === "keep") {
      return {
        title: "优先看账号充值 / 代充",
        body: "你已经有自己的账号，并且想保留记录。先打开店铺里对应平台的充值商品，核对该商品要不要配合登录、要不要提供密码。能不提供就不提供。价格和质保以商品页实时说明为准。",
        filter: "recharge",
      };
    }
    if (style === "workspace") {
      return {
        title: "评估 Team 席位",
        body: "Team 席位常见做法是邀请你自己的邮箱加入工作空间，和多人共用同一套账号密码不是同一回事。下单前确认商品页写的是邀请加入，还是发放共享账号。",
        filter: "team",
      };
    }
    if (keep === "new" || style === "fast") {
      return {
        title: "优先看成品号",
        body: "没有可用账号，或只想尽快登录使用时，成品号通常更直接。下单前确认是否独享、交付哪些登录材料、质保覆盖什么。到手后先验收，再改密并固定登录环境。",
        filter: "account",
      };
    }
    return {
      title: "先对照三种方式，再进店铺看实时说明",
      body: "还不确定时，先看下方对照表：成品号看交付账号，代充看是否加到你自己的账号，Team 席位看是否邀请你的邮箱。选定类型后，再通过链动小铺或 16688 查看实时价并下单。",
      filter: "all",
    };
  }

  function renderWizard() {
    if (!wizardRoot || !wizardResult) return;
    if (wizard.step >= questions.length) {
      const result = recommend();
      wizardRoot.innerHTML = "<p class='muted'>已根据你的选择给出方向。具体库存、交付物和质保，一律以店铺商品页为准。</p>";
      wizardResult.hidden = false;
      wizardResult.innerHTML =
        "<strong>" +
        result.title +
        "</strong><p>" +
        result.body +
        "</p><div class='inline-actions'><button type='button' class='btn btn-ghost' data-jump-filter='" +
        result.filter +
        "'>查看对应品类</button><a class='btn btn-primary' href='https://wzyp.cn/shop/RHWKFSFQ' target='_blank' rel='noopener noreferrer'>链动小铺</a><a class='btn btn-secondary' href='https://www.16688.com.cn/shop/S469191' target='_blank' rel='noopener noreferrer'>16688</a></div>";
      const jump = wizardResult.querySelector("[data-jump-filter]");
      if (jump) {
        jump.addEventListener("click", function () {
          applyFilter(jump.getAttribute("data-jump-filter") || "all");
          document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
        });
      }
      return;
    }

    const current = questions[wizard.step];
    wizardResult.hidden = true;
    wizardRoot.innerHTML =
      "<p class='kicker'>问题 " +
      (wizard.step + 1) +
      " / " +
      questions.length +
      "</p><h3>" +
      current.title +
      "</h3><div class='choice-list'></div>";
    const list = wizardRoot.querySelector(".choice-list");
    current.options.forEach(function (option) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = option.label;
      button.addEventListener("click", function () {
        wizard.answers[current.id] = option.value;
        wizard.step += 1;
        renderWizard();
      });
      list.appendChild(button);
    });
  }

  if (wizardReset) {
    wizardReset.addEventListener("click", function () {
      wizard.step = 0;
      wizard.answers = {};
      renderWizard();
    });
  }

  applyFilter("all");
  renderWizard();
})();
