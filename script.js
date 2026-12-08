const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
const unique = key => [...new Set(PROJECTS.map(p => p[key]))];

for (const key of ["field", "use", "teacher"])
  for (const value of unique(key)) $(key).add(new Option(value, value));

function card(p) {
  const box = el("article", "", "card");
  const tags = el("div", "", "tags");
  tags.append(el("span", p.field, "tag"), el("span", p.use, "tag"));
  const links = el("div", "", "links");
  const url = [p.demo, p.repo].find(u => /^https:\/\//.test(u));
  if (url) {
    const a = el("a", "開啟");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", `開啟 ${p.title}`);
    links.append(a);
  }
  if (!links.children.length) links.append(el("span", "連結待補", "meta"));
  box.append(el("h3", p.title), el("div", p.teacher, "meta"), tags,
    el("p", p.summary), el("p", (p.tools ? `工具：${p.tools}｜` : "") + `更新：${p.updated}`, "meta"), links);
  return box;
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const list = PROJECTS
    .filter(p => ["field", "use", "teacher"].every(k => !$(k).value || p[k] === $(k).value))
    .filter(p => [p.title, p.teacher, p.summary, p.tools].join(" ").toLowerCase().includes(q))
    .sort((a, b) => b.updated.localeCompare(a.updated));
  $("cards").replaceChildren(...list.map(card));
  $("count").textContent = list.length ? `共 ${list.length} 件作品` : "找不到符合的作品，請調整搜尋條件。";
}

for (const id of ["q", "field", "use", "teacher"]) $(id).addEventListener("input", render);

for (const name of unique("teacher")) {
  const b = el("button", `${name}（${PROJECTS.filter(p => p.teacher === name).length}）`);
  b.addEventListener("click", () => {
    $("q").value = $("field").value = $("use").value = "";
    $("teacher").value = name;
    render();
    $("works").scrollIntoView();
  });
  $("people").append(b);
}
render();
