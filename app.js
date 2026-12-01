"use strict";
const $ = (id) => document.getElementById(id);
const pageSize = 30;
const kindLabels = {research:"论文",book_review:"书评",review_essay:"书评综述",other:"其他类型",unclassified:"类型待核查"};
const viewLabels = {catalog:"期刊目录",journals:"期刊分类",journal:"期刊卷期",translations:"译文浏览",reviews:"书评专栏"};
const defaults = {view:"catalog",group:"",journal:"",year:"",issue:"",kind:"",sort:"newest",q:"",language:"bilingual",page:1,article:""};
let catalogue, state = {...defaults}, timer;
const journals = new Map(), groups = new Map(), byId = new Map();
const format = (number) => number.toLocaleString("zh-CN");
const yearOf = (a) => /^[12]\d{3}/.test(a.date || "") ? a.date.slice(0,4) : "undated";
const issueKey = (a) => JSON.stringify([a.volume,a.issue]);
const issueLabel = (a) => [a.volume ? `第 ${a.volume} 卷` : "",a.issue ? `第 ${a.issue} 期` : ""].filter(Boolean).join(" · ") || "卷期未标注";

function element(tag, className, text) {
 const node = document.createElement(tag);
 if (className) node.className = className;
 if (text !== undefined) node.textContent = text;
 return node;
}
function button(text, action, className="text-button") {
 const node = element("button",className,text); node.type="button"; node.addEventListener("click",action); return node;
}
function sourceLink(label,value) {
 try {
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password) return null;
  const link = element("a","",label); link.href=url.href; link.target="_blank"; link.rel="noopener noreferrer"; return link;
 } catch { return null; }
}
function matches(text,query) { return query.toLocaleLowerCase().split(/\s+/).filter(Boolean).every((word)=>text.includes(word)); }
function readURL() {
 const p = new URLSearchParams(location.search), next={...defaults};
 for (const key of Object.keys(defaults)) if (p.has(key)) next[key]=p.get(key);
 if (!viewLabels[next.view]) next.view="catalog";
 if (!groups.has(next.group)) next.group="";
 if (!journals.has(next.journal)) { next.journal=""; if(next.view==="journal")next.view="journals"; }
 if (next.journal && next.group && journals.get(next.journal).group!==next.group) next.group="";
 if (!["en","bilingual"].includes(next.language)) next.language="bilingual";
 if (!["newest","oldest","title"].includes(next.sort)) next.sort="newest";
 if (next.kind && !kindLabels[next.kind]) next.kind="";
 next.page=Math.max(1,parseInt(next.page,10)||1); return next;
}
function writeURL(push=false) {
 const p = new URLSearchParams();
 for (const key of Object.keys(defaults)) if (state[key]!==defaults[key] && state[key]) p.set(key,String(state[key]));
 const url=location.pathname+(p.size?"?"+p:"");
 if (url!==location.pathname+location.search) history[push?"pushState":"replaceState"](null,"",url);
}
function change(changes,push=false) {
 if(!catalogue)return;
 state={...state,...changes,page:changes.page||1}; syncControls(); render(); writeURL(push);
}
function openJournal(id) {
 change({view:"journal",journal:id,year:"",issue:"",q:"",kind:"",article:""},true);
 $("journal-header").scrollIntoView({block:"start"});
}
function baseArticles() {
 return catalogue.articles.filter((a)=>(!state.group || journals.get(a.journal).group===state.group) && (!state.journal || a.journal===state.journal) && (state.view!=="translations" || a.title_zh) && (state.view!=="reviews" || ["book_review","review_essay"].includes(a.kind)));
}
function syncControls() {
 const options=[new Option("全部期刊","")];
 for (const j of catalogue.journals) if (!state.group || j.group===state.group) options.push(new Option(j.title,j.id));
 $("journal").replaceChildren(...options); $("journal").value=state.journal;
 const years=[...new Set(baseArticles().map(yearOf))].sort().reverse();
 $("year").replaceChildren(new Option("全部年份",""),...years.map((y)=>new Option(y==="undated"?"年份未注明":y,y)));
 if (!years.includes(state.year)) {state.year="";state.issue="";}
 $("year").value=state.year; $("kind").value=state.kind; $("sort").value=state.sort; $("search").value=state.q;
 document.querySelector(".filter-row").hidden=state.view==="journals";
 $("search").placeholder=state.view==="journals"?"检索期刊名称、研究范围或分类":"检索中英文题名、作者或期刊";
 document.querySelectorAll("[data-view]").forEach((node)=>{
  const active=node.dataset.view===(state.view==="journal"?"journals":state.view);
  node.classList.toggle("active",active); if(active)node.setAttribute("aria-current","page"); else node.removeAttribute("aria-current");
 });
 document.querySelectorAll("[data-language]").forEach((node)=>node.setAttribute("aria-pressed",String(node.dataset.language===state.language)));
 document.querySelectorAll("[data-group]").forEach((node)=>node.setAttribute("aria-pressed",String(node.dataset.group===state.group)));
 $("active-group").hidden=!state.group; $("active-group").textContent=groups.get(state.group)?.name||"";
 $("breadcrumb").textContent="文献发现 / "+viewLabels[state.view];
 const headings={catalog:"从一篇论文，走进一个问题。",journals:"九个方向，五十七种期刊。",journal:journals.get(state.journal)?.title,translations:"在中英对照中，读懂研究题名。",reviews:"从书评，走进学术对话。"};
 $("view-title").textContent=headings[state.view];
 const descriptions={catalog:"追踪期刊，连接研究。按方向、年份与卷期，阅读中英文题名对照。",journals:"沿用原工作台的研究分类，进入每种期刊的年份、卷期与文章目录。",journal:"按年份与卷期阅读本刊目录，打开文章查看中英文题名对照。",translations:`已保留 ${format(catalogue.translation_counts.titles)} 条题名译文。摘要译文的公开发布状态可在对照阅读中查看。`,reviews:"独立汇集来源明确标记的书评与书评综述，保留评者署名与所属期刊。"};
 $("view-description").textContent=descriptions[state.view];
}
function renderJournalHeader() {
 const visible=state.view==="journal" && journals.has(state.journal);
 $("journal-header").hidden=!visible; $("issue-tree").hidden=!visible;
 document.querySelector(".journal-layout").classList.toggle("with-issues",visible);
 if(!visible)return;
 const j=journals.get(state.journal),items=catalogue.articles.filter((a)=>a.journal===j.id);
 $("journal-title").textContent=j.title; $("journal-scope").textContent=j.scope;
 $("journal-summary").textContent=`${groups.get(j.group)?.name||j.group} · ${format(items.length)} 条文献 · ${format(items.filter((a)=>a.title_zh).length)} 条题名译文`;
 $("journal-source").hidden=!j.url; if(j.url)$("journal-source").href=j.url;
 const years=new Map();
 for(const a of items){const y=yearOf(a); if(!years.has(y))years.set(y,new Map());const issues=years.get(y);const key=issueKey(a);if(!issues.has(key))issues.set(key,{sample:a,count:0});issues.get(key).count++;}
 const tree=document.createDocumentFragment();
 tree.append(button("全部年份与卷期",()=>change({year:"",issue:""}),!state.year?"issue-button selected":"issue-button"));
 for(const [year,issues] of [...years].sort(([a],[b])=>b.localeCompare(a))){
  const group=element("details","issue-year");group.open=state.year===year || (!state.year && year===[...years.keys()].sort().reverse()[0]);
  const total=[...issues.values()].reduce((n,i)=>n+i.count,0);group.append(element("summary","",`${year==="undated"?"年份未注明":year+" 年"} · ${total}`));
  group.append(button("查看本年全部",()=>change({year,issue:""}),state.year===year&&!state.issue?"issue-button selected":"issue-button"));
  const ordered=[...issues].sort(([,a],[,b])=>b.sample.volume.localeCompare(a.sample.volume,undefined,{numeric:true}) || b.sample.issue.localeCompare(a.sample.issue,undefined,{numeric:true}));
  for(const [key,value] of ordered)group.append(button(`${issueLabel(value.sample)} · ${value.count}`,()=>change({year,issue:key}),state.year===year&&state.issue===key?"issue-button selected":"issue-button"));
  tree.append(group);
 }
 $("issue-tree").replaceChildren(element("h3","","年份 / 卷期"),tree);
}
function renderJournals() {
 const matched=catalogue.journals.filter((j)=>(!state.group||j.group===state.group) && matches([j.title,j.scope,groups.get(j.group)?.name].join(" ").toLocaleLowerCase(),state.q));
 const fragment=document.createDocumentFragment();
 for(const g of catalogue.groups){
  const members=matched.filter((j)=>j.group===g.id);if(!members.length)continue;
  const section=element("section","journal-group");section.append(element("h3","group-heading",g.id+" · "+g.name));const grid=element("div","journal-grid");
  for(const j of members){
   const items=catalogue.articles.filter((a)=>a.journal===j.id);const card=element("article","journal-card");
   card.append(element("span","journal-code",j.id),button(j.title,()=>openJournal(j.id),"journal-card-title"),element("p","",j.scope));
   card.append(element("p","journal-card-count",`${format(items.length)} 条文献 · ${format(items.filter((a)=>a.title_zh).length)} 条题名译文`));
   card.append(button("进入期刊 · 年份与卷期 →",()=>openJournal(j.id),"journal-enter"));grid.append(card);
  }
  section.append(grid);fragment.append(section);
 }
 $("results").replaceChildren(fragment);$("results-title").textContent="分类期刊";$("result-count").textContent=matched.length+" 种";$("page-label").textContent="";$("pagination").hidden=true;$("status").hidden=matched.length>0;$("status").textContent="没有匹配的期刊，请更换研究方向或检索词。";
}
function openReader(a) {
 const body=document.createDocumentFragment();
 $("reader-heading").textContent=a.title_zh||a.title;
 const parallel=element("div","parallel-text");
 for(const [label,text] of [["中文题名",a.title_zh||"本条题名尚未翻译"],["原文题名",a.title]]){
  const block=element("section");block.append(element("h3","",label),element("p","",text));parallel.append(block);
 }
 body.append(parallel,element("p","reader-metadata",`${a.authors||"作者未注明"} · ${journals.get(a.journal).title} · ${a.date||"日期未注明"} · ${issueLabel(a)}`));
 const abstract=element("section","abstract-status");abstract.append(element("h3","","摘要译文"),element("p","",a.has_abstract_translation?"这篇文章已有本地摘要译文，当前公开发布状态为待核准。":"本条记录尚无摘要译文。"));
 body.append(abstract);
 const links=element("div","article-links");for(const link of [sourceLink("出版方原文 ↗",a.url),a.doi?sourceLink("DOI ↗","https://doi.org/"+encodeURIComponent(a.doi)):null])if(link)links.append(link);
 body.append(links,element("p","reader-notice","题名参考译文可能包含自动翻译误差，请结合原文核对。"));$("reader-content").replaceChildren(body);
 if(!$("reader").open)$("reader").showModal();state.article=a.id;writeURL();
}
function articleCard(a,index) {
 const article=element("article","article");article.append(element("span","article-number",String(index).padStart(2,"0")));
 const body=element("div"),meta=element("p","article-meta");
 meta.append(button(journals.get(a.journal).title,()=>openJournal(a.journal),"journal-link"),element("span","",a.date||"日期未详"),element("span","kind-tag",kindLabels[a.kind]));
 if(a.volume||a.issue)meta.append(element("span","",issueLabel(a)+(a.pages?" · pp. "+a.pages:"")));
 const heading=element("h3");heading.append(button(state.language==="bilingual"&&a.title_zh?a.title_zh:a.title,()=>openReader(a),"article-title"));body.append(meta,heading);
 if(state.language==="bilingual"&&a.title_zh)body.append(element("p","original-title",a.title));
 body.append(element("p","authors",a.authors||"作者信息见原文"));
 const links=element("div","article-links");links.append(button("中英对照阅读",()=>openReader(a),"reader-link"));
 if(a.title_zh)links.append(element("span","translation-tag","题名已译"));
 if(a.has_abstract_translation)links.append(element("span","translation-status","已有本地摘要译文"));
 const original=sourceLink("查看原文 ↗",a.url);if(original)links.append(original);body.append(links);article.append(body);return article;
}
function render() {
 if(!catalogue)return;
 window.dispatchEvent(new CustomEvent("journal-view-change",{detail:{view:state.view}}));
 renderJournalHeader();$("results").setAttribute("aria-busy","false");
 if(state.view==="journals"){renderJournals();return;}
 let filtered=baseArticles().filter((a)=>(!state.year||yearOf(a)===state.year)&&(!state.issue||issueKey(a)===state.issue)&&(!state.kind||a.kind===state.kind)&&matches(a.search,state.q));
 if(state.sort==="oldest")filtered.sort((a,b)=>(a.date||"").localeCompare(b.date||""));
 else if(state.sort==="title")filtered.sort((a,b)=>a.title.localeCompare(b.title));
 const totalPages=Math.ceil(filtered.length/pageSize);state.page=Math.min(state.page,totalPages||1);const start=(state.page-1)*pageSize;
 $("results").replaceChildren(...filtered.slice(start,start+pageSize).map((a,i)=>articleCard(a,start+i+1)));
 $("results-title").textContent=state.view==="translations"?"题名译文对照":state.view==="reviews"?"书评与书评综述":state.issue?issueLabel(filtered[0]||{volume:"",issue:""}):"期刊文献";
 $("result-count").textContent=format(filtered.length)+" 条";$("status").hidden=filtered.length>0;$("status").textContent="没有匹配记录，试试其他题名、年份或卷期。";
 $("page-label").textContent=filtered.length?`显示 ${format(start+1)}–${format(Math.min(start+pageSize,filtered.length))} 条`:"";
 $("pagination").hidden=false;$("pages").textContent=totalPages?`${state.page} / ${totalPages}`:"0 / 0";$("previous").disabled=state.page<=1;$("next").disabled=state.page>=totalPages;
}
async function load() {
 try {
  const response=await fetch("./catalog.json?v=20261130-4");if(!response.ok)throw new Error("HTTP "+response.status);catalogue=await response.json();if(catalogue.schema_version!==2)throw new Error("目录版本不匹配");
  for(const j of catalogue.journals)journals.set(j.id,j);for(const g of catalogue.groups)groups.set(g.id,g);
  for(const a of catalogue.articles){a.search=[a.title,a.title_zh,a.authors,a.doi,journals.get(a.journal)?.title].join(" ").toLocaleLowerCase();byId.set(a.id,a);}
  const nav=document.createDocumentFragment();
  for(const g of [{id:"",name:"全部研究方向"},...catalogue.groups]){
   const count=catalogue.journals.filter((j)=>!g.id||j.group===g.id).length;
   const control=button(`${g.id?g.id+" · ":""}${g.name} (${count})`,()=>change({group:g.id,journal:"",year:"",issue:"",view:state.view==="journal"?"journals":state.view},true),"group-button");control.dataset.group=g.id;nav.append(control);
  }
  $("group-nav").replaceChildren(nav);$("journal-count").textContent=format(journals.size);$("article-count").textContent=format(catalogue.articles.length);$("translation-count").textContent=format(catalogue.translation_counts.titles);$("updated").textContent="工作台快照 · "+new Date(catalogue.updated).toLocaleDateString("zh-CN");
  state=readURL();syncControls();render();if(byId.has(state.article))openReader(byId.get(state.article));
 } catch(error) {$("status").hidden=false;$("status").textContent="目录暂时未能载入，请检查网络并刷新页面。";$("results").setAttribute("aria-busy","false");console.error(error);}
}
for(const node of document.querySelectorAll("[data-view]"))node.addEventListener("click",()=>change({...defaults,view:node.dataset.view,language:state.language},true));
for(const node of document.querySelectorAll("[data-language]"))node.addEventListener("click",()=>change({language:node.dataset.language}));
$("filters").addEventListener("submit",(event)=>{event.preventDefault();clearTimeout(timer);change({q:$("search").value.trim()});});
$("search").addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(()=>change({q:$("search").value.trim()}),200);});
$("journal").addEventListener("change",()=>change({journal:$("journal").value,view:$("journal").value?"journal":"catalog",year:"",issue:""},true));
$("year").addEventListener("change",()=>change({year:$("year").value,issue:""}));
for(const id of ["kind","sort"])$(id).addEventListener("change",()=>change({[id]:$(id).value}));
$("clear-filters").addEventListener("click",()=>change({...defaults,language:state.language},true));
$("back-journals").addEventListener("click",()=>change({view:"journals",journal:"",year:"",issue:"",q:""},true));
for(const [id,delta] of [["previous",-1],["next",1]])$(id).addEventListener("click",()=>{change({page:state.page+delta});document.querySelector(".result-heading").scrollIntoView({block:"start"});});
$("close-reader").addEventListener("click",()=>$("reader").close());
$("reader").addEventListener("close",()=>{state.article="";writeURL();});
window.addEventListener("popstate",()=>{if(!catalogue)return;state=readURL();syncControls();render();if(byId.has(state.article))openReader(byId.get(state.article));else if($("reader").open)$("reader").close();});
load();
