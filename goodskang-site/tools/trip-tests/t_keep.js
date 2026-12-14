// 回歸測試（12/3 14:38 那 8 項固定守住）：道頓堀／黑門市場不重複、大人行程不出現樂高探索中心、併天要有說明、有系統推薦和「換一個」、沖繩北谷和恩納不算同一區、省錢住宿單價對得上、預算標籤一致、獨旅門票不列兒童票。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
(async()=>{
for(const city of CITIES)for(const who of ['solo','friends','family'])for(const tier of [0,1]){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-17"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
 const bl=T(d.querySelectorAll('[data-budget]')[tier]).match(/約 ([\d.]+) 萬/);c(d.querySelectorAll('[data-budget]')[tier]);const E=dom.window.__E;await tick();
 const W=JSON.parse(E('JSON.stringify(WISH[S.city])'));const keys=W.map(w=>w[0]).filter(k=>!/lego/.test(k));
 const sets=[[],keys.slice(0,3),keys.slice(3,7)];let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of set){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=JSON.parse(E('JSON.stringify(S.must||[])'));n++;await tick();
  const tag=`${city}/${who}/${tier?'舒服':'省錢'}/勾${cur.join('+')||'（預設）'}`;
  const tabs=d.querySelectorAll('.tabs [data-day]').length;const days=[];let merged=false,auto=0;
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');days.push({h:[...card.querySelectorAll('.slot h3')].map(T),fee:[...card.querySelectorAll('.fee')].map(T).join(' '),txt:T(card)});if(E(`!!(plan.days[${i}].p&&plan.days[${i}].p.merged)`))merged=true;if(E(`isAutoDay(plan.days[${i}])`))auto++}
  // 1 道頓堀、黑門市場不重複
  for(const k of ['道頓堀','黑門市場']){const hit=days.map((x,i)=>x.h.some(h=>h.includes(k))?i+1:0).filter(Boolean);if(hit.length>1)fails.push(`${tag}「${k}」同時出現在 Day ${hit.join('、')}`)}
  // 2 大人行程不出現樂高探索中心
  if(who!=='family')days.forEach((x,i)=>{if(x.h.some(h=>/樂高/.test(h)))fails.push(`${tag} Day ${i+1} 大人行程出現樂高`)});
  // 3 併天要有說明
  c('[data-wmore]');const wc=T([...d.querySelectorAll('h2')].find(h=>/一定要去/.test(h.textContent)).parentElement);
  if(merged&&!(/怎麼排進去的/.test(wc)&&/離得近（/.test(wc)))fails.push(`${tag} 有併天，必去區沒有「怎麼排進去的」說明`);
  // 4 系統推薦和換一個
  if(auto>0){if(!/系統推薦/.test(wc))fails.push(`${tag} 有 ${auto} 天是系統排的，卻沒有標「系統推薦」`);const sw=d.querySelector('[data-swap]');if(!sw)fails.push(`${tag} 系統推薦的天沒有「換一個」`);else if(!cur.length&&set===sets[0]){const before=E('JSON.stringify(plan.days.map(x=>x.p&&x.p.id))');sw.click();await tick();const after=E('JSON.stringify(plan.days.map(x=>x.p&&x.p.id))');if(before===after)fails.push(`${tag} 按了「換一個」行程沒有變`)}}
  // 6 住宿單價對得上
  const est=JSON.parse(E('JSON.stringify({roomP:plan.est.roomP,hotel:plan.est.hotel,rooms:plan.est.rooms,nights:S.days-1,budget:S.budget,total:plan.est.total})'));
  const det=T([...d.querySelectorAll('details')].find(x=>/這個數字怎麼算/.test(x.textContent)));const rp=Math.round(est.roomP).toLocaleString('en-US');
  if(!det.replace(/NT\$ /g,'NT$').includes('NT$'+rp))fails.push(`${tag} 明細沒有寫住宿單價 ${rp}`);
  // 7 預算標籤一致、進位
  if(est.budget%5000)fails.push(`${tag} 預算 ${est.budget} 不是 5 千的倍數`);
  // 8 獨旅門票不列兒童票
  if(who==='solo')days.forEach((x,i)=>{const m=/兒童|小孩|幼兒|小學生|\d+\s*～\s*1[0-4]\s*歲/.exec(x.fee);if(m)fails.push(`${tag} Day ${i+1} 門票列了兒童票「${x.fee.slice(Math.max(0,m.index-12),m.index+14)}」`)});
 }
 // 5 沖繩：北谷（美國村）和恩納（萬座毛）不算同一區
 if(city==='沖繩'){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of ['american','manzamo']){c('[data-wmore]');c(`[data-wish="${k}"]`)}await tick();const di=+E(`plan.days.findIndex(x=>x.p&&x.p.ids&&x.p.ids.includes('american')&&x.p.ids.includes('manzamo'))`);if(di>=0){d.querySelectorAll('.tabs [data-day]')[di].click();await tick();const sub=T(d.querySelector('.card.day .dayhead'));if(/整天在同一區/.test(sub)||!/兩區之間/.test(sub))fails.push(`沖繩/${who} 美國村（北谷）和萬座毛（恩納）排同一天，標題卻寫成同一區：「${sub.slice(0,60)}」`)}}
 dom.window.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
