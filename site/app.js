(function () {
  const AGENT_CODE = "1212";
  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const copyButtons = Array.from(document.querySelectorAll("[data-copy-code]"));
  const copyStatus = document.getElementById("copy-status");
  const tabs = Array.from(document.querySelectorAll(".mode-tab"));
  const panels = Array.from(document.querySelectorAll(".mode-panel"));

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
    const ok = document.execCommand("copy");
    document.body.removeChild(input);
    if (!ok) {
      throw new Error("copy failed");
    }
  }

  function setCopyFeedback(ok) {
    const message = ok ? "已复制代理码 1212" : "复制失败，请手动记下 1212";
    copyButtons.forEach(function (button) {
      button.textContent = ok ? "已复制 1212" : "复制失败，请手记";
    });
    if (copyStatus) {
      copyStatus.textContent = message;
    }
    window.clearTimeout(setCopyFeedback.timer);
    setCopyFeedback.timer = window.setTimeout(function () {
      copyButtons.forEach(function (button) {
        button.textContent = "复制代理码 1212";
      });
    }, 2200);
  }

  copyButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
      try {
        await copyText(AGENT_CODE);
        setCopyFeedback(true);
      } catch (error) {
        setCopyFeedback(false);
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

  function selectTab(nextTab) {
    tabs.forEach(function (tab) {
      const selected = tab === nextTab;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(function (panel) {
      const match = panel.getAttribute("aria-labelledby") === nextTab.id;
      panel.hidden = !match;
    });
    nextTab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      selectTab(tab);
    });
    tab.addEventListener("keydown", function (event) {
      let nextIndex = index;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      } else {
        return;
      }
      event.preventDefault();
      selectTab(tabs[nextIndex]);
    });
  });
})();
