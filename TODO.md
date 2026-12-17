# TODO / 已知問題

## 已知問題
- **Firebase Realtime Database 曾被停用**：2026-12-17 發現回應 HTTP 423（deactivated），已在 console 按 Enable 恢復，`artical` 資料仍在。停用原因不明，之後可能再發生。
- **主 bundle 過大**：`npm run build` 產出的 `index-*.js` 約 1.27 MB，超過 Vite 500 kB 警告門檻。
- **`.env` 被 commit 且未使用**：Firebase 設定實際寫死在 `src/firebase/index.ts`，`.env` 內容程式沒有讀取。
- **資料庫錯字「全程就」**：選單已改為「全成就」，但 `artical/CompleteGuide/name` 與該文 `content` 內仍為「全程就」，需在 Firebase console / 後台編輯器修正。
- **`artical/ItemIntr`**：資料庫中存在此 key，但前端選單沒有連結，用途待確認。

- **`npm test` 會印出 UnoCSS 抓字型逾時錯誤**：Vitest 載入 `vite.config.ts` 的 UnoCSS（web fonts preset）時會去抓 Google Fonts，抓不到就印錯誤；測試結果不受影響。

## 畫面待處理（2026-12-17 手機 375 檢查）
- **首頁手機寬度溢出，待真機確認**：預覽分頁不自動更新畫面（`requestAnimationFrame` 不執行）時量到 scrollWidth 541，來源是頂部 `el-menu` 4 個項目全部橫排、尚未出現「…」；以截圖強制更新後選單收成 2 連結 +「…」，scrollWidth 為 375。推斷為 Element Plus 要等畫面更新才計算收合，未驗證。確認方式：實體手機開首頁看能否左右滑，或 DevTools 量 `document.documentElement.scrollWidth`。
- **首頁「故事」區白字配琥珀底**：對比度約 1.94，與先前影片標題同樣問題。
- **首頁「角色介紹」圖片接近滿版高**：區塊總長 3482px。
- **點擊區偏小**：首頁區塊導覽、footer 連結高度 20–24px。

## 尚未驗證
- 文章目錄「目前段落」標示：預覽環境中程式捲動不觸發 scroll 事件，是以手動補發事件驗證；真人手指 / 滑鼠捲動未實測。
- 登入（`/logIn`）與文章編輯（`/edit`、`/editArtical/:id`）在 2026-12-17 清理編譯產物後尚未實測。
