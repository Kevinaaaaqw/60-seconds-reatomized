# Vue 3 + TypeScript + Vite

## 後端：Firebase

本專案沒有自架後端，前端直接連 Firebase 專案 `thealldata-c75de`：

- **Realtime Database**：文章存在 `artical/<articalId>`，讀寫在 `src/api/articlal/index.ts`
- **Authentication**（Email / Password）：後台登入，見 `src/api/member/index.ts`；`/edit`、`/editArtical/:id` 的登入檢查在 `src/router/index.ts`，規則在 `src/router/authRedirect.ts`
- Firebase 設定寫在 `src/firebase/index.ts`，沒有使用 `.env`。這些是可公開的前端設定
- **資料庫規則**（Firebase console → Realtime Database → Rules，2026-12-19 確認）：任何人可讀，只有指定的後台帳號（以 `auth.uid` 比對）可寫；實測未登入寫入會被拒絕。若刪除後台帳號重建，要核對新帳號的 User UID 是否與規則相同，不同就更新規則，否則無法儲存文章

`src/api/index.ts` 的 `http://localhost:3000` 只被已註解掉的 axios 寫法使用，目前沒有作用。

## 載入方式

- **Element Plus 只載用到的元件**：沒有 `app.use(ElementPlus)`。用到新元件時，在該檔 `import { ElXxx } from 'element-plus'`，並在 `src/main.ts` 補一行 `import 'element-plus/es/components/<元件>/style/css'`，漏了就沒有樣式。
- **Firebase 用到才下載**：首頁不載入。不要在 `main.ts`、`App.vue`、`router/index.ts` 直接 import `@/firebase` 或 `@/api`，否則每頁又會載入。
- **部署後舊分頁會自動重新整理一次**：部署會換掉 JS 檔名，部署前就開著的分頁換頁時要不到舊檔，由 `src/router/reloadOnStaleChunk.ts` 重新整理並前往目標頁。編輯頁有未送出的內容時，換頁前會先詢問；同一頁 60 秒內只試一次。

## 測試

`npm test` 以 Vitest 執行 `src/**/*.test.ts`。Vitest 固定在 3.x，因為最新版需要 Vite 6 以上，本專案仍是 Vite 5。

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).
