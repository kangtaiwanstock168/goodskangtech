// 帶小小孩（0–2＋3–5）測試：①系統推薦天的清單名稱、分頁、主圖、評論重點只能講卡片上有排的格子 ②同一天不能有兩格午餐、15:00 那格不能是午餐 ③郊外一日遊不排固定午睡：不能出現「回飯店睡」、兩個景點中間不能空 3 小時以上、午睡要排在交通那一格
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山').split(',');
let n=0;const fails=[];const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const tok=t=>String(t).replace(/[（）()]/g,' ').split(/[＋、・：:，,\s\/或]+/).map(x=>x.replace(/^(午餐|晚餐|早餐|先去|搭|逛)/,'')).filter(x=>x.length>=2&&!/^(週|晚上|傍晚|下午|上午)/.test(x));
(async()=>{
for(const city of CITIES)for(const [d1,d2] of [['2027-01-18','2027-01-22'],['2027-01-13','2027-01-18']]){
 const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/'});const d=dom.window.document;dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click()};
 c(`[data-city="${city}"]`);for(let k=0;k<3&&!d.querySelector(`[data-cal="${d1}"]`);k++)c('[data-calnav="1"]');c(`[data-cal="${d1}"]`);c(`[data-cal="${d2}"]`);c('[data-from="TPE"]');c('#goBtn');c('[data-who="family"]');c('[data-kid="0"][data-age="baby"]');c('[data-kid="1"][data-age="small"]');c('#goBtn2');c(d.querySelectorAll('[data-budget]')[1]);const E=dom.window.__E;await tick();
 const check=async(what)=>{n++;const tabs=d.querySelectorAll('.tabs [data-day]').length;const list=[...d.querySelectorAll('.autod span')].map(x=>T(x).replace('換一個 ›','').trim());
  for(let i=0;i<tabs;i++){const info=JSON.parse(E(`JSON.stringify((()=>{const p=plan.days[${i}].p;if(!p)return null;return {id:p.id,name:p.name,park:!!p.park,parts:!!p.parts,auto:isAutoDay(plan.days[${i}]),out:isOut(p),ride:outRide(p),spots:p.spots.map(s=>s[0])}})())`));if(!info)continue;
   const tab=d.querySelectorAll('.tabs [data-day]')[i];tab.click();await tick();const tabTxt=T(d.querySelectorAll('.tabs [data-day]')[i].querySelector('small'));const card=d.querySelector('.card.day');const tag=`${city}/${d1.slice(5)}/${what} Day ${i+1}「${info.name}」`;
   const slots=[...card.querySelectorAll('.slot')].map(s=>({t:T(s.querySelector('.time')),h:T(s.querySelector('h3')),all:T(s)}));const hs=slots.map(s=>s.h);
   // ② 午餐
   const lunch=slots.filter(s=>/(^|[^早])午餐/.test(s.h));if(lunch.length>1)fails.push(`${tag} 同一天有 ${lunch.length} 格午餐（${lunch.map(s=>s.t+' '+s.h).join('、')}）`);
   for(const s of slots)if(s.t==='15:00'&&/^午餐/.test(s.h))fails.push(`${tag} 15:00 那格是「${s.h}」`);
   // ③ 郊外一日遊
   if(!info.park&&!info.parts&&!['umeda','ikebukuro','disney','disneysea','puroland','railway'].includes(info.id)&&(['otaru','dazaifu','takino','tosu','marine'].includes(info.id)||/一日/.test(info.name))&&!info.out)fails.push(`${tag} 是郊外一日遊，卻沒有照郊外日排（跟住哪裡無關，應該看景點本身）`);
   if(info.out){if(!slots.some(s=>/(^|[^早])午餐/.test(s.h)))fails.push(`${tag} 郊外一日遊沒有排午餐`);if((info.ride>=90||/一日團/.test(info.name))&&!/^搭|新幹線到|特急到/.test(hs[0]||''))fails.push(`${tag} 離住宿 ${info.ride} 分鐘，第一格卻不是去程交通（${hs[0]}）`);if(/一日團/.test(info.name)&&slots.some(s=>/回程/.test(s.h)&&/^\d\d:\d\d$/.test(s.t)&&+s.t.slice(0,2)<15))fails.push(`${tag} 一日團的回程寫成 ${slots.find(s=>/回程/.test(s.h)).t}`);
   }
   if(info.out){if(/回飯店睡/.test(T(card)))fails.push(`${tag} 郊外一日遊還寫「回飯店睡」`);if(hs.some(h=>/午餐＋午睡/.test(h)))fails.push(`${tag} 郊外一日遊還有固定的午餐＋午睡格`);
    const tm=slots.map(s=>{const m=/^(\d\d):(\d\d)$/.exec(s.t);return m?+m[1]*60+ +m[2]:null});for(let k=1;k<slots.length;k++){if(tm[k]==null||tm[k-1]==null)continue;if(tm[k]-tm[k-1]>=180&&!/^搭|新幹線|特急/.test(slots[k-1].h))fails.push(`${tag} 「${slots[k-1].h}」和「${slots[k].h}」中間空了 ${Math.round((tm[k]-tm[k-1])/60*10)/10} 小時`)}
    if(!slots.some(s=>/睡/.test(s.h)&&/搭|回|車|巴士/.test(s.h)))fails.push(`${tag} 郊外一日遊沒有把午睡排在交通那一格`)}
   {const h2x=T(card.querySelector('h2'));if((h2x.match(/（/g)||[]).length!==(h2x.match(/）/g)||[]).length)fails.push(`${tag} 卡片標題「${h2x}」括號沒有成對`);const li0=list.find(x=>x.startsWith(`Day ${i+1}：`));if(li0&&(li0.match(/（/g)||[]).length!==(li0.match(/）/g)||[]).length)fails.push(`${tag} 清單「${li0}」括號沒有成對`);
    const af=d.querySelector(`[data-autofee="${i}"]`);if(af&&!T(af).includes(`系統幫你排了${h2x.replace(/一整天/,'')}：`))fails.push(`${tag} 明細提醒的名稱跟卡片標題「${h2x}」不一樣（${T(af).slice(0,40)}）`);
    if(!info.park&&!info.parts){const tk2=t=>String(t).replace(/[（）()]/g,' ').split(/[＋、・：:，,\s\/或]+/).filter(x=>x.length>=2);const nameParts=/（[^）]*＋[^）]*）/.test(info.name)?[info.name]:info.name.split('＋');for(const part of nameParts.slice(1)){const A=tk2(part),B=hs.flatMap(tk2);if(A.some(x=>B.some(y=>x===y||(x.length>=3&&y.includes(x))))&&!h2x.includes(part))fails.push(`${tag} 卡片上有排「${part}」，標題和清單卻把它砍掉了（${h2x}）`)}}}
   // ① 被拿掉的景點不能出現在清單名稱、分頁、主圖、評論重點
   if(info.auto&&!info.park&&!info.parts){const h2=T(card.querySelector('h2'));const li=list.find(x=>x.startsWith(`Day ${i+1}：`));if(li&&li.replace(`Day ${i+1}：`,'').trim()!==h2.replace(/一整天/,'').trim())fails.push(`${tag} 清單寫「${li}」，卡片標題是「${h2}」`);
    const sd=card.querySelector('.slots[data-drop]');const drop=sd&&sd.dataset.drop?sd.dataset.drop.split('|'):[],shn=sd&&sd.dataset.shown?sd.dataset.shown.split('|'):hs;const KS=[...hs,...shn].flatMap(tok),KD=drop.flatMap(tok).filter(k=>!KS.some(s=>s.includes(k)||k.includes(s)));
    for(const t of info.spots){if(!hs.includes(t)&&!shn.includes(t)&&!drop.includes(t)&&!(/(^|[^早])午餐/.test(t)&&!/＋/.test(t))&&!/^(晚餐|早餐|晚上|傍晚)/.test(t)&&!/回|下山/.test(t))fails.push(`${tag} 「${t}」沒排在卡片上，也沒被記成拿掉的景點`)}
    if(drop.length){const hit=(part,list)=>{const A=tok(part).map(x=>x.replace(/一日遊|一日團|一日|一整天/,'')).filter(x=>x.length>=2),B=list.flatMap(tok);return A.some(x=>B.some(y=>x.includes(y)||y.includes(x)))};{const ps=/（[^）]*＋[^）]*）/.test(h2)?[h2]:h2.split('＋'),bad=ps.filter(part=>hit(part,drop)&&!hit(part,[...hs,...shn]));if(bad.length&&bad.length<ps.length)fails.push(`${tag} 標題的「${bad.join('、')}」是被拿掉的景點`);const ts=tabTxt.split('・✓')[0].split(/[・＋]/).filter(Boolean),tb=ts.filter(part=>hit(part,drop)&&!hit(part,[...hs,...shn]));if(tb.length&&tb.length<ts.length)fails.push(`${tag} 分頁的「${tb.join('、')}」是被拿掉的景點`);const sub=T(card.querySelector('.area')).split(/・(整天在同一區|郊外一日遊)/)[0];const ss=sub.split(/[・＋]/).filter(Boolean),sb=ss.filter(part=>hit(part,drop)&&!hit(part,[...hs,...shn]));if(sb.length&&sb.length<ss.length)fails.push(`${tag} 標題下面那行的「${sb.join('、')}」是被拿掉的景點`);if(sub!==tabTxt.split('・✓')[0])fails.push(`${tag} 標題下面寫「${sub}」，分頁寫「${tabTxt.split('・✓')[0]}」`)}for(const k of KD){for(const v of card.querySelectorAll('.voice li')){const vt=T(v);if(vt.includes(k)&&!KS.some(s=>vt.includes(s)))fails.push(`${tag} 卡片沒排「${k}」，「去過的人怎麼說」還在講（${vt.slice(0,30)}）`)}}
     const im=card.querySelector('.dayimg');if(im&&!/^S\|/.test(im.dataset.wk||''))fails.push(`${tag} 有景點被拿掉，主圖卻還是整天的圖（${im.dataset.wk}）`);if(im&&/^S\|/.test(im.dataset.wk)&&drop.includes(im.dataset.wk.slice(2)))fails.push(`${tag} 主圖是卡片上沒排的「${im.dataset.wk.slice(2)}」`);
     const vk=JSON.parse(E(`JSON.stringify((()=>{try{const V=voiceOf(${JSON.stringify(info.id)});return V&&V.k||''}catch(e){return ''}})())`));if(vk&&!hs.some(h=>h.includes(vk))&&card.querySelector('.voice li'))fails.push(`${tag} 評論重點是講「${vk}」的，卡片沒排這一格卻還顯示`)}}
  }};
 await check('預設');
 for(let r=0;r<36;r++){const sw=[...d.querySelectorAll('[data-swap]')];if(!sw.length)break;sw[r%sw.length].click();await tick();await check(`換一個第 ${r+1} 次`)}
 c('[data-wmore]');const keys=JSON.parse(E('JSON.stringify(WISH[S.city].map(w=>w[0]))'));let cur='';for(const k of keys){if(cur)c(`[data-wish="${cur}"]`);c('[data-wmore]');c(`[data-wish="${k}"]`);cur=k;await tick();await check(`勾 ${k}`)}
 if(city==='釜山'){for(const n2 of [1,2,3,4,5,6]){const r=JSON.parse(E(`JSON.stringify((()=>{S.who=${n2===1?"'solo'":"'friends'"};S.adults=${n2};S.kids=[];S.must=[];build();const p=(POOL.adult||[]).find(x=>x.id==='haeundae');const f=itemFee(p);const w=(WISH[S.city]||[]).find(x=>x[3]==='haeundae'||x[2]==='haeundae');S.must=[w[0]];build();const t=(plan.est.tix.list.find(x=>x[2]==='haeundae')||[])[6];return {note:f&&f[4],p:f&&f[1],t}})())`));n++;const m=/約 NT\$\s?([\d,]+)/.exec(r.note||'');const nv=m?+m[1].replace(/,/g,''):-1;if(nv!==r.t)fails.push(`釜山 ${n2} 人：膠囊列車勾之前提醒 ${nv}，勾之後算 ${r.t}`)}}
 dom.window.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails.map(f=>f.replace(/換一個第 \d+ 次|預設|勾 \w+/,'…')))].slice(0,40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
})();
