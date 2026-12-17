# TODO / 已知問題

## 已知問題
- **Firebase Realtime Database 曾被停用**：2026-12-17 發現回應 HTTP 423（deactivated），已在 console 按 Enable 恢復，`artical` 資料仍在。停用原因不明，之後可能再發生。文章讀取已加 10 秒逾時（`src/utils/withTimeout.ts`），前台文章頁逾時會顯示錯誤與「重新載入」；停用狀態下是否同樣走到逾時未實測（只測過網址不存在的情況）。
- **主 bundle 過大**：`npm run build` 產出的 `index-*.js` 約 1.27 MB，超過 Vite 500 kB 警告門檻。
- **`.env` 被 commit 且未使用**：Firebase 設定實際寫死在 `src/firebase/index.ts`，`.env` 內容程式沒有讀取。
- **`artical/ItemIntr`**：資料庫中存在此 key，但前端選單沒有連結，用途待確認。

- **`npm test` 會印出 UnoCSS 抓字型逾時錯誤**：Vitest 載入 `vite.config.ts` 的 UnoCSS（web fonts preset）時會去抓 Google Fonts，抓不到就印錯誤；測試結果不受影響。

## 畫面待處理（2026-12-17 手機 375 檢查）
- **首頁手機寬度溢出，待真機確認**：預覽分頁不自動更新畫面（`requestAnimationFrame` 不執行）時量到 scrollWidth 541，來源是頂部 `el-menu` 4 個項目全部橫排、尚未出現「…」；以截圖強制更新後選單收成 2 連結 +「…」，scrollWidth 為 375。推斷為 Element Plus 要等畫面更新才計算收合，未驗證。確認方式：實體手機開首頁看能否左右滑，或 DevTools 量 `document.documentElement.scrollWidth`。

## 尚未驗證
- 文章目錄「目前段落」標示：預覽環境中程式捲動不觸發 scroll 事件，是以手動補發事件驗證；真人手指 / 滑鼠捲動未實測。
- 首頁角色介紹文字淡入：預覽環境以程式捲動驗證；真人捲動手感、系統「減少動態」開啟時的畫面未實測（後者僅單元測試涵蓋）。
- 文章編輯頁：2026-12-17 於本機實測登入、改分類名稱與內文、送出成功（CompleteGuide）；「送出」列在頁面中段捲動時是否持續固定、送出失敗時的提示未實測。
- 讀取逾時：後台列表與編輯頁逾時後的 `alert` 未實測；文章頁 loading 圈在「減少動態」下的畫面未實測。
