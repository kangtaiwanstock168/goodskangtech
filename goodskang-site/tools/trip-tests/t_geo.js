// 地理順序測試：同一區的日子必須連在一起（除非休館日把它們拆開）。每城市 × 身分 × 勾選組合
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');let n=0,fails=[];
for(const city of CITIES)for(const who of ['solo','family']){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;const c=s=>{const e=d.querySelector(s);if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector('[data-cal="2027-01-13"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-13"]');c('[data-cal="2027-01-18"]');c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');d.querySelectorAll('[data-budget]')[1].click();
 const E=dom.window.__E;c('[data-wmore]');const keys=[...d.querySelectorAll('[data-wish]')].map(x=>x.dataset.wish).filter(Boolean);
 const combos=[[]];for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++)for(let k=j+1;k<keys.length;k++)if((i*7+j*3+k)%(+process.env.STEP||4)===0)combos.push([keys[i],keys[j],keys[k]]);
 let cur=[];
 for(const cb of combos){for(const k of cur)c(`[data-wish="${k}"]`);for(const k of cb){c('[data-wmore]');c(`[data-wish="${k}"]`)}cur=cb;n++;
  const r=JSON.parse(E(`JSON.stringify(plan.days.filter(d=>d.p).map((d,i)=>{const G=(typeof GEO!=='undefined'&&GEO[S.city])||{};return [d.p.id,G[d.p.id]||d.p.area,(()=>{try{const iso=addDays(S.date,plan.days.indexOf(d));return 0}catch(e){return 0}})()]}))`));
  const reg=r.map(x=>x[1]),seen={};let split=null;reg.forEach((x,i)=>{if(i&&reg[i-1]===x)return;if(seen[x])split=x;seen[x]=1});
  if(split){ // 允許：把它們排在一起一定會撞休館日（用 warn 檢查太複雜，這裡直接報出來人工看）
   fails.push(`${city}/${who} 勾 ${cb.join('+')||'（預設）'}：${r.map(x=>x[0]+'['+x[1]+']').join(' → ')}，「${split}」被拆開`)}}
 dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,+process.env.SHOW||30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
