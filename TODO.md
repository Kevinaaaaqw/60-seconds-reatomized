# TODO / 已知問題

## 已知問題
- **Firebase Realtime Database 曾被停用**：2026-12-17 發現回應 HTTP 423（deactivated），已在 console 按 Enable 恢復，`artical` 資料仍在。停用原因不明，之後可能再發生。
- **主 bundle 過大**：`npm run build` 產出的 `index-*.js` 約 1.27 MB，超過 Vite 500 kB 警告門檻。
- **`.env` 被 commit 且未使用**：Firebase 設定實際寫死在 `src/firebase/index.ts`，`.env` 內容程式沒有讀取。
- **資料庫錯字「全程就」**：選單已改為「全成就」，但 `artical/CompleteGuide/name` 與該文 `content` 內仍為「全程就」，需在 Firebase console / 後台編輯器修正。
- **`artical/ItemIntr`**：資料庫中存在此 key，但前端選單沒有連結，用途待確認。

## 尚未驗證
- 登入（`/logIn`）與文章編輯（`/edit`、`/editArtical/:id`）在 2026-12-17 清理編譯產物後尚未實測。
