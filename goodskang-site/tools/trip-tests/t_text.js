// 文字品質測試：①獨旅／朋友整個 App 不出現小孩、親子字樣 ②同一景點不在不同天重複 ③回家那天的說法跟起飛時間一致 ④選的玩法、住宿單價、住宿總額三者一致
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,釜山').split(',');
const KID=/小小孩|小孩|小朋友|孩子|親子|兒童|幼兒|嬰兒|寶寶|推車|尿布|哺乳|奶粉|學齡前/;
const GENERIC=/午餐|晚餐|早餐|入住|休息|機場|飯店|回市區|出發|抵達|自由|逛街|買伴手禮|午睡|吃第一餐|退房|打包/;
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));
(async()=>{
for(const city of CITIES)for(const who of ['solo','friends','family'])for(const bi of [1,0,2]){
 if(who==='family'&&bi!==1)continue;
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-17"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');
 const bb=d.querySelectorAll('[data-budget]')[bi];const tierPick=bb.dataset.tier;bb.click();
 const E=dom.window.__E;c('[data-wmore]');const keys=[...d.querySelectorAll('[data-wish]')].map(x=>x.dataset.wish).filter(Boolean);
 const sets=bi===1?[[],...keys.map(k=>[k]),keys.slice(0,3),keys.slice(-3),[keys[0],keys[Math.floor(keys.length/2)],keys[keys.length-1]]]:[[],keys.slice(0,3),keys.slice(-3)];
 let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of set){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=set;n++;await tick();
  const tag=`${city}/${who}/玩法${bi}/勾${set.join('+')||'（預設）'}`;
  // ④ 玩法與住宿
  const est=JSON.parse(E('JSON.stringify({tier:plan.est.tier,hotel:plan.est.hotel,rooms:plan.est.rooms,roomP:plan.est.roomP,nights:plan.est.nights,kn:plan.est.kn,roomPk:plan.est.roomPk,total:plan.est.total,budget:S.budget,pick:S.tier,short:plan.short,label:TIER[plan.est.tier],stay:plan.est.stayName,base:(STAYS.find(x=>x.id===baseOf())||{}).name})'));
  if(est.pick!==tierPick)fails.push(`${tag} 記下的玩法 ${est.pick} 不是點的 ${tierPick}`);
  if(est.tier!==tierPick)fails.push(`${tag} 點的是 ${tierPick}，行程卻用 ${est.tier}（${est.label}）`);
  if(est.total>est.budget)fails.push(`${tag} 預估 ${est.total} 超過預算 ${est.budget}`);
  if(est.stay!==est.base)fails.push(`${tag} 預估用的住宿「${est.stay}」不是推薦／選的「${est.base}」`);
  if(Math.abs(est.hotel-est.rooms*((est.nights-est.kn)*est.roomP+est.kn*est.roomPk))>1)fails.push(`${tag} 住宿總額 ${est.hotel} ≠ 間數×晚數×單價`);
  const stayTxt=(d.querySelector('.card.stay')||{textContent:''}).textContent;if(!stayTxt.includes('NT$ '+Math.round(est.roomP).toLocaleString('en-US')))fails.push(`${tag} 住哪裡卡片沒有寫預估用的單價 ${Math.round(est.roomP)}`);
  const tierEl=d.querySelector('.tier');if(tierEl&&tierEl.textContent.trim()!==est.label)fails.push(`${tag} 明細上的玩法標籤「${tierEl.textContent.trim()}」≠ ${est.label}`);
  // ②③① 逐天
  const tabs=d.querySelectorAll('.tabs [data-day]').length;const seen={};
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');
   const kind=E(`plan.days[${i}].kind`);
   if(kind==='play'){const pid=E(`plan.days[${i}].p.id`);for(const h of card.querySelectorAll('.slot h3')){const t=h.textContent.trim();if(t.length<3||GENERIC.test(t))continue;if(seen[t]!==undefined&&seen[t]!==i)fails.push(`${tag}「${t}」在 Day ${seen[t]+1} 和 Day ${i+1} 重複出現`);seen[t]=i;
     const dup=JSON.parse(E(`JSON.stringify(plan.days.map((x,j)=>x.p&&j!==${i}&&x.p.id!=='${pid}'?[j,String(x.p.name).replace(/一整天|（.*?）/g,'').split(/[＋・、\\/]/).map(s=>s.trim().replace(/一日遊$|市區$/,'')).filter(s=>s.length>=3)]:null).filter(Boolean))`));
     for(const [j,ks] of dup)if(ks.some(k=>t.includes(k)))fails.push(`${tag} Day ${i+1} 的「${t}」跟 Day ${j+1} 整天的行程重複`)}}
   if(kind==='leave'){const tx=card.textContent;const m=/(\d\d):(\d\d) 起飛/.exec(tx);const sub=(card.querySelector('.area')||{textContent:''}).textContent;if(m){const h=+m[1];const want=h<12?'早上':h<17?'下午':h<19?'傍晚':'晚上';if(!sub.includes(want+'的飛機'))fails.push(`${tag} 回程 ${m[0]}，標題卻寫「${sub}」`)}}
   if(who!=='family'){const app=d.getElementById('app').cloneNode(true);app.querySelectorAll('.wsh').forEach(x=>x.remove());{const f=app.querySelector('.card.day .slot h3');if(f&&kind==='play')f.remove()}const tx=app.textContent;const mm=KID.exec(tx);if(mm)fails.push(`${tag} Day ${i+1} 畫面出現「${tx.slice(Math.max(0,mm.index-14),mm.index+14).replace(/\s+/g,' ')}」`)}}
  if(who!=='family'&&set.length!==1)for(const v of ['prep','spend','card']){const b=[...d.querySelectorAll(`[data-view="${v}"]`)].pop();if(!b)continue;b.click();await tick();const tx=d.getElementById('app').textContent;const mm=KID.exec(tx);if(mm)fails.push(`${tag} ${v} 頁出現「${tx.slice(Math.max(0,mm.index-14),mm.index+14).replace(/\s+/g,' ')}」`);}
  {const b=d.querySelector('[data-view="plan"]');if(b){b.click();await tick()}c('[data-wmore]')}
 }
 dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,+process.env.SHOW||40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
