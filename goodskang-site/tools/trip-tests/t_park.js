// 樂園照日期算票價測試（2026/12/4 康寶指定；run14 補：還沒公布的日期標題不寫固定月份、要寫是哪一天，明細說明只在有照日期算樂園時才提樂園）：換不同出發日期，迪士尼／環球影城那天卡片上的門票、明細的門票列、總價、系統推薦時的提醒，都要對到官網那一天的價格。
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
(async()=>{
for(const city of CITIES)for(const d1 of STARTS)for(const mode of ['wish','sys']){
 const O=OFF[city],d2=addD(d1,4);
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};const E=dom.window.__E;
 try{
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="-1"]');for(let k=0;k<8&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d2}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="big"]');c('#goBtn2');c(d.querySelectorAll('[data-budget]')[1]);await tick();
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
 { const ex=(VT(d).match(/大人照查到的票價算：[^。；]*/)||[''])[0]; if(ex){ if(a&&mode==='wish'&&!ex.includes(`照你排到那天（${+iso.slice(5,7)}/${+iso.slice(8)}）`))fails.push(`${tag} 明細說明沒寫樂園照 ${iso} 的官網價：「${ex}」`); if(!a&&/照你排到那天/.test(ex))fails.push(`${tag} ${iso} 官網還沒公布，明細說明卻說照那天官網價：「${ex}」`); if(mode==='sys'&&/迪士尼|環球影城/.test(ex))fails.push(`${tag} 樂園沒算進門票，明細說明卻提到樂園：「${ex}」`); } }
 // 2. 明細的門票列＋總價
 const tx=JSON.parse(E(`JSON.stringify((()=>{const t=wishTickets();return{list:t.list.map(x=>[x[2],x[1],x[3].map(k=>k[1])]),total:t.total,tixT:plan.est.tixT||0,est:plan.est.total}})())`));
 const row=tx.list.find(x=>O.ids.includes(x[0]));
 if(mode==='wish'){
  if(!row)fails.push(`${tag} 勾了樂園，門票沒有算進明細`);
  else if(a){if(row[1]!==tw(a))fails.push(`${tag} ${iso} 大人票應該是 NT$${tw(a)}（¥${a.toLocaleString()}），明細算 NT$${row[1]}`);if(row[2][0]!==tw(kp))fails.push(`${tag} ${iso} 6～12 歲應該是 NT$${tw(kp)}（¥${kp.toLocaleString()}），明細算 NT$${row[2][0]}`)}
  if(tx.tixT!==tx.total)fails.push(`${tag} 總價裡的門票 NT$${tx.tixT} 跟明細合計 NT$${tx.total} 不一樣`);
  const shown=+T(d.querySelector('.total')).replace(/[^\d]/g,'');if(shown!==tx.est)fails.push(`${tag} 畫面總價 ${shown} 跟算出來的 ${tx.est} 不一樣`);
  // 換到同一天另一個日期，總價差要剛好等於門票差
 }else{
  if(row)fails.push(`${tag} 系統推薦的樂園門票不該算進總價`);
  const note=(VT(d).match(/這趟有 \d+ 天排[^。]{0,200}/)||[''])[0];
  if(!note)fails.push(`${tag} 系統推薦排了樂園，明細沒有門票提醒`);
  else if(a&&!note.includes('¥'+a.toLocaleString()))fails.push(`${tag} 系統推薦排在 ${iso}，提醒應寫官網 ¥${a.toLocaleString()}，寫的是「${note.slice(0,80)}」`);
 }
 }catch(e){fails.push(`${city}/${d1}/${mode} 執行錯誤 ${e.message}`)}
 dom.window.close();await tick();
}
// 4. 沒有這兩個樂園的城市，明細說明不能提到迪士尼、環球影城
for(const city of ALL.filter(c=>!CITIES.includes(c)))for(const who of ['solo','family']){const d1='2027-01-18',d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 try{c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);c('#goBtn2');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-wmore]');[...d.querySelectorAll('[data-wish]')].slice(0,4).forEach(e=>e.click());await tick();n++;
 const ex=(VT(d).match(/大人照查到的票價算：[^。；]*/)||[''])[0];if(/迪士尼|環球影城/.test(ex))fails.push(`${city}/${who} 沒有排迪士尼或環球影城，明細說明卻提到：「${ex}」`)}catch(e){fails.push(`${city}/${who} 執行錯誤 ${e.message}`)}
 dom.window.close();await tick()}
// 3. 同一個行程只換日期：門票合計的差＝官網兩天價差 × 人數
const PAIR={'東京':['2027-01-04','2027-01-05'],'大阪':['2027-01-05','2027-01-06']};
for(const city of CITIES){const O=OFF[city];const tot=[];for(const d1 of PAIR[city]){const d2=addD(d1,4);const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};const E=dom.window.__E;
 c(`[data-city="${city}"]`);for(let k=0;k<8&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="big"]');c('#goBtn2');c(d.querySelectorAll('[data-budget]')[1]);await tick();c('[data-wmore]');c(`[data-wish="${O.wish}"]`);await tick();
 const r=JSON.parse(E(`JSON.stringify({ad:S.adults,kn:(S.kids||[]).length,tix:wishTickets().total,ids:plan.days.map(x=>x.p?x.p.id:'').join(','),iso:addDays(S.date,plan.days.findIndex(x=>x.p&&${JSON.stringify(O.ids)}.includes(x.p.id)))})`));tot.push(r);dom.window.close()}
 n++;const R=0.2101,tw=v=>Math.round(v*R/10)*10;const pr=x=>(O.cal[x.iso.slice(0,7)]||[])[+x.iso.slice(8)-1];const [x,y]=tot;
 if(x.ids!==y.ids||!pr(x)||!pr(y)||pr(x)===pr(y))fails.push(`${city} 只換日期那組沒測到（行程排法變了或兩天同價：${x.iso} ${pr(x)}／${y.iso} ${pr(y)}），請換一組日期`);else{const exp=(tw(pr(y))-tw(pr(x)))*x.ad+(tw(O.kid[pr(y)])-tw(O.kid[pr(x)]))*x.kn;if(y.tix-x.tix!==exp)fails.push(`${city} 只換日期（樂園 ${x.iso}→${y.iso}），門票合計差 ${y.tix-x.tix}，照官網應差 ${exp}`)}}
console.log(JSON.stringify({n,fails:fails.length}));fails.forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
