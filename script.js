const $ = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const n = document.createElement(tag);
  if (text) n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
const KEYS = ["field", "use", "teacher"];
const COLUMNS = { "作品名稱": "title", "作者": "teacher", "領域": "field", "用途": "use", "簡介": "summary",
  "工具": "tools", "Repo網址": "repo", "示範網址": "demo", "更新日期": "updated" };
let projects = [];

function parseCSV(text) {
  const rows = []; let row = [], cell = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

const normDate = s => {
  const m = /(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s || "");
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  const u = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s || "");
  return u ? `${u[3]}-${u[1].padStart(2, "0")}-${u[2].padStart(2, "0")}` : "";
};

async function loadSheet() {
  if (!SHEET_ID) return null;
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${SHEET_GID}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const [head, ...rows] = parseCSV(await res.text());
  const keys = head.map(h => COLUMNS[h.replace(/\s/g, "")]);
  if (!keys.includes("title")) throw new Error("找不到「作品名稱」欄");
  return rows.map(r => {
    const p = {};
    keys.forEach((k, i) => { if (k) p[k] = (r[i] || "").trim(); });
    return p;
  }).filter(p => p.title);
}

// 更新日期：自動取各作品 GitHub repo 最後推送日（台北時間），3 小時內不重抓。
async function syncDates() {
  const CACHE = "repoDates", cached = JSON.parse(localStorage.getItem(CACHE) || "{}");
  const fresh = cached.at && Date.now() - cached.at < 3 * 3600e3;
  const dates = fresh ? cached.dates : {};
  if (!fresh) await Promise.all(projects.map(async p => {
    const m = /^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/.exec(p.repo || "");
    if (!m) return;
    try {
      const res = await fetch(`https://api.github.com/repos/${m[1]}/${m[2]}`);
      if (!res.ok) return;
      const { pushed_at } = await res.json();
      if (pushed_at) dates[p.repo] = new Date(pushed_at).toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
    } catch {}
  }));
  if (!fresh && Object.keys(dates).length) localStorage.setItem(CACHE, JSON.stringify({ at: Date.now(), dates }));
  for (const p of projects) if (dates[p.repo] && dates[p.repo] > p.updated) p.updated = dates[p.repo];
}

function card(p) {
  const box = el("article", "", "card");
  const tags = el("div", "", "tags");
  for (const t of [p.field, p.use]) if (t) tags.append(el("span", t, "tag"));
  const links = el("div", "", "links");
  const url = [p.demo, p.repo].find(u => /^https:\/\//.test(u));
  if (url) {
    const a = el("a", "開啟");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    a.setAttribute("aria-label", `開啟 ${p.title}`);
    links.append(a);
  }
  if (!links.children.length) links.append(el("span", "連結待補", "meta"));
  const info = [p.tools && `工具：${p.tools}`, p.updated && `更新：${p.updated}`].filter(Boolean).join("｜");
  box.append(el("h3", p.title), el("div", p.teacher, "meta"), tags, el("p", p.summary), el("p", info, "meta"), links);
  return box;
}

function render() {
  const q = $("q").value.trim().toLowerCase();
  const list = projects
    .filter(p => KEYS.every(k => !$(k).value || p[k] === $(k).value))
    .filter(p => [p.title, p.teacher, p.summary, p.tools].join(" ").toLowerCase().includes(q))
    .sort((a, b) => b.updated.localeCompare(a.updated));
  $("cards").replaceChildren(...list.map(card));
  $("count").textContent = list.length ? `共 ${list.length} 件作品` : "找不到符合的作品，請調整搜尋條件。";
}

function setup() {
  const unique = key => [...new Set(projects.map(p => p[key]).filter(Boolean))];
  for (const key of KEYS) {
    const s = $(key), keep = s.value;
    s.replaceChildren(s.options[0]);
    for (const v of unique(key)) s.add(new Option(v, v));
    s.value = unique(key).includes(keep) ? keep : "";
  }
  $("people").replaceChildren(...unique("teacher").map(name => {
    const b = el("button", `${name}（${projects.filter(p => p.teacher === name).length}）`);
    b.addEventListener("click", () => {
      $("q").value = $("field").value = $("use").value = "";
      $("teacher").value = name;
      render();
      $("works").scrollIntoView();
    });
    return b;
  }));
  render();
}

for (const id of ["q", ...KEYS]) $(id).addEventListener("input", render);

(async () => {
  try {
    const rows = await loadSheet();
    projects = rows || PROJECTS;
  } catch (e) {
    console.warn("讀取試算表失敗，改用 projects.js：", e);
    projects = PROJECTS;
  }
  projects = projects.map(p => ({ ...p, updated: normDate(p.updated) }));
  setup();
  await syncDates();
  setup();
})();
