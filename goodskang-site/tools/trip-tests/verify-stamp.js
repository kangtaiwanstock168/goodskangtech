// Netlify 建站前的關卡：線上要用的旅遊 App 檔案，必須是「通過三組自動測試」的那一版。
// 測試由 GitHub Actions（.github/workflows/trip-gate.yml）跑，通過才會寫 PASSED.json。
// 檔案內容跟通過測試的版本不一樣（有人沒經過測試直接改）→ 這裡回傳失敗，Netlify 不會部署。
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const html=path.join(__dirname,'..','..','static','trip','index.html');
const stamp=path.join(__dirname,'PASSED.json');
const sha=crypto.createHash('sha256').update(fs.readFileSync(html)).digest('hex');
let ok='';try{ok=JSON.parse(fs.readFileSync(stamp,'utf8')).sha256}catch(e){}
if(sha!==ok){console.error('[trip-gate] 擋下部署：static/trip/index.html 不是通過自動測試的版本。\n  目前檔案 '+sha+'\n  通過測試 '+(ok||'（沒有紀錄）')+'\n  請把新版放到 repo 根目錄 trip-staging/index.html，讓 trip-gate 測試通過後自動發布。');process.exit(1)}
console.log('[trip-gate] 旅遊 App 是通過測試的版本 '+sha.slice(0,12));
