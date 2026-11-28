# 專案開發規範（AGENTS.md）

本文件記錄 `tourapp`（行程助理）專案的開發鐵律。每次修改本專案程式碼時，皆必須嚴格遵守以下規範。

## 1. 修改前自動同步 GitHub 最新版本（防版本衝突）

- **鐵律**：每次準備修改本專案任何程式碼檔案前，即使使用者沒有主動提醒，皆必須先確認並同步 GitHub `origin/main` 最新版本，避免與 GitHub 網頁版或其他裝置的手動修改產生衝突：
  1. 先檢查本機狀態並抓取遠端最新進度：`git status` 與 `git fetch origin main`。
  2. 若目前位於 `main` 分支、工作區乾淨且僅落後遠端，自動執行 `git pull --ff-only origin main` 完成同步後再開始修改。
  3. 若本機已有未提交變更，或與 `origin/main` 出現分叉（同時 ahead 與 behind），**嚴禁**強制覆蓋或 `git reset --hard`；必須先向使用者回報差異並安全處理（如 `git stash` / `git pull --rebase`）後再繼續修改。
- 本專案亦透過 `.agents/hooks.json` 綁定 `SessionStart` Hook（`.agents/scripts/sync_github_main.py`），每次開啟新對話時會自動於背景執行安全快進同步。

## 2. 機密資訊安全規範

- **鐵律**：**嚴禁**將新的 API Key、Token、密碼等機密資訊寫死進程式碼中；敏感設定應透過環境變數或既有設定機制管理，切勿誤將 `.env` 或私有憑證提交至 Git。

## 3. 修改後建置驗證與自動部署流程（Vercel）

- **鐵律**：每次修改完專案檔案後，必須嚴格遵守以下順序：
  1. **本機語法與建置檢查**：
     - 若本機已安裝 Node.js / npm，先執行 `npm run build`（首次可先 `npm install`）確認打包零錯誤。
     - 若本機未安裝 Node.js，則先以本機 Python 腳本檢查修改過的 `.jsx` / `.css` / `.html` 括號與標籤完整性，以及 Hook 腳本的 `python3 -m py_compile` 與 JSON 格式驗證。
  2. **確認零錯誤後才推送**：確認檢查全數通過後，才執行 `git add`、`git commit` 與 `git push`，將變更推送至 GitHub `main` 分支以觸發 **Vercel** 自動部署。
  3. 若有任何語法或建置錯誤，嚴禁執行 commit 或 push，必須先修正並重新驗證通過。

## 4. 共用視覺偏好與無障礙規範

- 維持與 `webex-ai-backend` 控制面板一致的字體大小調整（`A` / `A+` / `A++`）與深色／淺色模式切換體驗，並透過 `localStorage` 保存每位使用者的個人偏好。
