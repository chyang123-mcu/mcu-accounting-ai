# 銘傳大學會計系 AI 成果展示平台（草案）

彙整老師們的 AI 成果。作品簡介與分類待作者確認。

## 檔案
- `index.html`：網頁
- `style.css`：樣式
- `script.js`：搜尋與篩選
- `sheet.js`：作品清單來源的 Google 試算表 ID
- `projects.js`：備份清單（試算表讀不到時才使用）

## 新增或刪除作品
打開 Google 試算表的第一個分頁：加一列＝新增作品，刪一列＝刪除作品，存檔後重新整理網站即可看到。
欄位：作品名稱、作者、領域、用途、簡介、工具、Repo網址、示範網址、更新日期。網址請填 https:// 開頭，沒有就留空。
更新日期可留空：網站會自動抓該作品 GitHub repo 最近一次更新的日期。

## 發布到 GitHub Pages
1. 建立一個 Public Repository。
2. 選 Add file → Upload files，上傳全部檔案後按 Commit changes。
3. 到 Settings → Pages，Source 選 Deploy from a branch，Branch 選 main 與 /(root)，按 Save。
4. 稍等幾分鐘，同一頁面會顯示網站網址。

## 上線前
- 取得系上對使用名稱的同意，以及老師的公開同意。
- 正式發布時，刪除 `index.html` 中的草案提示列。
