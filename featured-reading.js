"use strict";
/* 九方向论文轮播 / Automatically refreshed research carousel. */
(() => {
  const root = document.querySelector("#featured-reading");
  if (!root) return;
  const slides = root.querySelector("#featured-slides");
  const directions = root.querySelector("#featured-directions");
  const pause = root.querySelector("#featured-pause");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let items = [], current = 0, timer, refreshTimer, hovered = false, focused = false;
  let paused = reducedMotion.matches, catalog = location.hash !== "#book-reviews", loading = false;
  const shortNames = { A: "中国与东亚", B: "社会与城市", C: "劳工与阶级", D: "经济与乡村", E: "全球史与战争", F: "思想与法律", G: "文化与记忆", H: "环境与技术", I: "妇女与性别" };
  const element = (tag, className, text) => {
    const el = document.createElement(tag); el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  };
  function schedule() {
    clearTimeout(timer);
    if (!paused && !hovered && !focused && !document.hidden && catalog && items.length > 1) {
      timer = setTimeout(() => show(current + 1), 5000);
    }
  }
  function show(index) {
    if (!items.length) return;
    current = (index + items.length) % items.length;
    [...slides.children].forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("active", active); slide.inert = !active;
      slide.setAttribute("aria-hidden", String(!active));
    });
    [...directions.children].forEach((button, i) => {
      button.setAttribute("aria-pressed", String(i === current));
    });
    root.querySelector("#featured-page").textContent = String(current + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0");
    schedule();
  }
  function updatePause() {
    pause.textContent = paused ? "▷ 播放" : "Ⅱ 暂停";
    pause.setAttribute("aria-label", paused ? "开始自动轮播，每五秒切换" : "暂停自动轮播");
    schedule();
  }
  function slideFor(item, index) {
    const slide = element("article", "featured-slide");
    slide.setAttribute("role", "group"); slide.setAttribute("aria-roledescription", "幻灯片");
    slide.setAttribute("aria-label", `${index + 1} / ${items.length} · ${item.group_name}`);
    const group = element("p", "featured-group", item.group_name);
    const number = element("span", "featured-number", String(index + 1).padStart(2, "0")); number.setAttribute("aria-hidden", "true");
    const body = element("div", "featured-body");
    const title = element("h2", "featured-title");
    if (item.article) {
      const article = item.article;
      const link = element("a", "", article.title);
      if (article.url) { link.href = article.url; link.target = "_blank"; link.rel = "noopener noreferrer"; }
      title.append(link);
      const registryDate = article.date_semantics?.issued === "REGISTRY_REPORTED_DATE_NOT_VERIFIED_PUBLICATION" || ["CROSSREF_DATE_WINDOW", "CHICAGO_RSS_WINDOW", "SAGE_RSS_WINDOW", "WILEY_RSS_WINDOW"].includes(article.metadata_source);
      const date = registryDate ? "登记日期 · " + (article.issued_date || "未提供") : article.online_date ? "在线首发 · " + article.online_date : article.issued_date ? (article.date_semantics?.issued === "PUBLISHER_COVER_MONTH" ? "封面月份 · " : "书目日期 · ") + article.issued_date : article.volume ? "卷 " + article.volume + (article.issue ? " · 期 " + article.issue : "") : "已收录";
      const metadata = element("p", "featured-metadata", article.journal + " · " + date);
      const pendingPermission = item.abstract_access === "PUBLIC_PERMISSION_PENDING";
      const abstractLabel = element("p", "featured-abstract-label", item.abstract ? item.abstract.label : pendingPermission ? "摘要待核准" : "摘要待补充");
      const abstract = element("p", "featured-abstract", item.abstract ? item.abstract.text : pendingPermission ? "摘要的公开展示许可尚待核实。可前往期刊原文页，继续了解作者的问题、材料与论证。" : "这篇论文的摘要尚未收录。可前往期刊原文页，继续了解作者的问题、材料与论证。");
      const source = element("a", "featured-source", "阅读原文 ↗");
      if (article.url) { source.href = article.url; source.target = "_blank"; source.rel = "noopener noreferrer"; }
      body.append(title, metadata, abstractLabel, abstract);
      if (article.url) body.append(source);
    } else {
      title.classList.add("featured-title-empty"); title.textContent = "下一篇，等待发现。";
      body.append(title, element("p", "featured-metadata", shortNames[item.group_id] || item.group_name),
        element("p", "featured-abstract", item.empty_reason === "TYPE_PENDING" ? "这个方向已有文献线索，论文类型仍待核实。核实后的近期论文及可用摘要会在这里更新。" : "这个方向的论文正在补充。收录后，近期论文及可用摘要会在这里更新。"));
    }
    slide.append(group, number, body); return slide;
  }
  async function refresh() {
    if (loading) return;
    loading = true;
    try {
      const response = await fetch("./featured.json?v=20261130-4");
      if (!response.ok) throw new Error("Featured reading unavailable");
      const data = await response.json();
      if (!Array.isArray(data.items) || !data.items.length) return;
      const previousGroup = items[current]?.group_id;
      // Avoid replacing a link or control while the reader is using it.
      if (focused && items.length) return;
      items = data.items;
      slides.replaceChildren(...items.map(slideFor));
      directions.replaceChildren(...items.map((item, index) => {
        const button = element("button", "featured-direction", shortNames[item.group_id] || item.group_name);
        button.title = item.group_name; button.setAttribute("aria-label", "查看" + item.group_name);
        button.addEventListener("click", () => show(index)); return button;
      }));
      root.hidden = !catalog;
      show(Math.max(0, items.findIndex(item => item.group_id === previousGroup)));
    } catch (error) {
      // Keep the last successful selection when a periodic refresh fails.
      if (!items.length) root.hidden = true;
    } finally {
      loading = false;
      clearTimeout(refreshTimer); refreshTimer = setTimeout(refresh, 900000);
    }
  }
  pause.addEventListener("click", () => {
    paused = !paused;
    // An explicit start may resume while the play button retains keyboard focus.
    if (!paused) focused = false;
    updatePause();
  });
  root.querySelector("#featured-previous").addEventListener("click", () => show(current - 1));
  root.querySelector("#featured-next").addEventListener("click", () => show(current + 1));
  root.addEventListener("mouseenter", () => { hovered = true; schedule(); });
  root.addEventListener("mouseleave", () => { hovered = false; schedule(); });
  root.addEventListener("focusin", () => { focused = true; schedule(); });
  root.addEventListener("focusout", event => { focused = root.contains(event.relatedTarget); schedule(); });
  document.addEventListener("visibilitychange", schedule);
  reducedMotion.addEventListener("change", event => { paused = event.matches; updatePause(); });
  window.addEventListener("journal-view-change", event => {
    catalog = event.detail.view !== "journal"; root.hidden = !catalog || !items.length; schedule();
  });
  updatePause(); refresh();
})();
