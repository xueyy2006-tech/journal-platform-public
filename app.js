"use strict";
const $ = (id) => document.getElementById(id);
const pageSize = 40;
let catalogue, filtered = [], page = 1, timer;
const journals = new Map();
const format = (n) => n.toLocaleString("zh-CN");

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function sourceLink(label, value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return null;
    const link = element("a", "", label);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  } catch { return null; }
}

function render() {
  const totalPages = Math.ceil(filtered.length / pageSize);
  page = Math.max(1, Math.min(page, totalPages || 1));
  const fragment = document.createDocumentFragment();
  const start = (page - 1) * pageSize;
  filtered.slice(start, start + pageSize).forEach((a, offset) => {
    const article = element("article", "article");
    article.append(element("span", "article-number", String(start + offset + 1).padStart(2, "0")));
    const body = element("div");
    const meta = element("p", "article-meta");
    const journal = element("button", "journal-link", journals.get(a.journal)?.title || a.journal);
    journal.type = "button";
    journal.addEventListener("click", () => { $("journal").value = a.journal; applyFilters(); $("filters").scrollIntoView({block: "start"}); });
    meta.append(journal, element("span", "", a.date || "日期未详"));
    body.append(meta, element("h3", "", a.title_zh || a.title));
    if (a.title_zh) body.append(element("p", "original-title", a.title));
    body.append(element("p", "authors", a.authors || "作者信息见原文"));
    const links = element("div", "article-links");
    const publisher = sourceLink("查看原文 ↗", a.url);
    if (publisher) links.append(publisher);
    if (a.doi) links.append(sourceLink("DOI ↗", "https://doi.org/" + encodeURIComponent(a.doi)));
    body.append(links); article.append(body); fragment.append(article);
  });
  $("results").replaceChildren(fragment);
  $("results").setAttribute("aria-busy", "false");
  $("result-count").textContent = format(filtered.length) + " 条";
  $("status").hidden = filtered.length > 0;
  $("status").textContent = "没有匹配记录，试试其他题名、作者或筛选条件。";
  $("pages").textContent = totalPages ? `${page} / ${totalPages}` : "0 / 0";
  $("page-label").textContent = filtered.length ? `显示 ${format(start + 1)}–${format(Math.min(start + pageSize, filtered.length))} 条` : "";
  $("previous").disabled = page <= 1;
  $("next").disabled = page >= totalPages;
}

function applyFilters(updateURL = true) {
  if (!catalogue) return;
  const query = $("search").value.trim().toLocaleLowerCase();
  const words = query.split(/\s+/).filter(Boolean);
  const journal = $("journal").value, year = $("year").value, sort = $("sort").value;
  filtered = catalogue.articles.filter((a) => (!journal || a.journal === journal) && (!year || (a.date || "").startsWith(year)) && words.every((word) => a.search.includes(word)));
  if (sort === "oldest") filtered.sort((a, b) => (a.date || "").localeCompare(b.date || ""));
  else if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
  page = 1;
  if (updateURL) {
    const params = new URLSearchParams();
    if (query) params.set("q", $("search").value.trim());
    if (journal) params.set("journal", journal);
    if (year) params.set("year", year);
    if (sort !== "newest") params.set("sort", sort);
    history.replaceState(null, "", location.pathname + (params.size ? "?" + params : ""));
  }
  render();
}

async function load() {
  try {
    const response = await fetch("./catalog.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    catalogue = await response.json();
    for (const journal of catalogue.journals) {
      journals.set(journal.id, journal);
      $("journal").append(new Option(journal.title, journal.id));
    }
    for (const a of catalogue.articles) a.search = [a.title, a.title_zh, a.authors, a.doi, journals.get(a.journal)?.title].join(" ").toLocaleLowerCase();
    const years = [...new Set(catalogue.articles.map((a) => (a.date || "").slice(0, 4)).filter((y) => /^[12]\d{3}$/.test(y)))].sort().reverse();
    for (const year of years) $("year").append(new Option(year, year));
    $("journal-count").textContent = format(journals.size);
    $("article-count").textContent = format(catalogue.articles.length);
    $("updated").textContent = "目录快照 · " + new Date(catalogue.updated).toLocaleDateString("zh-CN");
    const params = new URLSearchParams(location.search);
    $("search").value = params.get("q") || "";
    if (journals.has(params.get("journal"))) $("journal").value = params.get("journal");
    if (years.includes(params.get("year"))) $("year").value = params.get("year");
    if (["newest", "oldest", "title"].includes(params.get("sort"))) $("sort").value = params.get("sort");
    applyFilters(false);
  } catch {
    $("results").setAttribute("aria-busy", "false");
    $("status").hidden = false;
    $("status").textContent = "目录暂时未能载入，请检查网络并刷新页面。";
  }
}

$("filters").addEventListener("submit", (event) => { event.preventDefault(); clearTimeout(timer); applyFilters(); });
$("search").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(applyFilters, 200); });
for (const id of ["journal", "year", "sort"]) $(id).addEventListener("change", () => applyFilters());
$("clear-filters").addEventListener("click", () => { $("filters").reset(); applyFilters(); });
for (const [id, delta] of [["previous", -1], ["next", 1]]) $(id).addEventListener("click", () => { page += delta; render(); document.querySelector(".result-heading").scrollIntoView({block: "start"}); });
load();
