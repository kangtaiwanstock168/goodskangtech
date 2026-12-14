// 開館與門票測試：有開館時間資料的景點不能排在開館前或停止入場後；排到休館日要有警告；勾選景點的門票（大人＋小孩）要算進總價、明細要寫出來，沒有票價資料的要標「門票未計入」。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
(async()=>{
for(const city of CITIES)for(const who of ['solo','family'])for(const [d1,d2] of [['2027-01-13','2027-01-17'],['2027-01-10','2027-01-14']]){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
 c(d.querySelectorAll('[data-budget]')[1]);const E=dom.window.__E;await tick();
 c('[data-wmore]');const W=JSON.parse(E('JSON.stringify(WISH[S.city])'));const keys=W.map(w=>w[0]);
 const sets=[[],keys.slice(0,4),keys.slice(4,8),keys.slice(8,12),keys.slice(0,6).reverse()].filter((s,i)=>!i||s.length);
 let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of set){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=JSON.parse(E('JSON.stringify(S.must||[])'));n++;await tick();
  const tag=`${city}/${who}/${d1.slice(5)}出發/勾${cur.join('+')||'（預設）'}`;
  const tabs=d.querySelectorAll('.tabs [data-day]').length;
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');const iso=E(`addDays(S.date,${i})`);
   for(const sl of card.querySelectorAll('.slot')){const h=T(sl.querySelector('h3')),tm=T(sl.querySelector('.time'));const m=/^(\d\d):(\d\d)$/.exec(tm);if(!m)continue;const o=JSON.parse(E(`JSON.stringify(openOf(${JSON.stringify(h)},'${iso}'))`));if(!o)continue;const v=+m[1]*60+ +m[2];
    if(v<o.open)fails.push(`${tag} Day ${i+1}「${h}」排在 ${tm}，還沒開館`);if(v>o.last)fails.push(`${tag} Day ${i+1}「${h}」排在 ${tm}，已經停止入場`)}
   const cl=JSON.parse(E(`(()=>{const p=plan.days[${i}].p;if(!p)return '[]';return JSON.stringify((p.parts||[p]).filter(q=>partClosed(q,'${iso}')).map(q=>q.name))})()`));
   if(cl.length&&!/休館日|休園|休館/.test(T(card.querySelector('.warn'))))fails.push(`${tag} Day ${i+1}（${iso}）排到「${cl.join('、')}」的休館日，畫面沒有警告`)}
  // 門票
  const tx=JSON.parse(E('JSON.stringify(plan.est.tix||{list:[],miss:[],total:0,adults:0})'));const kids=JSON.parse(E('JSON.stringify(S.who==="family"?S.kids:[])'));
  const sum=tx.list.reduce((a,b)=>a+(b[6]!=null?b[6]:b[1]*tx.adults+b[3].reduce((x,k)=>x+k[1],0)),0);if(sum!==tx.total)fails.push(`${tag} 門票合計 ${tx.total} ≠ 逐項加總 ${sum}`);
  const det=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));
  for(const it of tx.list){if(!det.includes(who==='family'?it[0]:it[0].replace(/兒童|親子/g,'')))fails.push(`${tag} 明細沒有列出「${it[0]}」的門票`);if(it[3].length!==kids.length)fails.push(`${tag}「${it[0]}」小孩票只算了 ${it[3].length} 個，實際 ${kids.length} 個小孩`)}
  if(tx.list.length&&kids.length&&!/小孩/.test(det))fails.push(`${tag} 親子行程的門票明細沒有寫小孩票`);
  if(who==='solo'&&/小孩 |兒童票/.test(det.slice(det.indexOf('行程裡的景點門票'))))fails.push(`${tag} 獨旅的門票明細出現小孩票`);
  if(tx.list.length){const e=JSON.parse(E('JSON.stringify({t:plan.est.total,f:plan.est.flight,h:plan.est.hotel,l:plan.est.local,x:plan.est.tixT})'));if(e.x!==tx.total||e.t!==e.f+e.h+e.l+e.x)fails.push(`${tag} 門票沒有加進總價（總額 ${e.t} ≠ 機票 ${e.f}＋住宿 ${e.h}＋當地 ${e.l}＋門票 ${e.x}，門票合計 ${tx.total}）`);const row=T(d.querySelector('[data-tixrow]'));if(!row.replace(/,/g,'').includes(String(tx.total)))fails.push(`${tag} 總額卡沒有單獨列出門票小計 ${tx.total}`)}
  if(who==='family'&&tx.list.length){const ag=JSON.parse(E("(()=>{const k=S.kids;S.kids=['baby','small','big'];const t=wishTickets();S.kids=k;return JSON.stringify(t.list.map(x=>[x[0],x[3].map(y=>y[1])]))})()"));for(const [nm,p] of ag){if(p[0]>p[1])fails.push(`${tag}「${nm}」0–2 歲票價 ${p[0]} 比 3–5 歲 ${p[1]} 還高`);if(p[1]>p[2])fails.push(`${tag}「${nm}」3–5 歲票價 ${p[1]} 比 6–12 歲 ${p[2]} 還高`);if(p[0]!==0)fails.push(`${tag}「${nm}」0–2 歲應該是 0，算成 ${p[0]}`);if(/迪士尼/.test(nm)&&p[0]!==0)fails.push(`${tag} 迪士尼 0–2 歲應該免費，算成 ${p[0]}`)}}
  c('[data-wmore]');for(const m of (tx.miss||[])){const w=W.find(x=>x[who==='family'?2:3]===m[1]&&cur.includes(x[0]));if(!w)continue;const el=d.querySelector(`[data-wish="${w[0]}"]`);if(el&&!/門票未計入/.test(el.textContent))fails.push(`${tag}「${w[1]}」沒有票價資料，卡片沒有寫「門票未計入」`);if(!/門票未計入/.test(det))fails.push(`${tag} 明細沒有寫「門票未計入」`)}
 }
 dom.window.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
