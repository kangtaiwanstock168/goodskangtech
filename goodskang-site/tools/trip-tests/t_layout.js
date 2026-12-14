// 版面與 GA 測試（2026/12/7 阿康「1-4 都做、也要做 GA」）：
// 1. 「這趟一定要去哪？」排好後收成一行：預設收起、寫對已勾幾個／名稱、點「改一下」打開、點景點後保持打開、點「收起」收回、
//    有排不下或天數改短的警告時一定打開、別處「回上面取消」的按鈕點了會打開；收起時每日行程緊接在總價下面。
// 2. 手機（699px 以下）小字至少 13px、內文 14px 的規則存在。
// 3. iPad／寬螢幕（760px 以上）兩欄：左邊勾選＋每日行程、右邊登機證總價；兩欄跟手機的區塊一樣多、總價一樣。
// 4. GA：?notrack／?v=q／自動化瀏覽器不載入 GA，?notrack 之後同一台裝置也不載入，?track=1 解除。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const ok=(c,m)=>{n++;if(!c)fails.push(m)};
function mk(url,wide,store){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:url||'https://goodskang.tw/trip/',beforeParse(w){
  w.matchMedia=q=>({matches:!!wide&&/min-width:\s*760px/.test(q),media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
  if(store)for(const [k,v] of Object.entries(store))w.localStorage.setItem(k,v)}});
  dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};return dom}
async function plan(dom,city,who){const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click();return !!e};
  c(`[data-city="${city}"]`);await tick();const cal=[...d.querySelectorAll('[data-cal]')].map(x=>x.dataset.cal).filter(x=>x>='2027-01-18');
  for(let k=0;k<4&&!d.querySelector('[data-cal="2027-01-18"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');await tick();
  c(`[data-who="${who}"]`);if(who==='family'){c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]')}c('#goBtn2');await tick();c('#goBtn');await tick();c(d.querySelectorAll('[data-budget]')[1]);await tick();return {d,c}}
(async()=>{
// 2026-12-14 流程改版：進站強制第 1 步首頁、一定要去是第 4 步獨立一步
{const dom=mk();const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click();return !!e};await tick();
 ok(/這次想飛去哪/.test(T(d.querySelector('h1'))),'流程：進站第一眼不是第 1 步選城市首頁');
 ok(/1 選城市/.test(T(d.querySelector('.steps')))&&/4 一定要去/.test(T(d.querySelector('.steps')))&&/5 預算/.test(T(d.querySelector('.steps'))),'流程：步驟指示沒有 1 選城市→4 一定要去→5 預算');
 c('[data-city="東京"]');await tick();for(let k=0;k<4&&!d.querySelector('[data-cal="2027-01-18"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');await tick();
 c('[data-who="family"]');c('#goBtn2');await tick();
 ok(/這趟一定要去哪/.test(T(d.querySelector('h1'))),'流程：旅伴下一步不是「這趟一定要去哪？」');
 ok(/不選也可以/.test(T(d.querySelector('#app'))),'流程：一定要去那步沒明講不選也可以');
 ok(!d.querySelector('#wBody').hidden,'流程：一定要去那步景點清單沒有展開');
 const w=d.querySelector('#wishTop [data-wish]:not([data-wish=""]):not([aria-disabled="true"])');if(w){c(w);await tick();ok(/已選 1 個/.test(T(d.querySelector('#goBtn'))),'流程：勾了景點下一步按鈕沒顯示已選幾個')}
 c('#goBtn');await tick();ok(!!d.querySelectorAll('[data-budget]')[1],'流程：一定要去下一步沒有到預算步');
 c(d.querySelectorAll('[data-budget]')[1]);await tick();ok(!!d.querySelector('[data-act="poster"]'),'Threads 海報：分享區沒有海報圖按鈕');ok(/Threads 海報/.test(T(d.querySelector('[data-act="poster"]'))),'Threads 海報：按鈕文字不對');
 dom.window.close()}
for(const city of CITIES)for(const who of ['family','solo']){const tag=`${city}/${who}`;
 const dom=mk();try{const {d,c}=await plan(dom,city,who);
  const phoneIds=[...d.querySelectorAll('#app [id]')].map(e=>e.id).sort().join(','),phoneTotal=T(d.querySelector('#passCard .total'));
  const wt=d.querySelector('#wishTop'),body=d.querySelector('#wBody');
  if(!wt||!body){fails.push(`${tag} 找不到「這趟一定要去哪？」區塊`);continue}
  const hasWarn=!!wt.querySelector('.warn');
  if(!hasWarn){ok(body.hidden,`${tag} 排好後勾選區沒有收起`);ok(!!wt.querySelector('[data-wfold="1"]'),`${tag} 收起時沒有「改一下」按鈕`);}
  const on=[...wt.querySelectorAll('[data-wish]:not([data-wish=""])[aria-pressed="true"]')].length,line=T(wt.querySelector('.wfold'));
  if(!hasWarn)ok(on?line.includes(`已勾 ${on} 個`):line.includes('還沒勾'),`${tag} 收起那行寫的勾選數不對：「${line}」（實際 ${on} 個）`);
  // 收起時：總價→（跳轉列）→勾選那一行→每日行程
  const app=d.querySelector('#app'),pos=e=>e?[...app.querySelectorAll('*')].indexOf(e):-1;
  const q=d.querySelector('.card.quick'),tabs=d.querySelector('.tabs'),day=d.querySelector('.card.day');
  ok(pos(q)>=0&&pos(q)<pos(wt)&&pos(wt)<pos(tabs)&&pos(tabs)<pos(day),`${tag} 順序不是 總價→勾選→每日行程`);
  // 打開、點景點後還開著、收起
  c('[data-wfold="1"]');await tick();ok(!d.querySelector('#wBody').hidden,`${tag} 點「改一下」沒有打開`);
  const w1=d.querySelector('#wishTop [data-wish]:not([data-wish=""]):not([aria-disabled="true"])');if(w1){c(w1);await tick();ok(!d.querySelector('#wBody').hidden,`${tag} 勾景點之後勾選區又收起來了`)}
  if(d.querySelector('[data-wfold="0"]')){c('[data-wfold="0"]');await tick();ok(d.querySelector('#wBody').hidden,`${tag} 點「收起」沒有收回`)}
  else ok(!!d.querySelector('#wishTop .warn'),`${tag} 打開時沒有「收起」按鈕（也沒有警告）`);
  // 別處「回上面取消」的按鈕
  const jb=d.createElement('button');jb.dataset.jump='wishTop';d.body.appendChild(jb);jb.click();await tick();ok(!d.querySelector('#wBody').hidden,`${tag} 點「回上面取消」後勾選區沒有打開`);
  // 有警告時一定打開：天數改短的警告
  dom.window.__E("window.__wOpen=0;window.__wCut=['測試景點'];screen()");await tick();ok(!d.querySelector('#wBody').hidden&&/測試景點/.test(T(d.querySelector('#wishTop'))),`${tag} 有「已經自動拿掉」警告時勾選區沒打開`);
  dom.window.__E("window.__wCut=null;screen()");
  // 寬螢幕
  const dw=mk(null,true);const W=await plan(dw,city,who);const D=W.d;const g=D.querySelector('.rgrid');
  ok(!!g,`${tag} 寬螢幕沒有兩欄`);
  if(g){const L=g.querySelector('.rL'),R=g.querySelector('.rR');
   ok(L&&L.querySelector('#wishTop')&&L.querySelector('.tabs')&&L.querySelector('.card.day'),`${tag} 寬螢幕左欄少了勾選或每日行程`);
   ok(R&&R.querySelector('#passCard'),`${tag} 寬螢幕右欄沒有總價登機證`);
   ok([...D.querySelectorAll('#app [id]')].map(e=>e.id).sort().join(',')===phoneIds,`${tag} 寬螢幕跟手機的區塊不一樣`);
   ok(T(D.querySelector('#passCard .total'))===phoneTotal,`${tag} 寬螢幕總價跟手機不同`)}
  ok(!d.querySelector('.rgrid'),`${tag} 手機出現兩欄`);
  dw.window.close();
 }catch(e){fails.push(`${tag} 執行錯誤 ${e.message}`)}dom.window.close()}
// 手機字級規則
const css=(src.match(/<style>[\s\S]*?<\/style>/g)||[]).join('');
const m=css.match(/@media \(max-width:699px\)\{([^@]*?)\}\s*\.wkcap/);ok(!!m&&/small[^{]*\{font-size:14px!important\}|font-size:14px!important/.test(css.slice(css.indexOf('@media (max-width:699px)'),css.indexOf('@media (max-width:699px)')+260)),'手機 14px 字級規則不見了');
// GA
const ga=d=>!![...d.querySelectorAll('script[src]')].find(s=>/googletagmanager/.test(s.src));
for(const [u,want,store,why] of [['https://goodskang.tw/trip/',true,null,'一般訪客'],['https://goodskang.tw/trip/?notrack',false,null,'?notrack'],['https://goodskang.tw/trip/?v=q12',false,null,'?v=q 測試網址'],['https://goodskang.tw/trip/',false,{akangNoTrack:'1'},'之前用過 ?notrack 的裝置'],['https://goodskang.tw/trip/?track=1',true,{akangNoTrack:'1'},'?track=1 解除']]){
  const x=mk(u,false,store);ok(ga(x.window.document)===want,`GA ${why}：${want?'應該載入卻沒載入':'不該載入卻載入了'}`);x.window.close()}
{const x=new JSDOM(src,{runScripts:'dangerously',url:'https://goodskang.tw/trip/',beforeParse(w){Object.defineProperty(w.navigator,'webdriver',{get:()=>true})}});ok(!ga(x.window.document),'GA 自動化瀏覽器不該載入卻載入了');x.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
