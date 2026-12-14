// 2.0 第二批測試（2026/12/8）：①6–12 歲加「6–11 歲／12 歲」：12 歲迪士尼學生票（12～17 歲）、環球成人票，總價跟著變；年齡細分移到結果頁（2026-12-14）
// ②(8) 星宇×雄獅機票快訊：9 場（R2-05，2026-12-09：買一送一 5 場＋NT$2,888 一口價 4 場）、兩種機制分開、已結束要標、條件、日曆提醒、連結固定雄獅活動頁 ③(9) 首頁範例（AI 建議＋免責、不准阿康實測、熊貓已歸還）與心得牆（空狀態、投稿只複製不公開）
const {JSDOM}=require('jsdom');const fs=require('fs');
const raw=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8');const src=raw.replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const CITIES=(process.env.CITIES||'東京,大阪,京都,福岡,熊本,沖繩,北海道,名古屋,首爾,釜山,宮古島,吉隆坡').split(',');
let n=0;const fails=[];const ok=(c,m)=>{n++;if(!c)fails.push(m)};const tick=()=>new Promise(r=>setTimeout(r,0));const T=e=>e?e.textContent.replace(/\s+/g,' ').trim():'';
const LION='https://event.liontravel.com/zh-tw/starlux-airlines/activity';
function mk(opt={}){const dom=new JSDOM(src,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://goodskang.tw/trip/?v=q',beforeParse(w){w.matchMedia=q=>({matches:false,media:q,addEventListener(){},removeEventListener(){}});if(opt.now){const t=opt.now;w.Date.now=()=>t}if(opt.store)for(const [k,v] of Object.entries(opt.store))w.localStorage.setItem(k,v)}});dom.window.Element.prototype.scrollIntoView=()=>{};dom.window.scrollTo=()=>{};return dom}
async function plan(dom,city,kid1,k12,wish){const d=dom.window.document;const c=s=>{const e=typeof s==='string'?d.querySelector(s):s;if(e)e.click();return !!e};
 c(`[data-city="${city}"]`);await tick();for(let k=0;k<4&&!d.querySelector('[data-cal="2027-01-18"]');k++)c('[data-calnav="1"]');c('[data-cal="2027-01-18"]');c('[data-cal="2027-01-22"]');c('[data-from="TPE"]');c('#goBtn');await tick();
 c('[data-who="family"]');c('[data-kid="0"][data-age="baby"]');c(`[data-kid="1"][data-age="${kid1}"]`);const wizSel={k12:!!d.querySelector('[data-kid12="1"]'),k45:!!d.querySelector('[data-kid45="1"]')};c('#goBtn2');await tick();c('#goBtn');await tick();c(d.querySelectorAll('[data-budget]')[1]);await tick();const sel={k12:!!d.querySelector('[data-kid12="1"]'),k45:!!d.querySelector('[data-kid45="1"]'),wiz:wizSel};if(k12){c(`[data-kid12="1"][data-v="${k12}"]`);await tick()}
 if(wish){c('[data-wfold="1"]');c('[data-wmore]');c(`[data-wish="${wish}"]`);await tick()}return {d,c,sel}}
const tpe=(y,m,dd,h,mi)=>Date.UTC(y,m-1,dd,h-8,mi);
(async()=>{
// ===== ① 12 歲 =====
for(const [city,wish,kind] of [['東京','', 'disney'],['大阪','usj','usj']]){const res={};for(const k of [0,6,12]){const dom=mk();const {d,sel}=await plan(dom,city,'big',k,wish);const E=dom.window.__E;
  const L=JSON.parse(E('JSON.stringify(wishTickets().list.map(x=>[x[2],x[1],x[3]]))'));const ids=kind==='disney'?['disney','disneyland','disneysea']:['usj'];const row=L.find(x=>ids.includes(x[0]));
  const D=E('DATEFEE[S.city]');const rt=E('window.__feeIso=parkIso(S.city);(FEE[S.city]||[]).find(r=>DATEFEE[S.city].re.test(r[1]))[1]');
  res[k]={total:E('plan.est.total'),kid:row?row[2][1]:null,adult:row?row[1]:null,txt:T(d.querySelector('#passCard')),rt,sel,y12:(rt.match(/12～17 歲 ¥([\d,]+)/)||[])[1],yA:(rt.match(/12 歲以上 ¥([\d,]+)/)||[])[1],yK:(rt.match(/4～11 歲 ¥([\d,]+)/)||[])[1],tw:v=>v};
  res[k].tw12=res[k].y12?E(`feeAdultTW('¥${res[k].y12}')`):null;res[k].twA=res[k].yA?E(`feeAdultTW('¥${res[k].yA}')`):null;res[k].twK=E(`feeAdultTW('¥${res[k].yK}')`);dom.window.close()}
 const a=res[0],b=res[6],c=res[12];const tag=city;
 ok(a.sel.k12&&!a.sel.k45&&!a.sel.wiz.k12&&!a.sel.wiz.k45,`${tag} 6–11 歲／12 歲細分應該在結果頁門票區，精靈只問一層`);
 ok(a.kid&&a.kid[0]==='big'&&a.kid[1]===a.twK,`${tag} 沒選時 6–12 歲應該照 4～11 歲兒童票 NT$${a.twK}（現在 ${a.kid&&a.kid[1]}）`);
 ok(b.kid[1]===b.twK&&b.total===a.total,`${tag} 選 6–11 歲應該跟沒選一樣是兒童票`);
 if(kind==='disney'){ok(!!c.y12,'東京 迪士尼票價文字找不到 12～17 歲');ok(c.kid[1]===c.tw12,`東京 12 歲應該照迪士尼學生票（12～17 歲）NT$${c.tw12}，現在 ${c.kid[1]}`);ok(c.kid[1]!==c.adult,'東京 12 歲不該照 18 歲以上全票');
  ok(/12 歲學生票（12～17 歲）¥/.test(c.txt),'東京 12 歲說明應該寫「12 歲學生票（12～17 歲）」')}
 else{ok(!!c.yA,'大阪 環球票價文字找不到 12 歲以上');ok(c.kid[1]===c.twA&&c.kid[1]===c.adult,`大阪 12 歲應該照環球成人票 NT$${c.twA}，現在 ${c.kid[1]}`);ok(/12 歲要買成人票 ¥/.test(c.txt),'大阪 12 歲說明應該寫「12 歲要買成人票」')}
 ok(c.total-a.total===c.kid[1]-a.kid[1],`${tag} 選 12 歲後總價應該剛好多 ${c.kid[1]-a.kid[1]}（現在多 ${c.total-a.total}）`);ok(c.total>a.total,`${tag} 選 12 歲總價應該變高`)}
{const dom=mk();const {sel}=await plan(dom,'東京','small',0,'');ok(sel.k45&&!sel.k12&&!sel.wiz.k45,'東京 3 歲／4–5 歲細分應該在結果頁門票區，精靈只問一層');dom.window.close()}
// ===== ② 機票快訊 =====
const SES=[['12/1','熊本','2888'],['12/2','雪梨','bogo'],['12/3','香港','2888'],['12/4','曼谷','bogo'],['12/7','東京','bogo'],['12/8','宮古島','2888'],['12/9','釜山','bogo'],['12/10','吉隆坡','2888'],['12/11','洛杉磯','bogo']];
for(const [lab,now,want] of [['12/8 02:00',tpe(2026,12,8,2,0),['end','end','end','end','end','today','soon','soon','soon']],['12/8 11:00',tpe(2026,12,8,11,0),['end','end','end','end','end','live','soon','soon','soon']],['12/10 09:00',tpe(2026,12,10,9,0),['end','end','end','end','end','end','end','today','soon']],['12/11 23:00',tpe(2026,12,11,23,0),['end','end','end','end','end','end','end','end','live']]]){
 const dom=mk({now});const E=dom.window.__E;const st=JSON.parse(E('JSON.stringify(PROMO.sessions.map(promoState))'));ok(JSON.stringify(st)===JSON.stringify(want),`(8) ${lab} 每場狀態應該是 ${want}，現在 ${st}`);
 const d=dom.window.document;ok(!d.querySelector('#app #promoCard'),`(8) ${lab} 首頁不放機票快訊（第一屏要是選城市）`);const _w=d.createElement('div');_w.innerHTML=E('promoCard()');const card=_w.querySelector('#promoCard');ok(!!card,`(8) ${lab} 機票快訊內容應該產生得出來`);
 if(card){const rows=[...card.querySelectorAll('.prow')];ok(rows.length===9,`(8) ${lab} 應該 9 場（現在 ${rows.length}）`);
  rows.forEach((r,i)=>{const [md,city,t]=SES[i];const tx=T(r);ok(tx.includes(md)&&tx.includes(city),`(8) 第 ${i+1} 場應該是 ${md} ${city}`);ok(t==='bogo'?(/買一送一/.test(tx)&&!/2,888/.test(tx)):(/NT\$2,888 含稅一口價/.test(tx)&&!/買一送一/.test(tx)),`(8) ${md} ${city} 的優惠種類寫錯（${t}）：${tx}`);
   const ended=want[i]==='end';ok(ended===/已結束/.test(tx),`(8) ${lab} ${city} ${ended?'應該':'不該'}標已結束`);const g=r.querySelector('a[href^="https://calendar.google.com"]'),ics=r.querySelector('a[download$=".ics"]');ok(ended?(!g&&!ics):(!!g&&!!ics),`(8) ${lab} ${city} ${ended?'已結束不該再有':'應該有'} Google 日曆和 .ics 提醒`);
   if(ics){const body=decodeURIComponent(ics.getAttribute('href').split(',')[1]);ok(/DTSTART;TZID=Asia\/Taipei:2026\d{4}T095000/.test(body)&&body.includes(city)&&body.includes(LION),`(8) ${city} .ics 內容不對`)}
   if(g){const u=decodeURIComponent(g.href);ok(u.includes(city)&&u.includes('ctz=Asia/Taipei')&&/dates=2026\d{4}T095000/.test(u),`(8) ${city} Google 日曆連結不對`)}});
  const ct=T(card);for(const w of ['2 位成人同一筆訂單','不適用「1 大＋1 小孩」或「1 大＋1 嬰兒」','N 艙或 Q 艙','沒有 2 位成人同筆訂的規定','2026/12/8～2027/6/30（限淡季）','售完為止','不能用折扣碼','不能和其他優惠併用','只限雄獅官網和 App'])ok(ct.includes(w),`(8) 條件少了「${w}」`);
  const links=[...card.querySelectorAll('a[href^="http"]')].filter(a=>!/calendar\.google/.test(a.href));ok(links.length>0&&links.every(a=>a.href===LION),'(8) 機票快訊的連結一律要是雄獅活動頁');ok(![...card.querySelectorAll('a[href]')].some(a=>/klook|aid=146273/i.test(a.href)),'(8) 機票快訊不是 Klook，不該混 Klook 連結')}
 dom.window.close()}
{const dom=mk({now:tpe(2026,12,12,0,30)});ok(dom.window.__E('promoCard()+promoCard(null,true)')==='','(8) 12/11 最後一場過了，機票快訊整張要收掉');const {d}=await plan(dom,'東京','big',0,'');ok(!d.querySelector('#promoCard'),'(8) 12/11 過了結果頁也不能有機票快訊');dom.window.close()}
for(const [city,md] of [['宮古島','12/8'],['釜山','12/9'],['吉隆坡','12/10']]){const dom=mk({now:tpe(2026,12,8,9,0)});const {d}=await plan(dom,city,'big',0,'');const pc=d.querySelector('#promoCard');ok(!!pc&&pc.tagName!=='DETAILS'&&!!pc.querySelector('.prow.mine')&&T(pc.querySelector('.prow.mine')).includes(city),`(8) ${city}行程的機票區要整張展開、提醒 ${md} ${city}那場`);dom.window.close()}
// ===== ③ 範例＋心得牆 =====
ok(!/阿康實測/.test(raw),'(9) 全站不准出現「阿康實測」');
{const dom=mk();const d=dom.window.document;const ex=d.querySelector('#exampleCard');ok(!!ex,'(9) 首頁應該有範例');
 if(ex){const t=T(ex);ok(/AI 建議/.test(t)&&/不是阿康親自去過的實測/.test(t),'(9) 範例要有「AI 建議」和免責聲明');ok(/熊貓已經在 2026 年 1 月歸還中國/.test(t)&&!/看熊貓|看企鵝與熊貓/.test(t),'(9) 範例不能寫去上野看熊貓');ok(!ex.querySelector('img'),'(9) 範例不放照片（沒有真實授權照片就留白）');
  const zoo=dom.window.__E("(FEE['東京']||[]).find(r=>/上野動物園/.test(String(r[0])))[1]");ok(t.includes(zoo),'(9) 範例的上野票價要跟 App 查證過的票價一致');
  ex.querySelector('[data-act="demo"]').click();await tick();const E=dom.window.__E;ok(!!d.querySelector('#passCard')&&E('S.city')==='東京'&&E('S.who')==='family'&&E('S.kids.join()')==='baby,small'&&E('S.days')===5,'(9) 按「看完整 5 天範例」應該排出東京 5 天親子')}
 dom.window.close()}
{const dom=mk({store:{akangPlan:'{"key":"x"}'}});ok(!dom.window.document.querySelector('#exampleCard'),'(9) 已經排過行程的人不該看到範例（按了會蓋掉自己的行程）');dom.window.close()}
{const dom=mk();const d=dom.window.document,w=d.querySelector('#wallCard');ok(!!w&&/還沒有收錄的心得/.test(T(w))&&!w.querySelector('.wpost'),'(9) 心得牆應該是空狀態');
 if(w){let got='';dom.window.navigator.clipboard={writeText:v=>{got=v;return Promise.resolve()}};const f=w.querySelector('form');f.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));await tick();ok(!f.querySelector('.werr').hidden&&got==='','(9) 空白送出要擋下並說少什麼');
  f.elements.who.value='@test';f.elements.mon.value='2026-11';f.elements.link.value='https://goodskang.tw/trip/#t=abc';f.elements.txt.value='推車很好走';f.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));await tick();await tick();
  ok(/@test/.test(got)&&/2026-11/.test(got)&&/#t=abc/.test(got)&&/推車很好走/.test(got),'(9) 投稿內容沒有完整複製');ok(/還沒有收錄的心得/.test(T(w))&&!/推車很好走/.test(T(w).replace(f.elements.txt.value,'')),'(9) 投稿不能直接公開在心得牆')}
 dom.window.close()}
// 10 城市：首頁和結果頁都沒有阿康實測、機票快訊只在首頁或釜山
const EXPAND=SES.filter(([md])=>{const [m,dd]=md.split('/').map(Number);return m>12||(m===12&&dd>=8)}).map(x=>x[1]);/* 12/8 09:00 還沒結束的場次：宮古島、釜山、吉隆坡（洛杉磯未開航不在 CITIES 裡） */
for(const city of CITIES){const dom=mk({now:tpe(2026,12,8,9,0)});const {d}=await plan(dom,city,'small',0,'');const pc=d.querySelector('#app #promoCard');ok(!!pc,`(8) ${city} 結果頁機票區要有機票快訊`);if(pc){const fold=pc.tagName==='DETAILS',exp=EXPAND.includes(city);ok(exp?!fold:(fold&&!pc.open),`(8) ${city} 機票快訊應該${exp?'整張展開（有這個城市還沒結束的場次）':'收成一行（沒有這個城市還沒結束的場次）'}`);if(exp)ok(!!pc.querySelector('.prow.mine'),`(8) ${city} 展開時要標出自己那場`)}ok(!/阿康實測/.test(T(d.body)),`${city} 不准出現阿康實測`);dom.window.close()}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,40).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0)})();
