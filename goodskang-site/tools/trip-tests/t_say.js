// 說到做到測試：①預算提示提到住宿變更時，住宿真的要有變 ②勾景點不能改使用者選的預算，超出要照實寫 ③警告裡提到的按鈕要真的存在 ④休館警告的名稱要跟勾的景點同名 ⑤同一景點的票價只能有一種說法（寫「門票未計入」就不能同時出現票價，有算進去就不能寫未計入）。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';const num=s=>String(s).replace(/,/g,'');
(async()=>{
for(const city of CITIES)for(const who of ['solo','friends','family'])for(const [d1,d2] of [['2027-01-13','2027-01-17'],['2027-01-10','2027-01-14'],['2027-01-17','2027-01-21']])for(const bi of [0,1]){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');
 const bb=d.querySelectorAll('[data-budget]')[bi];if(!bb){dom.window.close();continue}const label=+bb.dataset.budget;c(bb);const E=dom.window.__E;await tick();
 c('[data-wmore]');const W=JSON.parse(E('JSON.stringify(WISH[S.city])'));const keys=W.map(w=>w[0]);
 const sets=[...keys.map(k=>[k]),keys.slice(0,4),keys.slice(-4)];
 let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of set){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=JSON.parse(E('JSON.stringify(S.must||[])'));n++;await tick();
  const tag=`${city}/${who}/${d1.slice(5)}出發/預算${bi}/勾${cur.join('+')||'（無）'}`;
  // ② 不能改預算
  const st=JSON.parse(E('JSON.stringify({b:S.budget,t:plan.est.total,hotel:plan.est.hotel,stay:plan.est.stayName,b0:plan.b0||null})'));
  if(st.b!==label)fails.push(`${tag} 勾景點後預算從 ${label} 被改成 ${st.b}`);
  const ov=d.querySelector('[data-over]'),ot=T(ov);
  if(st.t>st.b){if(!ov)fails.push(`${tag} 預估 ${st.t} 超過預算 ${st.b}，沒有照實寫超出`);else{if(!num(ot).includes(String(st.t-st.b)))fails.push(`${tag} 超出提示沒有寫出超出金額 ${st.t-st.b}`);if(!/多出來的是/.test(ot))fails.push(`${tag} 超出提示沒有寫原因`)}}
  else if(ov)fails.push(`${tag} 沒有超出預算卻出現超出提示`);
  // ① 提到住宿就要真的有變
  const pg=T(d.body);if(/幫你調成|幫你把預算/.test(pg))fails.push(`${tag} 畫面還有「幫你調預算」的說法`);
  if(ov&&/住宿區從|住宿改成/.test(ot)&&!(st.b0&&st.b0.stay!==st.stay))fails.push(`${tag} 提示說住宿換區，實際住宿沒變（${st.stay}）`);
  if(ov&&/住宿/.test(ot)&&!(st.b0&&st.hotel>st.b0.hotel))fails.push(`${tag} 提示說住宿變貴，實際住宿金額沒增加`);
  // ⑤ 票價只有一種說法
  const tx=JSON.parse(E('JSON.stringify(plan.est.tix||{list:[],miss:[]})'));c('[data-wmore]');
  for(const k of cur){const el=d.querySelector(`[data-wish="${k}"]`);const t=T(el);if(/門票未計入/.test(t)&&/[¥₩]\s?[\d,]{3,}|NT\$\s?[\d,]{3,}/.test(t))fails.push(`${tag}「${k}」卡片同時寫門票未計入和票價`)}
  const tabs=d.querySelectorAll('.tabs [data-day]').length;
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');const iso=E(`addDays(S.date,${i})`);
   for(const m of (tx.miss||[]))for(const sl of card.querySelectorAll('.slot')){const h=T(sl.querySelector('h3'));if(m[1]&&h&&h.includes(String(m[1]).split(/[＋：]/)[0])&&/[¥₩]\s?[\d,]{3,}/.test(T(sl)))fails.push(`${tag} Day ${i+1}「${h}」明細寫門票未計入，時間軸卻寫了票價`)}
   // ③ 警告提到的按鈕要存在
   for(const wn of card.querySelectorAll('.warn')){const t=T(wn);
    if(/換一個/.test(t)&&!card.querySelector('[data-act="swap"]'))fails.push(`${tag} Day ${i+1} 警告叫人按「換一個」，這天沒有這顆按鈕`);
    if(/這天換別的玩法/.test(t)&&![...card.querySelectorAll('button')].some(b=>/這天換別的玩法/.test(b.textContent)))fails.push(`${tag} Day ${i+1} 警告叫人按「這天換別的玩法」，這天沒有這顆按鈕`);
    if(/取消它|回上面/.test(t)&&!(wn.querySelector('[data-jump="wishTop"]')&&d.querySelector('#wishTop')))fails.push(`${tag} Day ${i+1} 警告叫人回上面取消，沒有可以點的按鈕或找不到那一區`);
    for(const q of t.match(/按[^。，「]{0,6}「([^」]{2,20})」/g)||[]){const nm=/「([^」]+)」/.exec(q)[1].replace(/^[↻\s]+/,'').slice(0,6);if(![...d.querySelectorAll('button,a,summary')].some(b=>b.textContent.includes(nm)))fails.push(`${tag} Day ${i+1} 警告提到「${nm}」，頁面上找不到`)}}
   // ④ 休館警告名稱＝勾的景點
   const cl=JSON.parse(E(`(()=>{const p=plan.days[${i}].p;if(!p)return '[]';return JSON.stringify((p.parts||[p]).filter(q=>partClosed(q,'${iso}')).map(q=>{let w=null;try{w=wishesOf(q).find(x=>(S.must||[]).includes(x[0]))}catch(e){}return [q.name,w?w[1]:'']}))})()`));
   const wt=[...card.querySelectorAll('.warn')].map(T).join(' ');
   for(const [pn,wn] of cl){if(!wn)continue;const cand=wn.split(/[・、＋]/).map(x=>x.replace(/（.*$/,'').trim()).filter(Boolean);if(!cand.some(x=>wt.includes(x)))fails.push(`${tag} Day ${i+1}（${iso}）休館警告沒有用勾選的名稱「${wn}」（警告：${wt.slice(0,60)}）`)}
  }
 }
 dom.window.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
