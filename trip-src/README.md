# 阿康的旅遊 App 原始碼（goodskang.tw/trip/）

正式站的 `goodskang-site/static/trip/index.html` 是由這裡組出來的單一檔案。這個資料夾本身不會觸發部署。

- `template.html`：版面、CSS 和主流程，裡面有 `%%DATA%%`、`%%EXTRA13%%` 這類標記
- `src/*.js`：21 個片段，依 build.py 裡 PARTS 的順序塞進範本（後面的片段可以覆蓋前面的設定）
- `build.py`：組檔腳本

## 改版流程
1. 改 `template.html` 或 `src/` 裡的片段
2. `python3 trip-src/build.py` → 輸出 `trip-src/dist/index.html`（不進 git），先在本機測：
   `TRIP_HTML=$PWD/trip-src/dist/index.html bash goodskang-site/tools/trip-tests/run-city.sh 東京`
3. 要上線時 `python3 trip-src/build.py --staging` → 寫到 `trip-staging/index.html`，連同 trip-src 一起 commit、push 到 main
4. GitHub Actions trip-gate 跑 10 城市 × 13 組測試，全過才複製到正式站並寫 PASSED.json，Netlify 才部署

不要手動改 `goodskang-site/static/trip/index.html`。
