// 2.0 第一批搬運測試（2026/12/8 康寶／阿康指定）：
// (1) 淺色 #F8FAFC、莫蘭迪藍 #38637e、珊瑚橘 #e04f28，原生 CSS、不用 Tailwind CDN；(2) 寬版 1152px、跳轉列黏在上方、手機置底操作列；
// (3) 每日分頁防禦性 CSS；(6) 動作連結至少 44px；(7) Klook 優惠碼＋分潤揭露（R2-03 起改常駐顯示，不收合；揭露不可刪）、一鍵複製、退稅折疊、FAQ；
// (11) 預設日期＝下個月 10～14 號；(16) 深色模式手動切換（跟系統→淺色→深色）；
// 阿康決定：迪士尼 Klook NT$1,816 起要留、3 歲／4–5 歲選擇器移到結果頁門票區（2026-12-14 易用性：精靈只問一層）、不准出現「阿康實測」；Klook 連結都要帶 aid=146273。
const {JSDOM}=require('jsdom');const fs=require('fs');
const raw=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8');const src=raw.replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const ok=(c,m)=>{n++;if(!c)fails.push(m)};const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
function mk(store){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/?v=q',beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});if(store)for(const [k,v] of Object.entries(store))w.localStorage.setItem(k,v)}});dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};return dom}
async function plan(dom,city,who,small){const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click();return !!e};
 c(`[data-city="${city}"]`);await tick();for(let k=0;k<4&&!d.querySelector('[data-cal="2027-01-18"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');await tick();
 c(`[data-who="${who}"]`);if(who==='family'){c('[data-kid="0"][data-age="baby"]');c(`[data-kid="1"][data-age="${small?'small':'big'}"]`);dom.__k45=!!d.querySelector('[data-kid45]')}c('#goBtn2');await tick();c('#goBtn');await tick();c(d.querySelectorAll('[data-budget]')[1]);await tick();return {d,c}}
(async()=>{
const css=(raw.match(/<style>[\s\S]*?<\/style>/g)||[]).join('');
ok(/--bg:light-dark\(#F8FAFC/i.test(css)&&/--ai:#38637e/i.test(css)&&/--red:light-dark\(#e04f28/i.test(css),'(1) 新配色變數不見了（#F8FAFC／#38637e／#e04f28）');
ok(!/cdn\.tailwindcss\.com|unpkg\.com\/lucide/.test(raw),'(1) 不可以載入 Tailwind CDN 或 lucide CDN');
ok(/\.total\{font-size:clamp\(44px/.test(css),'(1) 總價放大的規則不見了');
ok(/\.secnav\{position:sticky;top:0/.test(css),'(2) 跳轉列黏在上方的規則不見了');
ok(/\.wrap:has\(\.rgrid\)\{max-width:1152px\}/.test(css),'(2) 寬版 1152px 的規則不見了');
ok(/\.tabbar\{position:fixed;[^}]*bottom:0/.test(css),'(2) 手機置底操作列不見了');
ok(/\.tabs>\*\{flex:0 0 auto;min-width:0/.test(css)&&/\.card\.day,\.card\.day \*\{min-width:0;overflow-wrap:anywhere\}/.test(css),'(3) 每日分頁防禦性 CSS 不見了');
ok(/#app a\.maplink,#app \.fee a,#app \.feek a,#app \.klist a,#app a\.mini,#app \.lk,#app \.cpy[^{]*\{display:inline-flex;[^}]*min-height:44px/.test(css)&&/button\.ct\{min-height:44px/.test(css),'(6) 44px 按鈕規則不見了');
ok(!/阿康實測/.test(raw),'阿康決定：不可以出現「阿康實測」');
// (11) 預設日期：沒排過的新訪客＝下個月 10～14 號
{const x=mk();const S=x.window.__E('S');const t=new Date(Date.now()-new Date().getTimezoneOffset()*6e4);const y=t.getUTCMonth()===11?t.getUTCFullYear()+1:t.getUTCFullYear(),m=(t.getUTCMonth()+1)%12+1;const want=`${y}-${String(m).padStart(2,'0')}-10`;
 ok(S.date===want,`(11) 預設出發日應該是 ${want}，現在是 ${S.date}`);ok(S.ret===want.slice(0,8)+'14'&&S.days===5,`(11) 預設回程應該是 ${want.slice(0,8)}14、5 天，現在是 ${S.ret}／${S.days}`);x.window.close()}
// (16) 深色模式切換
{const x=mk();const d=x.window.document,r=d.documentElement;const b=()=>d.querySelector('[data-theme-set]');ok(!!b(),'(16) 上方找不到深淺色切換鈕');
 if(b()){ok(!r.dataset.theme&&/跟系統/.test(T(b())),'(16) 預設應該跟系統');b().click();ok(r.dataset.theme==='light'&&x.window.localStorage.getItem('akangTheme')==='light'&&/淺色/.test(T(b())),'(16) 按一次應該變淺色並記住');
  b().click();ok(r.dataset.theme==='dark'&&x.window.localStorage.getItem('akangTheme')==='dark','(16) 按兩次應該變深色並記住');b().click();ok(!r.dataset.theme&&x.window.localStorage.getItem('akangTheme')===null,'(16) 按三次應該回到跟系統')}
 x.window.close();const y=mk({akangTheme:'dark'});ok(y.window.document.documentElement.dataset.theme==='dark','(16) 記住的深色模式重新打開沒有套用');y.window.close()}
for(const city of CITIES)for(const [who,small] of [['family',1],['solo',0]]){const tag=`${city}/${who}`;const dom=mk();try{const {d,c}=await plan(dom,city,who,small);
 // 看每一天
 const days=d.querySelectorAll('.tabs [data-day]').length||1;let kf=0,disc=0,cp=0,kl=0,badAid=[];
 for(let i=0;i<days;i++){const tb=d.querySelectorAll('.tabs [data-day]')[i];if(tb){tb.click();await tick()}
  d.querySelectorAll('.fee').forEach(f=>{const hasK=!!f.querySelector('a[data-kaff]');const det=f.querySelector('details.kfold, .kfold-open');
   if(hasK){kl++;if(det){kf++;if(/阿康會拿到分潤/.test(T(det)))disc++;const b=det.querySelector('[data-copy]');if(b){cp++;if(!T(det).includes(b.dataset.copy))fails.push(`${tag} 複製鈕的代碼跟文字對不上`)}}}});
  d.querySelectorAll('#app a[href*="klook.com"]').forEach(a=>{if(!/s\.klook\.com\/c\//.test(a.href)&&!/aid=146273/.test(a.href))badAid.push(a.href.slice(0,80))})}
 ok(kf===kl,`${tag} (7) 有 Klook 連結的門票格子 ${kl} 個，只有 ${kf} 個有揭露區（折疊面板／常駐區）`);ok(disc===kf,`${tag} (7) 揭露區裡少了分潤揭露（${disc}/${kf}）`);
 ok(!badAid.length,`${tag} Klook 連結少了 aid=146273：${badAid[0]||''}`);
 const code=dom.window.__E("(()=>{const x=(CTRY0()==='日本'||CTRY0()==='韓國')?KCODES.find(x=>!!x.kr===KR()&&TODAY<=x.u):null;return x?x.c:''})()");if(code&&kf)ok(cp===kf,`${tag} (7) 有優惠碼時每個折疊面板都要有一鍵複製（${cp}/${kf}）`);if(!code)ok(cp===0,`${tag} (7) 沒有優惠碼時不該出現複製鈕`);
 // FAQ
 const fq=d.querySelector('#faqCard');ok(fq&&fq.querySelectorAll('details.fold').length===5,`${tag} (7) 常見問題應該是 5 題折疊`);
 // 迪士尼 Klook 價、3–5 歲選擇器（阿康決定）
 if(city==='東京'&&who==='family'){ok(!dom.__k45&&!!d.querySelector('[data-kid45]'),'東京/family 3 歲／4–5 歲選擇器應該在結果頁門票區、精靈不問第二層');
  let dis='';for(let i=0;i<days;i++){const tb=d.querySelectorAll('.tabs [data-day]')[i];if(tb){tb.click();await tick()}const t=T(d.querySelector('.card.day'));if(/Klook 賣 NT\$1,816 起/.test(t))dis=t}
  ok(!!dis,'東京/family 迪士尼 Klook NT$1,816 起不見了（阿康決定要留）')}
 // 一鍵複製（模擬剪貼簿）
 if(code){let got='';dom.window.navigator.clipboard={writeText:v=>{got=v;return Promise.resolve()}};for(let i=0;i<days&&!got;i++){const tb=d.querySelectorAll('.tabs [data-day]')[i];if(tb){tb.click();await tick()}const b=d.querySelector('[data-copy]');if(b){b.click();await tick();await tick()}}
  if(kl)ok(got===code,`${tag} (7) 按「複製優惠碼」沒有複製到 ${code}（拿到「${got}」）`)}
 // 退稅折疊（小卡）
 c('[data-view="card"]');await tick();const tx=[...d.querySelectorAll('details.fold')].find(x=>/退稅/.test(T(x.querySelector('summary'))));ok(!!tx&&!tx.open&&/護照/.test(T(tx)),`${tag} (7) 小卡的退稅說明應該收在折疊裡（內容不刪）`);
 }catch(e){fails.push(`${tag} 執行錯誤 ${e.message}`)}dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
