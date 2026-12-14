// 文字品質測試：⓪金額不能被切壞黏在一起（例：¥2,800,500） ①獨旅／朋友整個 App 不出現小孩、親子字樣 ②同一景點不在不同天重複 ③回家那天的說法跟起飛時間一致 ④選的玩法、住宿單價、住宿總額三者一致
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
const KID=/小小孩|小孩|小朋友|孩子|親子|兒童|幼兒|嬰兒|寶寶|推車|尿布|哺乳|奶粉|學齡前|中小學生|小學生|未滿\s*\d+\s*歲|\d+\s*歲以下|\d+\s*～\s*\d+\s*歲|不能單獨入場/;const GEN2=/一番街|午餐|晚餐|早餐|早午餐|商店街|動物園|水族館|博物館|美術館|公園散步|購物中心|溫泉街|展望台|伴手禮|吃第一餐|飯店附近|行李|機場|起飛|抵達|入住|休息|住宿附近|住的地方/g;const share=(a,b)=>{a=a.replace(GEN2,'|');b=b.replace(GEN2,'#');for(let i=0;i+3<=a.length;i++){const t=a.slice(i,i+3);if(/[|\s＋・、，。：（）0-9:]/.test(t))continue;if(b.includes(t))return t}return ''};
const GENERIC=/午餐|晚餐|早餐|入住|休息|機場|飯店|回市區|出發|抵達|自由|逛街|買伴手禮|午睡|吃第一餐|退房|打包/;
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));
(async()=>{
for(const city of CITIES)for(const who of ['solo','friends','family'])for(const bi of [1,0,2]){
 if(who==='family'&&bi!==1)continue;
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-17"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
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
  if(est.total>est.budget&&!(set.length&&d.querySelector('[data-over]')))fails.push(`${tag} 預估 ${est.total} 超過預算 ${est.budget}，畫面沒有照實寫超出`);
  if(est.stay!==est.base)fails.push(`${tag} 預估用的住宿「${est.stay}」不是推薦／選的「${est.base}」`);
  if(Math.abs(est.hotel-est.rooms*((est.nights-est.kn)*est.roomP+est.kn*est.roomPk))>1)fails.push(`${tag} 住宿總額 ${est.hotel} ≠ 間數×晚數×單價`);
  const stayTxt=(d.querySelector('.card.stay')||{textContent:''}).textContent;if(!stayTxt.includes('NT$ '+Math.round(est.roomP).toLocaleString('en-US')))fails.push(`${tag} 住哪裡卡片沒有寫預估用的單價 ${Math.round(est.roomP)}`);
  const tierEl=d.querySelector('.tier');if(tierEl&&tierEl.textContent.trim()!==est.label)fails.push(`${tag} 明細上的玩法標籤「${tierEl.textContent.trim()}」≠ ${est.label}`);
  // ②③① 逐天
  const tabs=d.querySelectorAll('.tabs [data-day]').length;const seen={};const edge=[],playT=[];
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');
   const kind=E(`plan.days[${i}].kind`);
   if(kind==='play'){const pid=E(`plan.days[${i}].p.id`);for(const h of card.querySelectorAll('.slot h3')){const t=h.textContent.trim();if(t.length<3||GENERIC.test(t)||/小孩在.*睡午覺/.test(t))continue;if(seen[t]!==undefined&&seen[t]!==i)fails.push(`${tag}「${t}」在 Day ${seen[t]+1} 和 Day ${i+1} 重複出現`);seen[t]=i;
     const dup=JSON.parse(E(`JSON.stringify(plan.days.map((x,j)=>x.p&&j!==${i}&&x.p.id!=='${pid}'?[j,String(x.p.name).replace(/一整天|（.*?）/g,'').split(/[＋・、\\/]/).map(s=>s.trim().replace(/一日遊$|市區$/,'')).filter(s=>s.length>=3)]:null).filter(Boolean))`));
     for(const [j,ks] of dup)if(ks.some(k=>t.includes(k)))fails.push(`${tag} Day ${i+1} 的「${t}」跟 Day ${j+1} 整天的行程重複`)}}
   if(kind==='arrive'||kind==='leave'){const aw=E('(plan.arrW&&plan.arrW.id)||""'),dw=E('(plan.depW&&plan.depW.id)||""');if(!(kind==='arrive'&&aw)&&!(kind==='leave'&&dw))for(const h of card.querySelectorAll('.slot h3'))edge.push([i,h.textContent.trim()])}
   if(kind==='play')for(const h of card.querySelectorAll('.slot h3'))playT.push([i,h.textContent.trim()]);
   if(kind==='leave'){const tx=card.textContent;const m=/(\d\d):(\d\d) 起飛/.exec(tx);const sub=(card.querySelector('.area')||{textContent:''}).textContent;if(m){const h=+m[1];const want=h<12?'早上':h<17?'下午':h<19?'傍晚':'晚上';if(!sub.includes(want+'的飛機'))fails.push(`${tag} 回程 ${m[0]}，標題卻寫「${sub}」`)}}
   {const gl=/[¥₩]\s?\d{1,3},\d{3},\d{3}/.exec(d.getElementById('app').textContent);if(gl)fails.push(`${tag} Day ${i+1} 金額黏在一起「${gl[0]}」`)}
   if(who!=='family'){const app=d.getElementById('app').cloneNode(true);app.querySelectorAll('.wsh').forEach(x=>x.remove());{const f=app.querySelector('.card.day .slot h3');if(f&&kind==='play')f.remove()}const tx=app.textContent;const mm=KID.exec(tx);if(mm)fails.push(`${tag} Day ${i+1} 畫面出現「${tx.slice(Math.max(0,mm.index-14),mm.index+14).replace(/\s+/g,' ')}」`)}}
  for(const [i,t] of edge)for(const [j,u] of playT){const sh=share(t,u);if(sh){fails.push(`${tag} Day ${i+1} 的「${t}」跟 Day ${j+1} 的「${u}」重複（${sh}）`);break}}
  {const chip=[...d.querySelectorAll('[data-go="4"]')].map(x=>x.textContent).join(' ');const want=(Math.round(est.budget/1000)/10).toFixed(1).replace('.0','');if(chip&&!chip.includes('預算 '+want+' 萬'))fails.push(`${tag} 預算標籤「${chip.trim()}」不是 ${want} 萬`);if(est.budget%5000)fails.push(`${tag} 預算 ${est.budget} 不是 5 千的整數倍，會跟預算頁寫法不一致`);const cur=d.querySelector('.opt.st[aria-pressed="true"] .pm');if(cur&&!cur.textContent.includes(Math.round(est.roomP).toLocaleString('en-US')))fails.push(`${tag} 住宿清單上選的那一區寫「${cur.textContent}」，預估卻用每晚 ${Math.round(est.roomP)}`);const sub=[...d.querySelectorAll('.tabs [data-day]')].length;}
  if(who!=='family'&&set.length!==1)for(const v of ['prep','spend','card']){const b=[...d.querySelectorAll(`[data-view="${v}"]`)].pop();if(!b)continue;b.click();await tick();const tx=d.getElementById('app').textContent;const mm=KID.exec(tx);if(mm)fails.push(`${tag} ${v} 頁出現「${tx.slice(Math.max(0,mm.index-14),mm.index+14).replace(/\s+/g,' ')}」`);}
  {const b=d.querySelector('[data-view="plan"]');if(b){b.click();await tick()}c('[data-wmore]')}
 }
 dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,+process.env.SHOW||40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
