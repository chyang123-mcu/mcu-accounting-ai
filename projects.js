// 作品清單：teacher 為作者姓名；repo、demo 填 https:// 網址，沒有就留 ""。
const PROJECTS = [
  {
    "title": "開店吧！小老闆的第一本帳",
    "teacher": "chyang123-mcu",
    "field": "會計入門",
    "use": "教學教材",
    "summary": "5 分鐘會計營隊小遊戲：經營手搖飲店第一個月，用帳本天平、AI 記帳與數據偵探題認識會計，附排行榜，資料皆為虛構。",
    "tools": "HTML、Apps Script",
    "repo": "https://github.com/chyang123-mcu/shop_game",
    "demo": "https://chyang123-mcu.github.io/shop_game/",
    "updated": "2026-12-13"
  },
  {
    "title": "懂數據的商業偵探",
    "teacher": "chyang123-mcu",
    "field": "數位與 AI",
    "use": "教學教材",
    "summary": "會計營隊互動小遊戲，認識會計工作與 AI 的分工，案例資料皆為虛構。",
    "tools": "HTML、Apps Script",
    "repo": "https://github.com/chyang123-mcu/forensic_game",
    "demo": "https://chyang123-mcu.github.io/forensic_game/",
    "updated": "2026-12-07"
  },
  {
    "title": "會計小店長",
    "teacher": "chyang123-mcu",
    "field": "會計入門",
    "use": "教學教材",
    "summary": "給沒學過會計的高中生：經營手搖飲小攤，認識會計觀念與職涯。",
    "tools": "HTML",
    "repo": "https://github.com/chyang123-mcu/high-school-camp",
    "demo": "https://chyang123-mcu.github.io/high-school-camp/",
    "updated": "2026-12-07"
  },
  {
    "title": "財務會計金流平台",
    "teacher": "chyang123-mcu",
    "field": "會計資訊系統",
    "use": "教學教材",
    "summary": "進銷存、發票辨識與財務分析視覺化的課堂實作平台。",
    "tools": "HTML、JavaScript",
    "repo": "https://github.com/chyang123-mcu/finance-platform",
    "demo": "https://chyang123-mcu.github.io/finance-platform/",
    "updated": "2026-11-28"
  },
  {
    "title": "2026 ESG 高峰會專題論壇",
    "teacher": "chyang123-mcu",
    "field": "永續會計",
    "use": "教學教材",
    "summary": "IFRS S1/S2 趨勢、範疇一二三比較與永續財務化的互動專題網頁。",
    "tools": "HTML、Chart.js",
    "repo": "https://github.com/chyang123-mcu/ESG",
    "demo": "https://chyang123-mcu.github.io/ESG/",
    "updated": "2026-11-27"
  },
  {
    "title": "財務分析（建置中）",
    "teacher": "chyang123-mcu",
    "field": "財務會計",
    "use": "研究工具",
    "summary": "財務報表分析學習專案，目前只有規劃說明與授權檔。",
    "tools": "",
    "repo": "https://github.com/chyang123-mcu/financial-analysis",
    "demo": "",
    "updated": "2026-11-15"
  },
  {
    "title": "財會戰情室",
    "teacher": "chyang123-mcu",
    "field": "管理會計",
    "use": "實務應用",
    "summary": "資金與帳款指標看板，附 AI 秘書功能（需另設後端），數字為示範資料。",
    "tools": "HTML、Cloudflare Workers",
    "repo": "https://github.com/chyang123-mcu/financial-dashboard",
    "demo": "https://chyang123-mcu.github.io/financial-dashboard/",
    "updated": "2026-11-09"
  },
  {
    "title": "職涯領航看板（Sheet 測試版）",
    "teacher": "chyang123-mcu",
    "field": "職涯探索",
    "use": "測試版本",
    "summary": "會計系職涯領航看板的測試版本。",
    "tools": "HTML",
    "repo": "https://github.com/chyang123-mcu/MCU_SHEET_TEST",
    "demo": "https://chyang123-mcu.github.io/MCU_SHEET_TEST/",
    "updated": "2026-01-27"
  },
  {
    "title": "職涯領航看板（Google Sheet 版）",
    "teacher": "chyang123-mcu",
    "field": "職涯探索",
    "use": "教學教材",
    "summary": "特質分析、知識點與互動挑戰，學習紀錄可存到 Google Sheet。",
    "tools": "HTML、Google Sheet",
    "repo": "https://github.com/chyang123-mcu/MCU_Student_2",
    "demo": "https://chyang123-mcu.github.io/MCU_Student_2/",
    "updated": "2026-01-27"
  },
  {
    "title": "會計系職涯領航看板",
    "teacher": "chyang123-mcu",
    "field": "職涯探索",
    "use": "教學教材",
    "summary": "介紹會計系特質配對、關鍵知識與職涯路徑。",
    "tools": "HTML",
    "repo": "https://github.com/chyang123-mcu/MCU_Student",
    "demo": "https://chyang123-mcu.github.io/MCU_Student/",
    "updated": "2026-01-27"
  },
  {
    "title": "職涯領航看板（高中生互動版）",
    "teacher": "chyang123-mcu",
    "field": "職涯探索",
    "use": "教學教材",
    "summary": "高中生互動學習：特質分析、職涯地圖、挑戰與筆記。",
    "tools": "HTML",
    "repo": "https://github.com/chyang123-mcu/MCU_Student_1",
    "demo": "https://chyang123-mcu.github.io/MCU_Student_1/",
    "updated": "2026-01-26"
  },
  {
    "title": "智慧財報導航",
    "teacher": "chyang123-mcu",
    "field": "財務會計",
    "use": "教學教材",
    "summary": "匯入 PDF 財報，進行比率分析、互動演練與筆記。",
    "tools": "HTML、PDF.js",
    "repo": "https://github.com/chyang123-mcu/MCU-FA",
    "demo": "https://chyang123-mcu.github.io/MCU-FA/",
    "updated": "2026-01-06"
  },
  {
    "title": "《陸王》× MVP/PMF 互動學習",
    "teacher": "chyang123-mcu",
    "field": "創業與管理",
    "use": "教學教材",
    "summary": "以《陸王》為案例的市場規模、MVP 實驗與轉向單頁課程。",
    "tools": "HTML",
    "repo": "https://github.com/chyang123-mcu/MCU-WORK",
    "demo": "https://chyang123-mcu.github.io/MCU-WORK/",
    "updated": "2026-01-06"
  }
];
