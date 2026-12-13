// 依每件作品 repo 的最後推送時間（台北時間）自動更新 projects.js 的 "updated"。
// 只會把日期往後更新，不會覆蓋手動填寫的較新日期。
import { readFileSync, writeFileSync } from "node:fs";

const FILE = "projects.js";
const src = readFileSync(FILE, "utf8");
const start = src.indexOf("["), end = src.lastIndexOf("]");
const head = src.slice(0, src.indexOf("const PROJECTS"));
const projects = JSON.parse(src.slice(start, end + 1));
const headers = { Accept: "application/vnd.github+json", "User-Agent": "catalog-sync" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

let changed = 0;
for (const p of projects) {
  const m = /^https:\/\/github\.com\/([^/]+)\/([^/#?]+)/.exec(p.repo || "");
  if (!m) continue;
  const res = await fetch(`https://api.github.com/repos/${m[1]}/${m[2]}`, { headers });
  if (!res.ok) { console.warn(`略過 ${p.title}：HTTP ${res.status}`); continue; }
  const { pushed_at } = await res.json();
  if (!pushed_at) continue;
  const date = new Date(pushed_at).toLocaleDateString("sv-SE", { timeZone: "Asia/Taipei" });
  if (!p.updated || date > p.updated) {
    console.log(`${p.title}：${p.updated || "(空白)"} → ${date}`);
    p.updated = date;
    changed++;
  }
}

if (changed) writeFileSync(FILE, `${head}const PROJECTS = ${JSON.stringify(projects, null, 2)};\n`);
console.log(changed ? `已更新 ${changed} 件作品` : "沒有需要更新的日期");
