# 旅遊 App 上線關卡

新版 `index.html` 一律先放這個資料夾。push 之後 GitHub Actions 的 trip-gate 會自動跑三組測試（9 城市 × 身分 × 天數）：

- 全過 → 自動發布到 `goodskang-site/static/trip/index.html`，Netlify 才部署
- 有一項沒過 → 流程失敗，線上版本不動

不要直接改 `goodskang-site/static/trip/index.html`：Netlify 建站時會核對它是不是通過測試的那一版，不是就不部署。
