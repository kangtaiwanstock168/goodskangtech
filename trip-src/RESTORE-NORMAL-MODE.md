# 還原一般模式／雙模式說明（2026-12-14）

阿康決定暫時只上關卡模式，一般模式先取消但完整備份，之後可還原。

## 備份位置

- GitHub repo：`kangtaiwanstock168/goodskangtech`
- 備份 branch：`backup/normal-mode-2026-12-14`
- 備份指向 commit：`05469ff711465b2d742661c61a51fb69e7742404`（建立備份當下的 main HEAD）
- 雙模式開關版 commit：`c894e016e82cfe92d4e5d651383c6f7c99931cc1`（trip: 全站正常/關卡模式開關＋GA模式追蹤）
- 雙模式實作檔：`trip-src/src/extra27.js`（備份 branch 上的版本含頂部開關、預設正常、localStorage `akangModeV1`、GA mode_view/mode_switch/mode_feature）

## 還原步驟（恢復雙模式開關）

1. 從備份 branch 取回 `trip-src/src/extra27.js`，覆蓋 main 上的同名檔案（或直接把 main 的 extra27.js 還原到 c894e01 版本）。
2. 用 `trip-src/build.py` 重建 `trip-staging/index.html`。
3. 本地實測：開關存在、可切 normal/quest、localStorage 記住、GA 三事件觸發；跑既有測試 t_v2a／t_v2b 全過。
4. Push 到 main，等 GitHub Actions trip-gate 全綠自動發布正式站，再驗證 https://goodskang.tw/trip/ 線上出現開關。
5. 若要整站回到備份當下狀態，不要 force push main；以備份 branch 的檔案逐一還原後走同樣的 gate 流程。

## 目前正式站狀態（只上關卡模式）

- 無模式開關，進站直接 quest 皮膚；舊使用者 localStorage 存 `normal` 也會被導到 `quest` 並覆寫。
- GA 繼續送 `mode_view`（mode=quest）與 `mode_feature`（帶 mode=quest）；無開關，不送 `mode_switch`。
