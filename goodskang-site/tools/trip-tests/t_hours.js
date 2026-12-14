// 時數與空檔測試：①併在同一天的景點，停留＋車程＋午餐不超過當天上限（玩鬆 9 小時、玩緊 11 小時）②每一天畫面上相鄰兩格時間不超過 5 小時（帶小小孩、中間有午睡那格的放寬到 6.5 小時）③勾的必去被排到抵達日／回家日時，那天的畫面真的有那個景點 ④早班機抵達、晚班機回家＋半天景點排不下時要用到這兩天（含東京）
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));
const mins=t=>{const m=/^(\d\d):(\d\d)/.exec(t);return m?+m[1]*60+ +m[2]:null};
(async()=>{
for(const city of CITIES)for(const who of ['solo','family'])for(const pace of ['easy','tight']){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-17"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
 c(d.querySelectorAll('[data-budget]')[1]);const E=dom.window.__E;
 E(`S.arr='am';S.dep='night';S.fo=null;S.fb=null;S.pace='${pace}';GEN()`);await tick();
 c('[data-wmore]');const keys=[...d.querySelectorAll('[data-wish]')].map(x=>x.dataset.wish).filter(Boolean);
 const halves=JSON.parse(E(`JSON.stringify(Object.keys(HALFG[S.city]||{}))`));const hk=keys.filter(k=>{try{return JSON.parse(E(`JSON.stringify(wishItemsOf(['${k}']).map(x=>x.id))`)).every(id=>halves.includes(id))}catch(e){return false}});
 const sets=[[],keys.slice(0,3),keys.slice(0,4),keys.slice(-4),hk.slice(0,4),hk.slice(0,5),hk.slice(-5),[...keys.slice(0,2),...hk.slice(0,3)]].map(s=>[...new Set(s)]);
 let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);cur=[];for(const k of set){c('[data-wmore]');const b=d.querySelector(`[data-wish="${k}"]`);if(b){b.click();cur.push(k)}}cur=JSON.parse(E('JSON.stringify(S.must||[])'));n++;await tick();
  const tag=`${city}/${who}/${pace}/勾${cur.join('+')||'（預設）'}`;
  const cap=+E('paceHours()');
  const info=JSON.parse(E(`JSON.stringify({days:plan.days.map(x=>({k:x.kind,h:x.p&&x.p.parts?dayHours(x.p.parts):0,nm:x.p?x.p.name:''})),aw:plan.arrW?mainSpot(plan.arrW)[0]:'',dw:plan.depW?mainSpot(plan.depW)[0]:''})`));
  const tabs=d.querySelectorAll('.tabs [data-day]').length;
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');const di=info.days[i];
   if(di.h>cap+0.01)fails.push(`${tag} Day ${i+1}「${di.nm}」排了 ${di.h.toFixed(1)} 小時，超過上限 ${cap}`);
   if(di.k==='play'){const ts=[...card.querySelectorAll('.slot .time')].map(x=>mins(x.textContent.trim())).filter(x=>x!=null);const nap=!!card.querySelector('.slot.rest');for(let k=1;k<ts.length;k++)if(ts[k]<ts[k-1])fails.push(`${tag} Day ${i+1}「${di.nm}」時間順序倒退（${ts[k-1]}→${ts[k]} 分）`);for(let k=1;k<ts.length;k++)if(ts[k]-ts[k-1]>(nap?390:300))fails.push(`${tag} Day ${i+1}「${di.nm}」中間空了 ${((ts[k]-ts[k-1])/60).toFixed(1)} 小時`);if(card.querySelectorAll('.slot h3').length<2)fails.push(`${tag} Day ${i+1}「${di.nm}」整天只有一格`)}
   const tx=card.textContent;
   if(di.k==='arrive'&&info.aw&&!tx.includes(info.aw.slice(0,6)))fails.push(`${tag} 抵達日應該有「${info.aw}」但畫面沒有`);
   if(di.k==='leave'&&info.dw&&!tx.includes(info.dw.slice(0,6)))fails.push(`${tag} 回家日應該有「${info.dw}」但畫面沒有`)}
  // ④ 半天景點勾到排不下時，抵達日／回家日要被用到
  const pk=JSON.parse(E(`(()=>{const p=wishPack();return JSON.stringify({ok:p.ok,n:wishItemsOf(S.must||[]).length,mid:p.mid,arr:!!p.arr,dep:!!p.dep,g:p.groups.length})})()`));
  if(pk.ok&&pk.g>pk.mid)fails.push(`${tag} 併完還有 ${pk.g} 組，超過可排的 ${pk.mid} 天`);
 }
 dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,+process.env.SHOW||40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
