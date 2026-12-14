// 樂園照日期算票價測試（2026/12/4 康寶指定；阿康 11:46：東京一人／朋友行程排到迪士尼也算進總價、3–5 歲多問 3 歲還是 4–5 歲；阿康 12/4 10:22 決定：東京系統推薦的迪士尼門票算進總價、迪士尼和環球影城 3–5 歲照當天兒童票算、卡片寫「3 歲免費、4–5 歲 ¥X」、過期 Klook 代碼不能出現；run14 補：還沒公布的日期標題不寫固定月份、要寫是哪一天，明細說明只在有照日期算樂園時才提樂園）：換不同出發日期，迪士尼／環球影城那天卡片上的門票、明細的門票列、總價、系統推薦時的提醒，都要對到官網那一天的價格。
// 官網價格表另外抄一份在這裡（2026/12/4 用瀏覽器開官網日曆核對），不跟程式共用，程式抄錯會被抓到。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const ALL=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');const CITIES=ALL.filter(c=>c==='東京'||c==='大阪');
const H=s=>s.trim().split(/\s+/).map(x=>x==='-'?null:+x*100);
const OFF={
 '東京':{wish:'tdl',ids:['disney','disneyland','disneysea'],
  cal:{'2026-12':H('- - - 109 124 119 109 109 109 109 109 124 119 109 109 109 109 109 124 119 109 109 109 119 124 124 119 119 119 119 119'),
   '2027-01':H('119 119 119 99 99 89 89 89 109 109 99 99 99 99 99 109 109 99 99 99 99 99 109 109 99 99 99 99 99 109 109'),
   '2027-02':H('99 99 99 99 99 109 109 99 99 99 99 99 109 109 99 99 99 99 99 109 109 99 99 99 99 99 109 109'),
   '2027-03':H('99 99 99 99 99 109 109 99 99 99 99 99 109 109 99 99 99 99 99 109 109 109 109 109 109 109 119 119 119 119 119'),
   '2027-04':H('119 119 119 119 109 109 109 89')},
  kid:{8900:5300,9900:5600,10900:5600,11900:5900,12400:5900}},
 '大阪':{wish:'usj',ids:['usj'],
  cal:{'2026-12':H('- - - 119 119 99 94 94 94 94 119 119 99 94 94 94 94 109 109 99 99 99 99 109 119 119 119 119 119 119 109'),
   '2027-01':H('109 109 109 99 94 89 84 99 109 109 99 94 89 89 99 99 99 99 94 94 99 99 99 94 94 89 89 94 99 99 94'),
   '2027-02':H('94 94 94 99')},
  kid:{8400:5500,8900:5700,9400:5800,9900:6200,10900:6800,11900:7400}}};
const addD=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const STARTS=['2026-12-24','2027-01-01','2027-01-04','2027-01-06','2027-01-13','2027-01-18','2027-01-21','2027-01-27','2027-03-24','2027-05-10'];
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';const VT=d=>{const b=d.body.cloneNode(true);b.querySelectorAll('script,style,template').forEach(x=>x.remove());return T(b)};
const shownTotal=d=>{const m=T(d.querySelector('.total')).match(/約 NT\$([\d.]+) 萬/);return m?Math.round(parseFloat(m[1])*10000):NaN};const approxOf=v=>Math.round(v/1000)*1000;/* 2026-12-14 易用性：總價顯示約數（約 NT$14.1 萬），畫面值必須剛好是 est 四捨五入到千位 */
(async()=>{
for(const city of CITIES)for(const d1 of STARTS)for(const mode of ['wish','sys']){
 const O=OFF[city],d2=addD(d1,4);
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};const E=dom.window.__E;
 try{
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="-1"]');for(let k=0;k<8&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d2}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="big"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();
 if(E('S.date')!==d1){fails.push(`${city}/${d1} 出發日點不到（停在 ${E('S.date')}），這組沒測到`);dom.window.close();continue}
 if(mode==='wish'){c('[data-wmore]');c(`[data-wish="${O.wish}"]`);await tick()}
 const tag=`${city}/${d1}/${mode==='wish'?'勾樂園':'系統推薦'}`;
 const days=JSON.parse(E(`JSON.stringify(plan.days.map((x,i)=>[addDays(S.date,i),x.p?x.p.id:'',x.p&&x.p.ids?x.p.ids:[]]))`));
 const pi=days.findIndex(x=>O.ids.includes(x[1])||x[2].some(y=>O.ids.includes(y)));
 if(pi<0){if(mode==='wish')fails.push(`${tag} 勾了樂園卻沒排進行程`);dom.window.close();continue}
 const iso=days[pi][0],a=(O.cal[iso.slice(0,7)]||[])[+iso.slice(8)-1],kp=a?O.kid[a]:null,R=+E('RATE0'),tw=v=>Math.round(v*R/10)*10;n++;
 // 1. 樂園那天卡片的門票格
 d.querySelectorAll('.tabs [data-day]')[pi].click();await tick();
 const card=d.querySelector('.card.day'),fee=[...card.querySelectorAll('.slot')].map(T).find(t=>/1 日券/.test(t))||'';
 if(!fee){fails.push(`${tag} 樂園那天（${iso}）卡片上沒有門票格`)}
 else if(a){if(!fee.includes('¥'+a.toLocaleString())||/¥[\d,]+ 起/.test(fee.match(/1 日券[^。]*/)[0]))fails.push(`${tag} 樂園那天（${iso}）官網大人 ¥${a.toLocaleString()}，卡片寫的是「${(fee.match(/1 日券[^；]*/)||[''])[0].slice(0,90)}」`);
  if(!fee.includes('¥'+kp.toLocaleString()))fails.push(`${tag} 樂園那天（${iso}）官網 4～11 歲 ¥${kp.toLocaleString()}，卡片沒寫到`)}
 else if(!/官網還沒公布/.test(fee))fails.push(`${tag} ${iso} 官網還沒公布價格，卡片卻沒說是用最低價算`);
 if(/1 日券（\d{4} 年 \d+ 月）/.test(fee))fails.push(`${tag} ${iso} 卡片門票標題還寫著固定月份：「${(fee.match(/1 日券（[^）]*）/)||[''])[0]}」`);
 if(!a&&fee&&!fee.includes(`官網還沒公布 ${+iso.slice(5,7)}/${+iso.slice(8)} `))fails.push(`${tag} ${iso} 官網還沒公布價格，卡片沒寫是哪一天`);
 { const ex=(VT(d).match(/大人照查到的票價算：[^。；]*/)||[''])[0]; if(ex){ if(a&&(mode==='wish')&&!ex.includes(`照你排到那天（${+iso.slice(5,7)}/${+iso.slice(8)}）`))fails.push(`${tag} 明細說明沒寫樂園照 ${iso} 的官網價：「${ex}」`); if(!a&&/照你排到那天/.test(ex))fails.push(`${tag} ${iso} 官網還沒公布，明細說明卻說照那天官網價：「${ex}」`); if(mode==='sys'&&city==='大阪'&&/迪士尼|環球影城/.test(ex))fails.push(`${tag} 樂園沒算進門票，明細說明卻提到樂園：「${ex}」`);if(mode==='sys'&&city==='東京'&&a&&!ex.includes(`照你排到那天（${+iso.slice(5,7)}/${+iso.slice(8)}）`))fails.push(`${tag} 系統推薦的迪士尼已算進總價，明細說明沒寫照 ${iso} 官網價：「${ex}」`); } }
 // 2. 明細的門票列＋總價
 const tx=JSON.parse(E(`JSON.stringify((()=>{const t=wishTickets();return{list:t.list.map(x=>[x[2],x[1],x[3].map(k=>k[1])]),total:t.total,tixT:plan.est.tixT||0,est:plan.est.total}})())`));
 const row=tx.list.find(x=>O.ids.includes(x[0]));
 if(mode==='wish'){
  if(!row)fails.push(`${tag} 勾了樂園，門票沒有算進明細`);
  else if(a){if(row[1]!==tw(a))fails.push(`${tag} ${iso} 大人票應該是 NT$${tw(a)}（¥${a.toLocaleString()}），明細算 NT$${row[1]}`);if(row[2][0]!==tw(kp))fails.push(`${tag} ${iso} 6～12 歲應該是 NT$${tw(kp)}（¥${kp.toLocaleString()}），明細算 NT$${row[2][0]}`)}
  if(tx.tixT!==tx.total)fails.push(`${tag} 總價裡的門票 NT$${tx.tixT} 跟明細合計 NT$${tx.total} 不一樣`);
  const shown=shownTotal(d);if(shown!==approxOf(tx.est))fails.push(`${tag} 畫面總價約數 ${shown} 跟算出來的 ${tx.est}（約 ${approxOf(tx.est)}）不一樣`);
  // 換到同一天另一個日期，總價差要剛好等於門票差
 }else{
  if(city==='東京'){ if(!row)fails.push(`${tag} 系統推薦排了迪士尼（${iso}），門票沒有算進總價（阿康 12/4 決定要算進去）`); else if(a&&row[1]!==tw(a))fails.push(`${tag} 系統推薦的迪士尼 ${iso} 大人應該 NT$${tw(a)}，算了 NT$${row[1]}`);
   if(tx.tixT!==tx.total)fails.push(`${tag} 總價裡的門票 NT$${tx.tixT} 跟明細合計 NT$${tx.total} 不一樣`);
   const shown=shownTotal(d);if(shown!==approxOf(tx.est))fails.push(`${tag} 畫面總價約數 ${shown} 跟算出來的 ${tx.est}（約 ${approxOf(tx.est)}）不一樣`);
   const lineT=(VT(d).match(/行程裡的景點門票（[^]*?門票合計 NT\$ [\d,]+/)||[''])[0];if(!/系統推薦的這天，門票也算進總價/.test(lineT))fails.push(`${tag} 明細沒寫系統推薦的迪士尼門票已算進總價`);
   if(!/門票已經加進總價/.test((VT(d).match(/這趟有 \d+ 天排迪士尼[^。]*/)||[''])[0]))fails.push(`${tag} 迪士尼已算進總價，提醒卻還說沒算進`);}
  else if(row)fails.push(`${tag} 系統推薦的環球影城門票不該算進總價（只有迪士尼改成算進去）`);
  const note=(VT(d).match(/這趟有 \d+ 天排[^。]{0,200}/)||[''])[0];
  if(!note)fails.push(`${tag} 系統推薦排了樂園，明細沒有門票提醒`);
  else if(a&&!note.includes('¥'+a.toLocaleString()))fails.push(`${tag} 系統推薦排在 ${iso}，提醒應寫官網 ¥${a.toLocaleString()}，寫的是「${note.slice(0,80)}」`);
 }
 }catch(e){fails.push(`${city}/${d1}/${mode} 執行錯誤 ${e.message}`)}
 dom.window.close();await tick();
}
// 5. 東京親子預設（0–2＋3–5，1/18–22）：總價含系統推薦的迪士尼；3–5 歲照當天兒童票；頁面找不到 JPWIN1127、沒有代碼時不顯示優惠段
for(const [city,d1,wish] of [['東京','2027-01-18',[]],['東京','2027-01-23',['tdl']],['東京','2027-04-12',['tdl']],['大阪','2027-01-18',['usj']],['大阪','2027-01-24',['usj']]]){const O=OFF[city],d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};const E=dom.window.__E;
 try{c(`[data-city="${city}"]`);for(let k=0;k<6&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();if(wish.length){c('[data-wmore]');wish.forEach(k=>c(`[data-wish="${k}"]`));await tick()}
 const tag=`${city}/${d1}/0–2＋3–5/${wish.join('+')||'預設'}`;n++;
 const days=JSON.parse(E(`JSON.stringify(plan.days.map((x,i)=>[addDays(S.date,i),x.p?x.p.id:'']))`));const pi=days.findIndex(x=>O.ids.includes(x[1]));if(pi<0){fails.push(`${tag} 沒排到樂園，這組沒測到`);dom.window.close();continue}
 const iso=days[pi][0],a=(O.cal[iso.slice(0,7)]||[])[+iso.slice(8)-1],ch=a?O.kid[a]:(city==='東京'?5300:5500),R=+E('RATE0'),tw=v=>Math.round(v*R/10)*10;
 const tx=JSON.parse(E(`JSON.stringify((()=>{const t=wishTickets();return{list:t.list.map(x=>[x[2],x[1],x[3].map(k=>k.join('/'))]),total:t.total,tixT:plan.est.tixT||0,est:plan.est.total}})())`));const row=tx.list.find(x=>O.ids.includes(x[0]));
 if(!row)fails.push(`${tag} 迪士尼／環球影城門票沒算進總價`);else{const sm=row[2].find(k=>k.startsWith('small/'))||'';if(+sm.split('/')[1]!==tw(ch))fails.push(`${tag} 3–5 歲應照 ${iso} 兒童票 ¥${ch.toLocaleString()}（NT$${tw(ch)}）算，算的是「${sm}」`);const bb=row[2].find(k=>k.startsWith('baby/'))||'';if(+bb.split('/')[1]!==0)fails.push(`${tag} 0–2 歲應該免費，算的是「${bb}」`)}
 if(tx.tixT!==tx.total)fails.push(`${tag} 總價裡的門票 ${tx.tixT} 跟明細合計 ${tx.total} 不一樣`);const shown=shownTotal(d);if(shown!==approxOf(tx.est))fails.push(`${tag} 畫面總價約數 ${shown} 跟算出來的 ${tx.est}（約 ${approxOf(tx.est)}）不一樣`);
 d.querySelectorAll('.tabs [data-day]')[pi].click();await tick();const fee=[...d.querySelector('.card.day').querySelectorAll('.slot')].map(T).find(t=>/1 日券/.test(t))||'';if(!fee.includes(`3 歲免費、4–5 歲 ¥${ch.toLocaleString()}`))fails.push(`${tag} 卡片沒寫「3 歲免費、4–5 歲 ¥${ch.toLocaleString()}」：${(fee.match(/1 日券[^官]*/)||[''])[0].slice(0,120)}`);
 const vt=VT(d);if(/JPWIN1127|KRWIN1127/.test(vt))fails.push(`${tag} 頁面上還有已過期的 Klook 代碼`);
 const codes=JSON.parse(E('JSON.stringify(KLOOK_CODES.filter(x=>x&&x.code&&TODAY<=x.until).map(x=>x.code))'));if(!codes.length&&/Klook 這週的優惠碼/.test(vt))fails.push(`${tag} 沒有有效代碼，卻還顯示優惠碼段落`);codes.forEach(cd=>{if(!vt.includes(cd))fails.push(`${tag} 設定了代碼 ${cd}，頁面沒顯示`)});
 }catch(e){fails.push(`${city}/${d1} 執行錯誤 ${e.message}`)}
 dom.window.close();await tick()}
// 4. 沒有這兩個樂園的城市，明細說明不能提到迪士尼、環球影城
for(const city of ALL.filter(c=>!CITIES.includes(c)))for(const who of ['solo','family']){const d1='2027-01-18',d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 try{c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-wmore]');[...d.querySelectorAll('[data-wish]')].slice(0,4).forEach(e=>e.click());await tick();n++;
 const ex=(VT(d).match(/大人照查到的票價算：[^。；]*/)||[''])[0];if(/迪士尼|環球影城/.test(ex))fails.push(`${city}/${who} 沒有排迪士尼或環球影城，明細說明卻提到：「${ex}」`);if(/JPWIN1127|KRWIN1127/.test(VT(d)))fails.push(`${city}/${who} 頁面上還有已過期的 Klook 代碼`)}catch(e){fails.push(`${city}/${who} 執行錯誤 ${e.message}`)}
 dom.window.close();await tick()}
// 3. 同一個行程只換日期：門票合計的差＝官網兩天價差 × 人數
const PAIR={'東京':['2027-01-04','2027-01-05'],'大阪':['2027-01-05','2027-01-06']};
for(const city of CITIES){const O=OFF[city];const tot=[];for(const d1 of PAIR[city]){const d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};const E=dom.window.__E;
 c(`[data-city="${city}"]`);for(let k=0;k<8&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="big"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-wmore]');c(`[data-wish="${O.wish}"]`);await tick();
 const r=JSON.parse(E(`JSON.stringify({ad:S.adults,kn:(S.kids||[]).length,tix:wishTickets().total,ids:plan.days.map(x=>x.p?x.p.id:'').join(','),iso:addDays(S.date,plan.days.findIndex(x=>x.p&&${JSON.stringify(O.ids)}.includes(x.p.id)))})`));tot.push(r);dom.window.close()}
 n++;const R=0.2101,tw=v=>Math.round(v*R/10)*10;const pr=x=>(O.cal[x.iso.slice(0,7)]||[])[+x.iso.slice(8)-1];const [x,y]=tot;
 if(x.ids!==y.ids||!pr(x)||!pr(y)||pr(x)===pr(y))fails.push(`${city} 只換日期那組沒測到（行程排法變了或兩天同價：${x.iso} ${pr(x)}／${y.iso} ${pr(y)}），請換一組日期`);else{const exp=(tw(pr(y))-tw(pr(x)))*x.ad+(tw(O.kid[pr(y)])-tw(O.kid[pr(x)]))*x.kn;if(y.tix-x.tix!==exp)fails.push(`${city} 只換日期（樂園 ${x.iso}→${y.iso}），門票合計差 ${y.tix-x.tix}，照官網應差 ${exp}`)}}
// 6. 換代碼只改 KLOOK_CODES 一個地方：塞假代碼，日本城市頁尾和卡片都要出現，韓國城市不能出現；過期的不出現
{if(!src.includes('const KLOOK_CODES=['))fails.push('找不到 KLOOK_CODES 設定');else for(const [city,want] of [['東京',true],['大阪',true],['首爾',false]]){const s2=src.replace(/const KLOOK_CODES=\[[\s\S]*?\n\];|const KLOOK_CODES=\[[^\n]*\];/,"const KLOOK_CODES=[{code:'TESTJP99',area:'jp',desc:'測試用',until:'2099-12-31'},{code:'OLDJP11',area:'jp',desc:'過期',until:'2020-01-01'}];");const dom=new JSDOM(s2,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};
 try{c(`[data-city="${city}"]`);c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();n++;
 let cards=0;const tabs=d.querySelectorAll('.tabs [data-day]');for(let i=0;i<tabs.length;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();if(T(d.querySelector('.card.day')).includes('TESTJP99'))cards++}
 const vt=VT(d);if(want&&!cards)fails.push(`${city} 設了代碼 TESTJP99，每天卡片都沒顯示`);if(want&&!vt.includes('TESTJP99'))fails.push(`${city} 設了代碼 TESTJP99，頁面沒顯示`);if(!want&&/TESTJP99/.test(vt))fails.push(`${city} 是韓國城市，卻顯示日本代碼`);if(/OLDJP11/.test(vt))fails.push(`${city} 過期的代碼還在顯示`);
 }catch(e){fails.push(`代碼測試 ${city} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}}
// 9. 阿康 12/4 11:46：東京一人、朋友行程只要排到迪士尼（系統推薦也算），門票要算進總價
let sysSeen=0;
if(CITIES.includes('東京'))for(const who of ['solo','friends']){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;
 try{c('[data-city="東京"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();n++;
 let pi=-1;for(let r=0;r<80&&pi<0;r++){const sw=d.querySelectorAll('[data-swap]');if(!sw.length)break;sw[r%sw.length].click();await tick();pi=+E(`plan.days.findIndex(x=>x.p&&${JSON.stringify(OFF['東京'].ids)}.includes(x.p.id))`)}
 if(pi<0){fails.push(`東京/${who} 換一個 80 次都換不出迪士尼，這組沒測到`)}else{const iso=E(`addDays(S.date,${pi})`),a=(OFF['東京'].cal[iso.slice(0,7)]||[])[+iso.slice(8)-1],R=+E('RATE0'),tw=v=>Math.round(v*R/10)*10;
  const tx=JSON.parse(E(`JSON.stringify((()=>{const t=wishTickets();return{list:t.list.map(x=>[x[2],x[1],!!x.sys]),total:t.total,tixT:plan.est.tixT||0,est:plan.est.total}})())`));const row=tx.list.find(x=>OFF['東京'].ids.includes(x[0]));
  if(!row)fails.push(`東京/${who} 系統推薦排了迪士尼（${iso}），門票沒算進總價`);else if(a&&row[1]!==tw(a))fails.push(`東京/${who} 迪士尼 ${iso} 大人應 NT$${tw(a)}，算了 NT$${row[1]}`);
  { const w=(VT(d).match(/照你選的「[^」]*」[^，]*，預估/)||[''])[0];if(w){sysSeen++;if(!/加上系統排進的迪士尼門票/.test(w))fails.push(`東京/${who} 換出迪士尼後（沒勾景點），總價說明應寫「加上系統排進的迪士尼門票」，寫的是「${w}」`)} }
  if(tx.tixT!==tx.total)fails.push(`東京/${who} 總價裡的門票 ${tx.tixT} 跟明細合計 ${tx.total} 不一樣`);const shown=shownTotal(d);if(shown!==approxOf(tx.est))fails.push(`東京/${who} 畫面總價約數 ${shown} 跟算出來的 ${tx.est}（約 ${approxOf(tx.est)}）不一樣`)}
 }catch(e){fails.push(`東京/${who} 系統推薦迪士尼 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
if(CITIES.includes('東京')){n++;if(!sysSeen)fails.push('東京一人／朋友換出迪士尼後都沒出現超出預算的總價說明，「系統排進的迪士尼門票」那句沒測到')}
// 10. 阿康 12/4 11:46：3–5 歲多問「3 歲還是 4–5 歲」，3 歲免費、4–5 歲照官網當天兒童價，沒選先照 4–5 歲
for(const [city,d1,wish] of [['東京','2027-01-18',[]],['東京','2027-01-23',['tdl']],['大阪','2027-01-18',['usj']]]){if(!CITIES.includes(city))continue;const O=OFF[city],d2=addD(d1,4),res={};
 for(const ans of [null,3,4]){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;const tag=`${city}/${d1}/${wish.join('+')||'預設'}/3–5 歲答 ${ans==null?'沒選':ans===3?'3 歲':'4–5 歲'}`;
  try{c(`[data-city="${city}"]`);c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]');await tick();n++;
   if(d.querySelector('[data-kid45]'))fails.push(`${tag} 精靈不該問第二層年齡細分（2026-12-14 移到結果頁）`);
   c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();if(wish.length){c('[data-wmore]');wish.forEach(k=>c(`[data-wish="${k}"]`));await tick()}
   const btn=[...d.querySelectorAll('[data-kid45="1"]')];if(btn.length!==2)fails.push(`${tag} 結果頁選了 3–5 歲，沒出現「3 歲還是 4–5 歲」兩個選項`);if(d.querySelector('[data-kid45="0"]'))fails.push(`${tag} 0–2 歲的小孩不該問 3 歲還是 4–5 歲`);
   if(ans){c(`[data-kid45="1"][data-v="${ans}"]`);await tick();const pr=d.querySelector(`[data-kid45="1"][data-v="${ans}"]`);if(!pr||pr.getAttribute('aria-pressed')!=='true')fails.push(`${tag} 點了之後按鈕沒有變成選取`)}
   const pi=+E(`plan.days.findIndex(x=>x.p&&${JSON.stringify(O.ids)}.includes(x.p.id))`);if(pi<0){fails.push(`${tag} 沒排到樂園`);dom.window.close();continue}
   const iso=E(`addDays(S.date,${pi})`),a=(O.cal[iso.slice(0,7)]||[])[+iso.slice(8)-1],ch=a?O.kid[a]:(city==='東京'?5300:5500),R=+E('RATE0'),tw=v=>Math.round(v*R/10)*10;
   const tx=JSON.parse(E(`JSON.stringify((()=>{const t=wishTickets();return{row:(t.list.find(x=>${JSON.stringify(O.ids)}.includes(x[2]))||[])[3],total:t.total,tixT:plan.est.tixT||0,est:plan.est.total}})())`));
   const sm=(tx.row||[]).find(k=>k[0]==='small');const want=ans===3?0:tw(ch);if(!sm)fails.push(`${tag} 明細沒有 3–5 歲那個小孩的樂園票`);else if(sm[1]!==want)fails.push(`${tag} 樂園 ${iso} 這個小孩應算 NT$${want}，算了 NT$${sm[1]}`);
   if(tx.tixT!==tx.total)fails.push(`${tag} 總價裡的門票 ${tx.tixT} 跟明細合計 ${tx.total} 不一樣`);const shown=shownTotal(d);if(shown!==approxOf(tx.est))fails.push(`${tag} 畫面總價約數 ${shown} 跟算出來的 ${tx.est}（約 ${approxOf(tx.est)}）不一樣`);
   const line=(VT(d).match(/行程裡的景點門票（[^]*?門票合計/)||[''])[0];const lab=ans===3?'3 歲 免費 0':ans===4?'4–5 歲 NT$ ':'3–5 歲 NT$ ';if(!line.includes(lab))fails.push(`${tag} 明細應寫「${lab}…」`);if(ans&&/這裡照 4–5 歲算/.test(line))fails.push(`${tag} 已經選了年齡，明細還寫「這裡照 4–5 歲算」`);
   { const note=(VT(d).match(/這趟有 \d+ 天排(?:迪士尼|環球影城)[^。]*/)||[''])[0];const chs=`¥${ch.toLocaleString()}`;
     if(!note)fails.push(`${tag} 明細沒有樂園提醒`);
     else if(ans===3){if(note.includes(chs+'（約')||/4–5 歲 ¥/.test(note))fails.push(`${tag} 選了 3 歲，提醒還寫兒童價：「${note.slice(0,140)}」`);if(!/3 歲免費（沒有算錢）/.test(note))fails.push(`${tag} 選了 3 歲，提醒沒寫「3 歲免費（沒有算錢）」`);if(/(?<!大人)門票已經加進總價/.test(note))fails.push(`${tag} 選了 3 歲（小孩都免費），提醒應寫「大人門票已經加進總價」`)}
     else if(ans===4){if(!note.includes(`4–5 歲 ${chs}`))fails.push(`${tag} 選了 4–5 歲，提醒沒寫「4–5 歲 ${chs}」`)}
     else if(!/3–5 歲先照 4–5 歲算/.test(note))fails.push(`${tag} 沒選年齡，提醒沒寫「3–5 歲先照 4–5 歲算」`);
     d.querySelectorAll('.tabs [data-day]')[pi].click();await tick();const fee=[...d.querySelector('.card.day').querySelectorAll('.slot')].map(T).find(t=>/1 日券/.test(t))||'';
     if(ans===3&&(!fee.includes('你選的 3 歲小孩：免費，沒有算錢')||/你選的[^；]*4–5 歲 ¥/.test(fee)))fails.push(`${tag} 選了 3 歲，卡片應寫「你選的 3 歲小孩：免費，沒有算錢」`);
     if(ans===4&&!fee.includes(`你選的 4–5 歲小孩：${chs}`))fails.push(`${tag} 選了 4–5 歲，卡片應寫「你選的 4–5 歲小孩：${chs}」`);
     if(ans==null&&!fee.includes(`3 歲免費、4–5 歲 ${chs}`))fails.push(`${tag} 沒選年齡，卡片應寫「3 歲免費、4–5 歲 ${chs}」`); }
   res[ans]=tx;
  }catch(e){fails.push(`${tag} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
 if(res[3]&&res[4]&&res[null]){const R=0.2101;n++;if(res[null].total!==res[4].total&&city!=='東京')fails.push(`${city}/${d1} 沒選年齡應該跟選 4–5 歲的門票合計一樣（${res[null].total}／${res[4].total}）`);if(res[4].total<=res[3].total)fails.push(`${city}/${d1} 選 4–5 歲的門票合計應該比選 3 歲多（${res[4].total}／${res[3].total}）`)}}
// 12. 選過 → 改別的年齡 → 改回 3–5 歲：答案要回到「沒選」，卡片要出現「還沒選年齡」那句（預設、勾 4 個都測）
if(CITIES.includes('東京'))for(const wish of [[],['tdl','zoo','asakusa','ghibli']])for(const other of ['big','baby']){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;const tag=`東京/0–2＋3–5/${wish.length?'勾4個':'預設'}/選 3 歲→${other==='big'?'6–12':'0–2'} 歲→改回 3–5 歲`;
 try{c('[data-city="東京"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-kid45="1"][data-v="3"]');await tick();c('[data-go="2"]');await tick();c(`[data-kid="1"][data-age="${other}"]`);c('[data-kid="1"][data-age="small"]');await tick();n++;
  if(E('(S.kidAge||[])[1]')!=null)fails.push(`${tag} 改回 3–5 歲後，之前的「3 歲」答案沒清掉`);
  c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();if([...d.querySelectorAll('[data-kid45="1"]')].some(b=>b.getAttribute('aria-pressed')==='true'))fails.push(`${tag} 改回 3–5 歲後，結果頁之前的「3 歲」還是選取狀態`);if(wish.length){c('[data-wmore]');wish.forEach(k=>c(`[data-wish="${k}"]`));await tick()}
  const pi=+E(`plan.days.findIndex(x=>x.p&&${JSON.stringify(OFF['東京'].ids)}.includes(x.p.id))`);if(pi<0){fails.push(`${tag} 沒排到迪士尼`)}else{d.querySelectorAll('.tabs [data-day]')[pi].click();await tick();const fee=[...d.querySelector('.card.day').querySelectorAll('.slot')].map(T).find(t=>/1 日券/.test(t))||'';
   if(!/你選的 3–5 歲小孩（還沒選年齡）：3 歲免費、4–5 歲 ¥[\d,]+/.test(fee))fails.push(`${tag} 卡片沒出現「你選的 3–5 歲小孩（還沒選年齡）…」：「${(fee.match(/3 歲以下免費[^官]*/)||[''])[0]}」`);
   if(/免費；\s*(官網|$)/.test(fee))fails.push(`${tag} 卡片門票列分號後面是空的`);
   const sm=JSON.parse(E(`JSON.stringify(((wishTickets().list.find(x=>${JSON.stringify(OFF['東京'].ids)}.includes(x[2]))||[])[3]||[]).find(k=>k[0]==='small')||null)`));if(!sm||sm[2]!=='r45')fails.push(`${tag} 改回 3–5 歲後應該照「沒選」算（先照 4–5 歲），算的是 ${JSON.stringify(sm)}`)}
 }catch(e){fails.push(`${tag} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
// 11. 改年齡：3–5 歲答 4–5 歲後改成 6–12 歲，答案要清掉、問題要消失
if(CITIES.includes('東京')){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;
 try{c('[data-city="東京"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="small"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-kid45="0"][data-v="4"]');await tick();c('[data-go="2"]');await tick();c('[data-kid="0"][data-age="big"]');await tick();n++;
  if(E('(S.kidAge||[])[0]')!=null)fails.push('東京 小孩改成 6–12 歲，之前選的 4–5 歲沒清掉');
  c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();if(d.querySelector('[data-kid45="0"]'))fails.push('東京 小孩從 3–5 歲改成 6–12 歲，結果頁「3 歲還是 4–5 歲」還留著');if(!d.querySelector('[data-kid12="0"]'))fails.push('東京 小孩改成 6–12 歲，結果頁沒出現 6–11／12 歲細分');
 }catch(e){fails.push(`改年齡 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
// 13. 每日 Klook 代碼：設定裡有效的碼，日本城市要整句照寫出現、韓國城市不出現；不能有舊碼或舊格式字樣
for(const city of ALL){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;
 try{c(`[data-city="${city}"]`);c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();n++;
  const kr=/首爾|釜山/.test(city);const live=JSON.parse(E(`JSON.stringify(KLOOK_CODES.filter(x=>x&&x.code&&TODAY<=x.until).map(x=>({code:x.code,area:x.area,text:x.text||''})))`));
  let txt=VT(d),hasK=!!d.querySelector('a[href*="klook.com"]');const tabs=d.querySelectorAll('.tabs [data-day]');for(let i=0;i<tabs.length;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();txt+=' '+T(d.querySelector('.card.day'));if(d.querySelector('.card.day a[href*="klook.com"]'))hasK=true}
  for(const k of live){const want=(k.area==='kr')===kr&&hasK;if(want&&k.text&&!txt.includes(k.text))fails.push(`${city} 有效代碼 ${k.code} 的文字沒有整句出現`);if(want&&!txt.includes(k.code))fails.push(`${city} 有效代碼 ${k.code} 沒出現`);if((k.area==='kr')!==kr&&txt.includes(k.code))fails.push(`${city} 不該出現 ${k.area==='kr'?'韓國':'日本'}代碼 ${k.code}`)}
  if(/JPWIN1127|KRWIN1127/.test(txt))fails.push(`${city} 頁面還有過期的舊碼`);
  for(const k of live)if(k.text&&txt.includes(k.text)&&/^[^\s。！？，、）」]/.test(txt.split(k.text)[1]||' '))fails.push(`${city} 代碼那句後面直接黏著下一句，沒有標點隔開：「…${(txt.split(k.text)[1]||'').slice(0,12)}」`);
  if(live.some(k=>k.text)&&/Klook 這週的優惠碼/.test(txt))fails.push(`${city} 代碼有指定整句文字，卻還出現舊格式「Klook 這週的優惠碼」`);
  if(live.some(k=>k.text)&&/限台灣會員、每人一次/.test(txt))fails.push(`${city} 出現舊碼才有的附加說明「限台灣會員…」`);
 }catch(e){fails.push(`Klook 代碼 ${city} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
// 7. 備用文字（排不出日期時）不能寫固定月份；東京一人預設沒有迪士尼，直接讀迪士尼那列的文字
n++;if(/1 日券（\d{4} 年 \d+ 月）/.test(src))fails.push('原始碼裡還有寫固定月份的樂園門票文字（例如「1 日券（2027 年 1 月）」）');
for(const city of CITIES){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;
 try{c(`[data-city="${city}"]`);c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');c('[data-who="solo"]');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();n++;
 const t=E(`(()=>{const D=DATEFEE[S.city];const o=window.__feeIso;window.__feeIso=null;const pl=plan;plan={days:[]};try{return FEE[S.city].find(r=>D.re.test(r[1]))[1]}finally{plan=pl;window.__feeIso=o}})()`);
 if(/（\d{4} 年 \d+ 月）/.test(t)||!/還沒/.test(t))fails.push(`${city} 排不出日期時的門票文字不對：「${String(t).slice(0,60)}」`);
 }catch(e){fails.push(`備用文字 ${city} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
// 8. 官網還沒公布的日期，明細門票列要標「起」
for(const [city,d1,w] of [['東京','2027-04-12','tdl'],['大阪','2027-03-24','usj']]){const d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=q=>{const e=typeof q==='string'?d.querySelector(q):q;if(e)e.click()};const E=dom.window.__E;
 try{c(`[data-city="${city}"]`);for(let k=0;k<6&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-wmore]');c(`[data-wish="${w}"]`);await tick();n++;
 const line=(VT(d).match(/行程裡的景點門票（[^]*?門票合計/)||[''])[0];const nm=city==='東京'?'迪士尼':'環球影城';const seg=(line.match(new RegExp('・[^・]*'+nm+'[^・]*'))||[''])[0];
 if(!seg)fails.push(`${city}/${d1} 明細找不到${nm}門票列`);else if(!/NT\$ [\d,]+ 起/.test(seg))fails.push(`${city}/${d1} 官網還沒公布價格，明細${nm}列沒標「起」：「${seg.slice(0,80)}」`);
 }catch(e){fails.push(`明細起 ${city} 執行錯誤 ${e.message}`)}dom.window.close();await tick()}
n++;if(/JPWIN1127|KRWIN1127/.test(src))fails.push('index.html 原始碼裡還找得到已過期的 Klook 代碼');
console.log(JSON.stringify({n,fails:fails.length}));fails.forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
