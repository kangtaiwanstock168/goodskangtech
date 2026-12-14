// 說到做到測試：①預算提示提到住宿變更時，住宿真的要有變 ②勾景點不能改使用者選的預算，超出要照實寫 ③警告裡提到的按鈕要真的存在 ④休館警告的名稱要跟勾的景點同名 ⑤同一景點的票價只能有一種說法（寫「門票未計入」就不能同時出現票價，有算進去就不能寫未計入）。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';const num=s=>String(s).replace(/,/g,'');
(async()=>{
for(const city of CITIES)for(const who of ['solo','friends','family'])for(const [d1,d2] of [['2027-01-13','2027-01-17'],['2027-01-10','2027-01-14'],['2027-01-17','2027-01-21']])for(const bi of [0,1]){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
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
  // ⑨ 系統推薦排到要買票的樂園：總價要嘛含門票，要嘛明細有提醒
  {const ap=JSON.parse(E("JSON.stringify(plan.days.map((d,i)=>{if(!isAutoDay(d))return null;const p0=d.p,P=PARKFEE[S.city],sm0=S.who==='family'&&(S.kids||[]).some(k=>k!=='big'),p=(sm0&&!p0.park&&!p0.parts)?Object.assign({},p0,{spots:(p0.spots||[]).slice(0,2)}):p0,f=itemFee(p);const cm=Math.max(0,...[...p.spots.map(s=>s.join(' ')).join(' ').matchAll(/(大人|門票|入場|入園|一般|票)[^。；，]{0,14}?(¥|₩)\\s?([\\d,]+)/g)].map(m=>feeAdultTW(m[2]+m[3])));const big=(P&&P.ids.includes(p.id))||(f&&f[1]>=500)||cm>=500||(!f&&(!!p.park||NOFEE_IDS.includes(p.id)));return big?[i,p.id,p.name,!!(P&&P.ids.includes(p.id))]:null}).filter(Boolean))"));const txl=JSON.parse(E('JSON.stringify((plan.est.tix||{list:[]}).list.map(x=>x[2]))'));const dt=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));
   for(const [i,id,nm,pf] of ap){if(txl.includes(id))continue;const ok=pf?/沒有算進上面的總價/.test(dt)&&/這趟有 \d+ 天排/.test(dt):!!d.querySelector(`[data-autofee="${i}"]`);if(!ok)fails.push(`${tag} Day ${i+1} 系統推薦「${nm}」要買門票，總價沒含、明細也沒提醒`)}}
  // ⑩ 勾了要買票的樂園／大景點：門票要算進總價，不然明細要寫門票未計入
  {const tk=JSON.parse(E("JSON.stringify(wishItemsOf(S.must||[]).filter(p=>wishesOf(p).length&&plan.days.some(d=>d.p&&!d.p.parts&&d.p.id===p.id)).map(p=>{const sm=S.who==='family'&&(S.kids||[]).some(k=>k!=='big');const f=itemFee((sm&&!p.park)?Object.assign({},p,{spots:shownSmall(p)}):p);return [p.id,p.name,!!(p.park||NOFEE_IDS.includes(p.id)||(f&&f[1]>=500))]}).filter(x=>x[2]))"));const tl=JSON.parse(E('JSON.stringify({l:(plan.est.tix||{list:[]}).list.map(x=>x[2]),m:((plan.est.tix||{}).miss||[]).map(x=>x[1]),t:plan.est.tixT||0})'));const dt2=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));
   for(const [id,nm] of tk){if(tl.l.includes(id))continue;if(!(tl.m.includes(id)&&/門票未計入/.test(dt2)))fails.push(`${tag} 勾了「${nm}」，門票沒算進總價，明細也沒寫沒算`)}}
  // ⑤ 票價只有一種說法
  const tx=JSON.parse(E('JSON.stringify(plan.est.tix||{list:[],miss:[]})'));c('[data-wmore]');
  for(const k of cur){const el=d.querySelector(`[data-wish="${k}"]`);const t=T(el);if(/門票未計入/.test(t)&&/[¥₩]\s?[\d,]{3,}|NT\$\s?[\d,]{3,}/.test(t))fails.push(`${tag}「${k}」卡片同時寫門票未計入和票價`)}
  const allH=[];
  const tabs=d.querySelectorAll('.tabs [data-day]').length;
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');const iso=E(`addDays(S.date,${i})`);for(const h of card.querySelectorAll('.slot h3'))allH.push(T(h).replace(/（.*?）/g,''));
   for(const m of (tx.miss||[]))for(const sl of card.querySelectorAll('.slot')){const h=T(sl.querySelector('h3'));if(m[1]&&h&&h.includes(String(m[1]).split(/[＋：]/)[0])&&/[¥₩]\s?[\d,]{3,}/.test(T(sl)))fails.push(`${tag} Day ${i+1}「${h}」明細寫門票未計入，時間軸卻寫了票價`)}
   {const wtx=[...card.querySelectorAll('.warn')].map(T).join(' ');if(/休館日|休園日/.test(wtx))for(const sl of card.querySelectorAll('.slot')){if(/不要排在週|開門就進去/.test(T(sl)))fails.push(`${tag} Day ${i+1} 休館日的「${T(sl.querySelector('h3'))}」還照開館的情況寫`);if(/這天 \d\d:\d\d 開館/.test(T(sl)))fails.push(`${tag} Day ${i+1} 卡片上面說休館，下面「${T(sl.querySelector('h3'))}」卻寫這天開館`)}}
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
  // ⑪ 算進去的票，一定要是行程卡片上有排的那一格
  for(const af of d.querySelectorAll('[data-autofee][data-src]')){const src=af.dataset.src;if(!src)continue;if(/^(搭車去|開車去|開車回|搭車回|搭團體巴士)/.test(src))fails.push(`${tag} 明細提醒的票價是從交通格「${src}」比對來的`)}
  for(const it of (tx.list||[])){const st=String(it[4]||'').replace(/（.*?）/g,'');if(!st)continue;if(/^(搭車去|開車去|開車回|搭車回|搭團體巴士)/.test(st))fails.push(`${tag} 門票「${it[0]}」是從交通格「${st}」比對來的`);if(!allH.some(h=>h.includes(st)||st.includes(h)||h.replace(/^你勾的：/,'').includes(st.slice(0,6))))fails.push(`${tag} 門票算了「${it[0]}」，但行程卡片上沒有排「${st}」這一格`)}

 }
 // ⑧ 推薦住宿區＝被選起來的卡＝計價用的每晚價（換一個兩顆按鈕、勾選、取消之後都要成立）
 const stayChk=async(what)=>{await tick();n++;const o=JSON.parse(E('JSON.stringify((()=>{const st=STAYS.find(x=>x.id===baseOf());const e=plan.est;return {b:st.id,n:st.name,en:e.stayName,rp:e.roomP,tp:stayTierP(st),t:e.total,sum:e.flight+e.hotel+e.local+(e.tixT||0),kn:e.kn||0,real:!!e.realH,short:plan.short,bud:S.budget}})())'));const tg=`${city}/${who}/${d1.slice(5)}/預算${bi} ${what}`;
  if(o.n!==o.en)fails.push(`${tg}：推薦住「${o.n}」，計價卻用「${o.en}」`);if(!o.real&&o.rp!==o.tp)fails.push(`${tg}：住${o.n}每晚應該 ${o.tp}，計價用 ${o.rp}`);if(o.t!==o.sum)fails.push(`${tg}：總額 ${o.t} ≠ 各項相加 ${o.sum}`);if(o.short!==Math.max(0,o.t-o.bud))fails.push(`${tg}：超出金額 ${o.short} 跟總額、預算對不上`);
  const sel=[...d.querySelectorAll('[data-stay][aria-pressed="true"]')].map(x=>x.dataset.stay);if(sel.length&&!sel.includes(o.b))fails.push(`${tg}：被選起來的住宿卡是 ${sel.join('、')}，推薦的是 ${o.b}`);
  const det=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));if(!o.real&&!o.kn&&!num(det).includes('× NT$ '+o.tp)&&!num(det).includes('× NT$'+o.tp))fails.push(`${tg}：明細的每晚房價不是 ${o.tp}`)};
 {for(const k of cur)c(`[data-wish="${k}"]`);cur=[];await stayChk('取消全部勾選後');
  for(let r=0;r<4;r++){const sw=[...d.querySelectorAll('[data-swap]')];if(!sw.length)break;sw[r%sw.length].click();await stayChk(`上方清單換一個第 ${r+1} 次後`)}
  const tabs=d.querySelectorAll('.tabs [data-day]').length;for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const b=d.querySelector('.card.day [data-act="swap"]');if(b){b.click();await stayChk(`Day ${i+1} 卡片換一個後`)}}
  c('[data-wmore]');c(`[data-wish="${keys[keys.length-1]}"]`);await stayChk('換完再勾一個景點後');c('[data-wmore]');c(`[data-wish="${keys[keys.length-1]}"]`);await stayChk('再取消後')}
 // ⑥ 上方清單的「換一個」只能換那一天
 {for(const k of cur)c(`[data-wish="${k}"]`);c('[data-wmore]');c(`[data-wish="${keys[0]}"]`);await tick();const names=()=>JSON.parse(E('JSON.stringify(plan.days.map(x=>x.p?x.p.name:""))'));
  for(let r=0;r<3;r++){const sw=[...d.querySelectorAll('[data-swap]')];if(!sw.length)break;const b=sw[r%sw.length],id=b.dataset.swap,a=names(),di=JSON.parse(E(`plan.days.findIndex(x=>x.p&&x.p.id===${JSON.stringify(id)})`));b.click();await tick();const n2=names();const ch=n2.map((x,j)=>x!==a[j]?j:-1).filter(j=>j>=0);n++;if(ch.some(j=>j!==di))fails.push(`${city}/${who}/${d1.slice(5)} 上方清單在 Day ${di+1} 按「換一個」，Day ${ch.map(j=>j+1).join('、')} 都變了`)}}
 // ⑦ 去回程不同航空：照兩張單程票算，數字和說明一致
 if(bi===1){const ok=E("(()=>{const o=flList('o'),b=flList('b');for(const x of o)for(const y of b)if(x[5]!==y[5]&&!!x[6]!==!!y[6]){S.autoO=0;S.autoB=0;pickFlight('o',x);pickFlight('b',y);build();screen();return 1}return 0})()");await tick();
  if(ok){n++;const e=JSON.parse(E('JSON.stringify({m:plan.est.mix,p:plan.est.seatP,f:plan.est.flight,s:plan.est.seats,l:plan.est.laps})'));const tag=`${city}/${who}/${d1.slice(5)} 混搭航空`;const det=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));const why=T(d.querySelector('.why'));
   if(!e.m)fails.push(`${tag} 沒有照兩張單程票算`);else{if(e.p!==e.m.o.ow+e.m.b.ow)fails.push(`${tag} 每人票價 ${e.p} ≠ 去程 ${e.m.o.ow}＋回程 ${e.m.b.ow}`);if(!/兩張單程票/.test(det))fails.push(`${tag} 明細沒有寫兩張單程票`);if(/所以用(廉航|傳統航空)的來回價算/.test(why))fails.push(`${tag} 說明還寫用來回價算`);if(d.querySelector('[data-air][aria-pressed="true"]'))fails.push(`${tag} 還把其中一種航空標成已選`);
    for(const b of d.querySelectorAll('[data-air]')){const v=b.dataset.air,rt=e.m.rt[v];if(rt&&!num(T(b)).includes(String(rt)))fails.push(`${tag} ${v} 那格的價格跟說明用的來回行情 ${rt} 不一樣`)}
    if(/或是去回程分開買兩張單程票/.test(why))fails.push(`${tag} 已經照兩張單程票算，說明還寫分開買會比較貴`);{const nt=T(d.querySelector('#passCard .why+p.note'))||T(d.querySelector('.why+p.note'));if((e.m.o.k==='lcc'||e.m.b.k==='lcc')&&/^傳統航空（含託運行李和餐）/.test(nt))fails.push(`${tag} 方案說明還寫傳統航空含行李和餐，但有一段是廉航`)}if(!num(T(d.querySelector('[data-mix]'))).includes(String(e.p)))fails.push(`${tag} 混搭說明沒有寫每人 ${e.p}`)}}}
 dom.window.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
