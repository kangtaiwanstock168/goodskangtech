// 2.0 第三批測試（2026/12/8）：淺草寺評論日期（不准回推）、(5) 東京 Klook 只列有優惠的票（12/8 實查價）、(10) 預算三檔分項＝實際排出來的數字、
// (14) 親子徽章與午睡沿用正式站那套、(20) 2.0 的兩間飯店價格對不上不搬、2.0 的錯誤聯盟編號不准出現
const {JSDOM}=require('jsdom');const fs=require('fs');
const raw=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8');const src=raw.replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const ok=(c,m)=>{n++;if(!c)fails.push(m)};const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
function mk(){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/?v=q',beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addEventListener(){},removeEventListener(){}})}});dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};return dom}
async function to3(dom,city,who){const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click();return !!e};
 c(`[data-city="${city}"]`);await tick();for(let k=0;k<4&&!d.querySelector('[data-cal="2027-01-18"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');await tick();
 c(`[data-who="${who}"]`);if(who==='family'){c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]')}c('#goBtn2');await tick();c('#goBtn');await tick();return {d,c}}
(async()=>{
ok(!/goodskang_trip_kol/.test(raw),'2.0 的錯誤 Klook 聯盟編號（goodskang_trip_kol）不准出現');ok(!/阿康實測/.test(raw),'不准出現阿康實測');
ok(!/三井花園飯店上野|MIMARU/.test(raw),'(20) 2.0 的兩間飯店價格跟 Klook 對不上，不該搬上來');
// 淺草寺評論日期
{const dom=mk();const E=dom.window.__E;const v=E("JSON.stringify(VOICE['東京|asakusa'])");ok(/2026\/12\/8 看 Google 地圖評論/.test(v),'淺草寺評論要寫 12/8 實際查看的日期');ok(!/"y"/.test(v),'淺草寺評論沒查證到的 YouTube 留言要拿掉');
 const ex=T(dom.window.document.querySelector('#exampleCard'));ok(/淺草寺 2026\/12\/8 查看/.test(ex)&&!/2026\/12\/1/.test(ex),'範例的淺草寺日期要是 12/8 查看，不能用回推的 12/1');ok(!/平日晚上也很擠/.test(ex),'範例不該再寫已查不到的「平日晚上也很擠」');dom.window.close()}
// (5) 東京 Klook 區
const KEEP={'1410':'NT$427 起，零售價 NT$475','25300':'NT$718 起，零售價 NT$781','84374':'NT$1,245 起，零售價 NT$1,357','2276':'NT$699 起，零售價 NT$1,007','695':'NT$1,816 起'};
let seen=new Set();
for(const [who,wish] of [['family',''],['friends','teamlab'],['friends','hp'],['friends','sanrio'],['friends','shibuya'],['friends','borderless'],['solo','skytree'],['family','disneysea']]){const dom=mk();const {d,c}=await to3(dom,'東京',who);c(d.querySelectorAll('[data-budget]')[1]);await tick();if(wish){c('[data-wfold="1"]');c('[data-wmore]');c(`[data-wish="${wish}"]`);await tick()}
 const k=d.querySelector('.klist');if(!k){dom.window.close();continue}
 k.querySelectorAll('.ci').forEach(ci=>{const a=ci.querySelector('a[data-kaff]');if(!a)return;const id=(decodeURIComponent(a.href).match(/activity\/(\d+)/)||[])[1];if(!id)return;seen.add(id);
  ok(!!KEEP[id],`(5) 東京 Klook 區出現沒有優惠的票 #${id}（${T(ci).slice(0,30)}）`);if(KEEP[id])ok(T(ci).includes(KEEP[id])&&T(ci).includes('2026/12/8 看到的價格'),`(5) 東京 #${id} 的價格不是 12/8 實查價：${T(ci).slice(0,80)}`);ok(/aid=146273/.test(a.href),`(5) 東京 #${id} 少了 aid=146273`)});
 ok(/阿康會拿到分潤/.test(T(k)),'(5) Klook 區的分潤揭露不見了');dom.window.close()}
ok(seen.has('1410')&&seen.has('25300'),'(5) 東京 Skyliner、teamLab Planets 應該出現在 Klook 區');ok(!seen.has('70672')&&!seen.has('41352')&&!seen.has('20707'),'(5) SHIBUYA SKY、晴空塔、teamLab Borderless 沒有優惠，不該在 Klook 區');
// (10) 預算三檔分項＝排出來的數字
for(const city of CITIES)for(const who of ['family','solo']){for(let ti=0;ti<3;ti++){const dom=mk();const {d,c}=await to3(dom,city,who);const b=d.querySelectorAll('[data-budget]')[ti];const tb=b&&b.querySelector('.tbk');ok(!!tb,`(10) ${city}/${who} 第 ${ti+1} 檔沒有分項`);if(!tb){dom.window.close();continue}
  const num=s=>+String(s).replace(/,/g,'');const g=k=>{const m=T(tb).match(new RegExp(k+' NT\\$([\\d,]+)'));return m?num(m[1]):0};const f=g('機票'),h=g('住宿'),l=g('吃喝交通'),x=g('門票'),tot=num((T(tb).match(/＝NT\$([\d,]+)/)||[])[1]);
  ok(f+h+l+x===tot,`(10) ${city}/${who} 第 ${ti+1} 檔分項加起來 ${f+h+l+x} 不等於 ${tot}`);c(b);await tick();const e=dom.window.__E('plan.est');
  ok(e.flight===f&&e.hotel===h&&e.local===l&&(e.tixT||0)===x&&e.total===tot,`(10) ${city}/${who} 第 ${ti+1} 檔分項跟按下去排出來的不一樣（${f}/${h}/${l}/${x}/${tot} vs ${e.flight}/${e.hotel}/${e.local}/${e.tixT}/${e.total}）`);
  ok(+b.dataset.budget>=tot,`(10) ${city}/${who} 第 ${ti+1} 檔按鈕的預算比分項加總還少`);dom.window.close()}}
// 首頁第一屏：標題下面第一個就是東京大卡，促銷快訊、範例、心得牆都排在所有城市卡後面（阿康 12/8：不然不知道從哪開始用起）
{const dom=mk();const d=dom.window.document;await tick();const app=d.querySelector('#app');const post=app.querySelector('button.post[data-city="東京"]');const tix=app.querySelector('.tix');const h1=app.querySelector('h1');ok(post&&tix&&h1,'首頁找不到東京大卡或城市卡');if(post&&tix&&h1){let e=h1.nextElementSibling;while(e&&e.classList.contains('hint'))e=e.nextElementSibling;ok(e===post,'首頁標題下面第一個不是東京大卡：'+(e&&(e.id||e.className)));for(const id of ['promoCard','exampleCard','wallCard']){const x=d.getElementById(id);if(x)ok(!!(tix.compareDocumentPosition(x)&dom.window.Node.DOCUMENT_POSITION_FOLLOWING),id+' 跑到城市卡前面了')}}dom.window.close()}
// (14) 親子徽章與午睡沿用正式站那套
{const dom=mk();const {d,c}=await to3(dom,'東京','family');c(d.querySelectorAll('[data-budget]')[1]);await tick();let t='',badge=0;const days=d.querySelectorAll('.tabs [data-day]').length;for(let i=0;i<days;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();t+=T(d.querySelector('#app'));badge+=d.querySelectorAll('.kidb i').length}ok(/到 15:00 不排行程/.test(t),'(14) 午睡「到 15:00 不排行程」不見了');ok(!/13:30–15:30/.test(t),'(14) 不要另起一套 2.0 的 13:30–15:30 午睡');dom.window.close()}
// 正式站的親子徽章在大阪環球影城那天會出現（東京迪士尼那天正式站本來就沒顯示，沿用不另改）
{const dom=mk();const {d,c}=await to3(dom,'大阪','family');c(d.querySelectorAll('[data-budget]')[1]);await tick();let badge=0;const days=d.querySelectorAll('.tabs [data-day]').length;for(let i=0;i<days;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();badge+=d.querySelectorAll('.kidb i').length}ok(badge>0,'(14) 親子徽章不見了（大阪）');dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
