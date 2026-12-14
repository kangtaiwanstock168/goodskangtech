// 一致性測試：每個城市 × 身分 × 天數，逐一勾必去景點，卡片上寫的要跟實際行程表一致
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'').split(',').filter(Boolean);
const WHO=['solo','friends','family'],D1='2027-01-13';
const add=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
let combos=0,checks=0;const fails=[],skipped=[];
function load(city,who,n){
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://x.test/'}).window,d=w.document;w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
 const errs=[];w.addEventListener('error',e=>errs.push(e.message));
 const c=s=>{const el=typeof s==='string'?d.querySelector(s):s;if(!el)throw new Error('missing '+s);el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}))};
 const d2=add(D1,n-1);
 c(`[data-city="${city}"]`);for(let i=0;i<14&&!d.querySelector(`[data-cal="${D1}"]`);i++)c('[data-calnav="1"]');c(`[data-cal="${D1}"]`);for(let i=0;i<3&&!d.querySelector(`[data-cal="${d2}"]`);i++)c('[data-calnav="1"]');c(`[data-cal="${d2}"]`);
 c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);
 return {w,d,c,errs};
}
const T=el=>el?el.textContent.replace(/\s+/g,' ').trim():'';
function state(L,key){ // 卡片文字 vs 行程表
 const {w,d,c}=L;const btn=d.querySelector(`[data-wish="${key}"]`);if(!btn)return null;
 const small=T(btn.querySelector('small'));const on=btn.getAttribute('aria-pressed')==='true';
 const m=/Day (\d+)/.exec(small);const side=/順路/.test(small);const says=m&&!side?+m[1]:(/天數不夠/.test(small)?0:side?-2:-1);const sideDay=side&&m?+m[1]:0;
 return {small,on,says,sideDay};
}
function dayTexts(L){const {d,w}=L;const tabs=d.querySelectorAll('.tabs [data-day]');const out=[];for(let i=0;i<tabs.length;i++){d.querySelectorAll('.tabs [data-day]')[i].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const el=d.querySelector('.card.day');out.push({t:T(el),h:[...el.querySelectorAll('h3')].map(T).join(' ｜ ')})}return out}
const cities=CITIES.length?CITIES:(()=>{const w=new JSDOM(src,{runScripts:'dangerously',url:'https://x.test/'}).window;return [...w.document.querySelectorAll('[data-city]')].map(x=>x.dataset.city)})();
const WF=(process.env.WHOS||'').split(',').filter(Boolean),NF=(process.env.NS||'').split(',').filter(Boolean).map(Number);
for(const city of cities)for(const who of WHO)for(let n=3;n<=8;n++){if(WF.length&&!WF.includes(who))continue;if(NF.length&&!NF.includes(n))continue;
 let L;try{L=load(city,who,n)}catch(e){skipped.push(`${city}/${who}/${n}天 ${e.message}`);continue}
 combos++;const E=L.w.__E;{const wm=L.d.querySelector('[data-wmore]');if(wm)L.c(wm)}const keys=[...L.d.querySelectorAll('[data-wish]')].map(x=>x.dataset.wish).filter(Boolean);
 const mid=Math.max(1,n-2);const tag=`${city}/${who}/${n}天`;
 const check=(sel)=>{ // sel: 目前勾的 keys
  const idsA=E('plan.days.map(d=>d.p?(d.p.ids||[d.p.id]):[])');const ids={indexOf:id=>E(`dayOfId(${JSON.stringify(id)})`)};const names=E('plan.days.map(d=>d.p?d.p.name:null)');const fam=E('plan.fam');const W=E('WISH[S.city]||[]');
  const texts=dayTexts(L);
  for(const k of sel){const st=state(L,k);checks++;if(!st||!st.on){fails.push(`${tag} 勾了「${k}」但卡片沒有變成已勾`);continue}
   const wrow=W.find(x=>String(x[0])===String(k));if(!wrow){fails.push(`${tag} 找不到必去項目資料 ${k}`);continue}const id=fam?wrow[2]:wrow[3];const real=ids.indexOf(id);
   if(real>=0&&st.says!==real+1)fails.push(`${tag}「${wrow[1]}」實際排在 Day ${real+1}，卡片寫「${st.small}」`);
   const lk=String(wrow[1]).split(/[・、＋\/（）()]/).map(x=>x.trim()).filter(x=>x.length>=2);
   if(real<0&&st.says>0)fails.push(`${tag}「${wrow[1]}」行程表裡沒有，卡片寫「${st.small}」`);
   if(real<0&&st.says===0){const di=texts.findIndex(x=>lk.some(k=>x.h.includes(k)));if(di>=0)fails.push(`${tag}「${wrow[1]}」卡片寫天數不夠，但 Day ${di+1} 的行程標題裡有它（${texts[di].h.slice(0,60)}）`)}
   if(real<0&&st.says===-2){const x=texts[st.sideDay-1];if(!x||!lk.some(k=>x.h.includes(k)))fails.push(`${tag}「${wrow[1]}」卡片寫「${st.small}」，但那天標題找不到它`)}
   if(real<0&&st.says===-1)fails.push(`${tag}「${wrow[1]}」卡片文字看不懂：「${st.small}」`);
   if(real>=0&&names[real]&&!texts[real].t.includes(names[real].split('＋')[0].slice(0,4)))fails.push(`${tag}「${wrow[1]}」說在 Day ${real+1}，但那天畫面找不到「${names[real]}」`);
   if(real<0)fails.push(`${tag}「${wrow[1]}」已經勾上，行程表裡卻沒有它`);
  }
  if(L.errs.length)fails.push(`${tag} 執行錯誤 ${L.errs[0]}`);
 };
 for(const k of keys){L.c(`[data-wish="${k}"]`);check([k]);L.c(`[data-wish="${k}"]`)}          // 一次勾一個
 const multi=keys.slice(0,Math.min(mid,keys.length));if(multi.length>1){for(const k of multi)L.c(`[data-wish="${k}"]`);check(multi);for(const k of multi)L.c(`[data-wish="${k}"]`)}  // 勾到剛好排滿
 const multi2=keys.slice(-Math.min(mid,keys.length));if(multi2.length>1&&keys.length>mid){for(const k of multi2)L.c(`[data-wish="${k}"]`);check(multi2)}
 {const cur=[...L.d.querySelectorAll('[data-wish][aria-pressed="true"]')].map(x=>x.dataset.wish).filter(Boolean);for(const k of cur)L.c(`[data-wish="${k}"]`);const all=keys.slice(0,mid+3);for(const k of all){L.c(`[data-wish="${k}"]`);const b=L.d.querySelector(`[data-wish="${k}"]`);if(b&&b.getAttribute('aria-pressed')!=='true'){const ov=L.d.querySelector('.stylebar .warn');if(!ov||!/排不下/.test(ov.textContent)||!/多玩 \d+ 天/.test(ov.textContent))fails.push(`${tag} 點了排不下的景點，卻沒有寫清楚哪一個排不下、多玩幾天就排得下`)}}
  const on=[...L.d.querySelectorAll('[data-wish][aria-pressed="true"]')].map(x=>x.dataset.wish).filter(Boolean);checks++;
  const st2=JSON.parse(E('JSON.stringify({must:(S.must||[]).length,days:plan.days.length,want:S.days,cap:paceCap(),merged:plan.days.filter(d=>d.p&&d.p.ids).map(d=>d.p.ids.map(id=>halfG(id)))})'));
  if(st2.must!==on.length)fails.push(`${tag} 畫面勾了 ${on.length} 個，資料裡是 ${st2.must} 個`);
  if(st2.days!==st2.want)fails.push(`${tag} 行程天數 ${st2.days} ≠ 選的 ${st2.want} 天`);
  {const hrs=JSON.parse(E('JSON.stringify(plan.days.filter(d=>d.p&&d.p.parts).map(d=>[Math.round(dayHours(d.p.parts)*10)/10,paceHours()]))'));for(const [h,c] of hrs)if(h>c)fails.push(`${tag} 併在同一天的景點要 ${h} 小時，超過上限 ${c} 小時`);const nt=(L.d.querySelector('.stylebar').textContent);if(st2.merged.length&&!/離得近（/.test(nt))fails.push(`${tag} 有景點被併在同一天，必去區卻沒有說明`)}
  for(const g of st2.merged){if(g.length>st2.cap)fails.push(`${tag} 同一天排了 ${g.length} 個景點，超過上限 ${st2.cap}`);if(!g[0]||!g.every(x=>x===g[0]))fails.push(`${tag} 不同區的景點被排在同一天：${g.join('／')}`)}
  if(/天數不夠/.test(L.d.querySelector('.stylebar').textContent))fails.push(`${tag} 卡片還出現「天數不夠」`);
  check(on)}
 L.w.close();
}
console.log(JSON.stringify({combos,checks,fails:fails.length,skipped:skipped.length}));
[...new Set(fails)].slice(0,+process.env.SHOW||40).forEach(f=>console.log('FAIL',f));skipped.slice(0,10).forEach(s=>console.log('SKIP',s));
process.exit(fails.length?1:0);
