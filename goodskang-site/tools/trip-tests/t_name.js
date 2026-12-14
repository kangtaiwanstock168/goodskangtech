// 名稱一致測試：勾的必去，名字（用「・」分開的每一段）都要出現在它被排到那天的時間軸標題上；排不進去的，卡片要寫「沒排進去」。另外每天的大標題要對得上當天實際排的項目。
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const norm=s=>String(s).replace(/[\s　（）()]/g,'').replace(/兒童|親子|小孩/g,'').toLowerCase();
(async()=>{
for(const city of CITIES)for(const who of ['solo','family'])for(const pace of ['easy','tight']){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-17"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
 c(d.querySelectorAll('[data-budget]')[1]);const E=dom.window.__E;E(`S.pace='${pace}';GEN()`);await tick();
 c('[data-wmore]');const W=JSON.parse(E('JSON.stringify(WISH[S.city])'));const keys=W.map(w=>w[0]);
 const sets=pace==='easy'?[...keys.map(k=>[k]),keys.slice(0,3),keys.slice(-3),keys.slice(0,5)]:[keys.slice(0,4),keys.slice(-4),keys.slice(2,7),keys.slice(0,6)];
 let cur=[];
 for(const set of sets){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of set){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=JSON.parse(E('JSON.stringify(S.must||[])'));n++;await tick();
  const tag=`${city}/${who}/${pace}/勾${cur.join('+')}`;
  const tabs=d.querySelectorAll('.tabs [data-day]').length;const dayT=[];
  for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].click();await tick();const card=d.querySelector('.card.day');dayT.push({chips:[...card.querySelectorAll('.wtag')].map(x=>x.textContent.replace('✓ 你勾的：','').trim()),merged:E(`!!(plan.days[${i}].p&&plan.days[${i}].p.merged)`),h:[...card.querySelectorAll('.slot h3')].map(x=>norm(x.textContent)),head:(card.querySelector('.dayhead h2')||{textContent:''}).textContent.trim(),kind:E(`plan.days[${i}].kind`)})}
  c('[data-wmore]');
  const fam=who==='family';
  for(const k of cur){const w=W.find(x=>x[0]===k);const el=d.querySelector(`[data-wish="${k}"]`);const ct=el?el.textContent:'';if(/沒排進去/.test(ct))continue;
   const id=fam?w[2]:w[3];const day=+E(`dayOfId('${id}')`);if(day<0){fails.push(`${tag} 勾了「${w[1]}」沒排到任何一天，卡片也沒寫「沒排進去」`);continue}
   if(!ct.includes('Day '+(day+1)))fails.push(`${tag}「${w[1]}」卡片寫的天數跟實際排的 Day ${day+1} 不一樣（${ct.replace(/\s+/g,' ').slice(-24)}）`);
   if(!dayT[day].chips.includes(w[1]))fails.push(`${tag} 勾了「${w[1]}」，Day ${day+1} 的時間軸上沒有用同一個名字標出來`);
   // 這個景點自己的格子裡，名字對得上勾選名稱的，都要留在時間軸上
   const need=JSON.parse(E(`JSON.stringify((()=>{const P=(S.who==='family'?POOL.family:POOL.adult).find(p=>p.id==='${id}');const D=plan.days[${day}].p;return ((plan.small&&D&&D.merged)?wishTagged(P):(wishKeep(P)||[])).map(s=>s[0]).filter(t=>!(plan.small&&/^(午餐|晚餐|早餐|晚上|傍晚)/.test(t))&&!/^搭|^先去|^按預約|^開園/.test(t))})())`));
   const later=JSON.parse(E(`JSON.stringify((window.__later||{})[${day}]||[])`));for(const t of need){if(later.includes(t))continue;const q=norm(t);if(!dayT[day].h.some(h=>h.includes(q)||q.includes(h)||h.includes(q.replace(/^午餐[：:]/,''))))fails.push(`${tag} 勾了「${w[1]}」，它的「${t}」沒出現在 Day ${day+1}`)}}
  // 併在同一天的日子：大標題的每一段都要是當天某個勾選標記或某一格
  dayT.forEach((x,i)=>{if(x.kind!=='play'||x.merged)return;x.head.split('＋').forEach((seg,ix)=>{if(!ix)return;const q=norm(seg.replace(/一整天/,'').replace(/[（）()]/g,''));if(q.length<2)return;const subq=(a,h)=>{if(a.length<3)return false;let ii=0;for(const ch of h){if(ch===a[ii])ii++;if(ii===a.length)return true}return false};if(!x.h.some(h=>h.includes(q.slice(0,2))||q.includes(h.slice(0,2))||subq(q,h)))fails.push(`${tag} Day ${i+1} 標題寫「${seg}」，當天時間軸沒有`)})});
  dayT.forEach((x,i)=>{if(x.kind!=='play'||!x.merged)return;for(const seg of x.head.split('＋')){const q=norm(seg);if(!x.chips.some(c=>norm(c)===q)&&!x.h.some(h=>h.includes(q.slice(0,3))))fails.push(`${tag} Day ${i+1} 標題寫「${seg}」，當天時間軸沒有`)}});
 }
 dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,+process.env.SHOW||40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
