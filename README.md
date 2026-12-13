# 銘傳大學會計系 AI 成果展示平台（草案）

彙整老師們的 AI 成果。作品簡介與分類待作者確認。

## 檔案
- `index.html`：網頁
- `style.css`：樣式
- `script.js`：搜尋與篩選
- `projects.js`：作品清單（新增作品只需改這個檔案）

## 發布到 GitHub Pages
1. 建立一個 Public Repository。
2. 選 Add file → Upload files，上傳全部檔案後按 Commit changes。
3. 到 Settings → Pages，Source 選 Deploy from a branch，Branch 選 main 與 /(root)，按 Save。
4. 稍等幾分鐘，同一頁面會顯示網站網址。

## 上線前
- 取得系上對使用名稱的同意，以及老師的公開同意。
- 正式發布時，刪除 `index.html` 中的草案提示列。

## 更新日期自動同步
`.github/workflows/sync-updated.yml` 每 3 小時執行 `scripts/sync-updated.mjs`，依每件作品 repo 最後一次推送的時間（台北時間）更新 `projects.js` 的 `updated`，有變更就自動 commit。想立即同步，可到 Actions → 同步作品更新日期 → Run workflow。日期只會往後更新。
