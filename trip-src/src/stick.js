/* ===== 黏著度：倒數、旅途中模式、行前清單、記帳、指指卡 ===== */
const RATE0=0.2101,RATE_NOTE='台銀 2026/11/30 現金賣出價';
const RATE_KR=0.027,RATE_KR_NOTE='台銀 2026/12/1 現金賣出價';
/* 幣別／國家欄位（2026-12-11）：每城在 CT 帶 country/cur/csym/cname/rate/rateNote/lang；沒帶的舊城照 kr 旗標推日本／韓國 */
const CUR=()=>C().cur||(KR()?'KRW':'JPY'),R0=()=>C().rate||(KR()?RATE_KR:RATE0),RNOTE=()=>C().rateNote||(KR()?RATE_KR_NOTE:RATE_NOTE),CSYM=()=>C().csym||(KR()?'₩':'¥'),CNAME=()=>C().cname||(KR()?'韓元':'日圓'),CTRY=()=>C().country||(KR()?'韓國':'日本'),CLANG=()=>C().lang||(KR()?'韓文':'日文'),ISJP=()=>CTRY()==='日本';
let view='plan';try{view=localStorage.getItem('akangView')||'plan'}catch(e){}
const ld=(k)=>{try{const v=JSON.parse(localStorage.getItem(k)||'null');return v&&v.key===tripKey()?v:null}catch(e){return null}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify({...v,key:tripKey()}))}catch(e){}};
const getDone=()=>ld('akangDone')||{m:{}};
const getPrep=()=>ld('akangPrep')||{m:{}};
const getSpend=()=>{const v=ld('akangSpend')||{items:[]};if(v.cur!==CUR()){v.cur=CUR();v.rate=R0()}if(!v.rate)v.rate=R0();return v};
let spCur='LOCAL',spCat='food',spDay=null;
const retDate=()=>addDays(S.date,S.days-1);
function phase(){const r=retDate();if(TODAY<S.date)return{k:'before',n:dDiff(TODAY,S.date)};if(TODAY<=r)return{k:'on',i:dDiff(S.date,TODAY)};return{k:'after'}}
const yen=n=>CSYM()+Math.round(n).toLocaleString('zh-TW');

function countdown(){
  const ph=phase();
  if(ph.k==='before'){const p=getPrep(),it=prepItems().flatMap(g=>g.items),left=it.filter(x=>!p.m[x.id]).length;
    return `<button type="button" class="cd" data-view="prep"><span class="cdn"><b>${ph.n}</b>天</span><span>後出發・${md(S.date)}（${wd(S.date)}）<small>${left?`行前清單還有 ${left} 件沒做 ›`:'行前清單都完成了 ✓'}</small></span></button>`}
  if(ph.k==='on')return `<button type="button" class="cd on" data-today="1"><span class="cdn"><b>${ph.i+1}</b>/${S.days}</span><span>旅途中・今天 ${md(TODAY)}（${wd(TODAY)}）<small>看今天的行程 ›</small></span></button>`;
  return `<button type="button" class="cd" data-view="spend"><span class="cdn"><b>✓</b></span><span>這趟玩完了<small>看這趟總共花了多少 ›</small></span></button>`;
}

/* ---------- 行前清單 ---------- */
function prepItems(){
  const fam=S.who==='family',kids=fam?S.kids:[],ids=plan?plan.days.filter(d=>d.p).map(d=>d.p.id):[];
  const g1=[],g2=[],g3=[],g4=[];
  g1.push({id:'flight',t:'訂機票',sub:'按「行程」頁的查機票，日期幫你帶好了',go:'book'});
  g1.push({id:'hotel',t:`訂飯店（${STAYS.find(x=>x.id===baseOf()).name}）`,sub:fam?'按「行程」頁的查飯店，人數和小孩年齡都帶好了':'按「行程」頁的查飯店，日期和人數都帶好了',go:'book'});
  g1.push({id:'pass',t:'檢查護照效期',sub:'至少要涵蓋整趟旅程；還有 6 個月以上最保險'+(fam?'，小孩的也要看':'')});
  plan&&plan.days.forEach((d,i)=>{if(!d.p||!isTYO()||!['disney','disneysea','disneyland'].includes(d.p.id))return;const day=addDays(S.date,i),o=new Date(day+'T00:00:00Z');o.setUTCMonth(o.getUTCMonth()-2);const od=iso(o);
    g1.push({tk:1,id:'tk_'+d.p.id,t:`買${/海洋/.test(d.p.name)?'迪士尼海洋':'迪士尼樂園'}門票（Day ${i+1}）`,sub:od>TODAY?`${od.replace(/-/g,'/')} 日本時間 14:00（台灣 13:00）開賣，熱門日子很快賣完；3 歲以下免費`:'已經開賣了，官網或官方 App 現在就能買；3 歲以下免費',link:'https://www.tokyodisneyresort.jp/tc/index.html'})});
  if(ids.includes('usj'))g1.push({tk:1,id:'usj',t:'買日本環球影城門票',sub:'門票要指定日期，熱門日子會賣完；3 歲以下免費。超級任天堂世界人多時要區域入場保證券，或當天用官方 App 抽號碼券',link:'https://www.usj.co.jp/tw/'});
  if(C().car){g1.push({id:'car',t:fam?'訂租車＋兒童安全座椅':'訂租車',sub:C().carPrep||(fam?'6 歲以下在日本坐車一定要用安全座椅，訂車時一起加訂；旺季車子會租完，越早訂越好':'旺季車子會租完，越早訂越好；取車要帶台灣駕照正本＋日文譯本＋護照')});g1.push(C().licPrep?{id:'lic',t:C().licPrep[0],sub:C().licPrep[1]}:{id:'lic',t:'申請駕照日文譯本',sub:'台灣駕照不能直接開，要帶「駕照正本＋日文譯本＋護照」；譯本可以在台灣監理站辦'});}
  if(S.city==='北海道'&&[11,12,1,2,3].includes(+S.date.slice(5,7))){g2.push({id:'snow',t:'雪地裝備：防滑雪靴、發熱衣、手套帽子',sub:'人行道結冰很滑，鞋底一定要防滑；當地藥妝店也買得到冰爪'});}
  if(ids.includes('hp'))g1.push({tk:1,id:'hp',t:'買哈利波特影城門票',sub:'門票要指定日期和入場時段，熱門週末和上午時段會先賣完；3 歲以下免費'});
  if(ids.includes('ghibli'))(()=>{const di=plan.days.findIndex(d=>d.p&&d.p.id==='ghibli'),day=addDays(S.date,di),o=new Date(day+'T00:00:00Z');o.setUTCMonth(o.getUTCMonth()-2);o.setUTCDate(10);const od=iso(o);g1.push({tk:1,id:'ghibli',t:'搶吉卜力公園門票',sub:od>TODAY?`預約制：${od.replace(/-/g,'/')} 日本時間 14:00（台灣 13:00）開賣，週末很快賣完；每週二休園`:'已經開賣了，官網 Boo-Woo 票務或便利商店 Loppi 購買；每週二休園',link:'https://ghibli-park.jp/'})})();
  if(ids.includes('legoland'))g1.push({tk:1,id:'lego',t:'買樂高樂園門票',sub:'最晚前一天上網買，當天買每張貴 ¥500～700；票價依日期浮動',link:'https://www.legoland.jp/'});
  if(ids.includes('junglia'))g1.push({tk:1,id:'jun',t:'買 JUNGLIA 門票',sub:'外國旅客 1 日券大人 ¥8,800、4～11 歲 ¥5,940，3 歲以下免費（官網 2026/12/1）；買之前看官網營業日曆：2027/1 起原則每週一休園（假日、旺季除外），12 月也有個別休園日',link:'https://junglia.jp/'});
  if(isTYO()&&ids.includes('kichijoji'))(()=>{const di=plan.days.findIndex(d=>d.p&&d.p.id==='kichijoji'),day=addDays(S.date,di),o=new Date(day.slice(0,7)+'-10T00:00:00Z');o.setUTCMonth(o.getUTCMonth()-1);const od=iso(o);g1.push({tk:1,id:'gmuseum',t:`搶吉卜力美術館門票（Day ${di+1}）`,sub:(od>TODAY?`${od.replace(/-/g,'/')} 日本時間 10:00（台灣 09:00）開賣整個月的票`:'這個月的票已經開賣，有剩就能買')+'；只在 Lawson Ticket 網站賣、現場不賣票，要指定日期和入場時間；每週二休館',link:'https://l-tike.com/ghibli/'})})();
  if(isTYO()&&ids.includes('shibuya'))(()=>{const di=plan.days.findIndex(d=>d.p&&d.p.id==='shibuya'),od=addDays(addDays(S.date,di),-14);g1.push({tk:1,id:'sky',t:`搶 SHIBUYA SKY 日落時段（Day ${di+1}）`,sub:(od>TODAY?`${od.replace(/-/g,'/')} 日本時間 00:00（台灣前一晚 23:00）開賣`:'已經開賣了')+'，入場日前 2 週開賣、每 20 分鐘一個時段，日落前後幾分鐘就賣完；入場前一天為止可以免費取消',link:'https://www.shibuya-scramble-square.com/sky/ticket/'})})();
  if(isTYO()&&['odaiba','toyosu','azabudai'].some(x=>ids.includes(x)))g1.push({tk:1,id:'teamlab',t:'買 teamLab 門票',sub:'要先上官網買指定日期和入場時段的票，週末和下午時段容易賣完；Planets 會踩水，穿好捲的褲子',link:'https://www.teamlab.art/zh-hant/'});
  if(S.city==='熊本'&&ids.includes('takachiho')){g1.push({tk:1,id:'takaboat',t:'預約高千穗峽的船',sub:'乘船日前 2 週開始、到 2 天前早上 9 點截止，一艘 3 人 ¥4,100～5,100；旺季很快滿',link:'https://takachiho-kanko.info/'});g1.push({tk:1,id:'takabus',t:'訂熊本↔高千穗的特急巴士',sub:'一天只有幾班，去回程一起訂'})}if(S.city==='熊本'&&ids.includes('daikanbo'))g1.push({id:'kcar',t:'訂租車（大觀峰、鍋之瀑布那天）',sub:'沒有路線巴士；台灣駕照要帶正本＋日文譯本，熊本站和機場都能取車'});if(S.city==='名古屋'&&ids.includes('shirakawa'))g1.push({tk:1,id:'shira',t:'訂名古屋↔白川鄉的高速巴士',sub:'預約制，乘車日前一個月開賣，冬天和週末很快滿，去回程一起訂；不想自己搭車就訂名古屋出發的一日團'});
  if(ids.includes('kurokawa'))g1.push({tk:1,id:'kuro',t:'訂黑川溫泉的高速巴士（去回程）',sub:'全車指定席、一天只有幾班，沒訂位不能搭；去程和回程一起訂'});
  if(ids.includes('aso'))g2.push({id:'aso',t:'阿蘇：出發當天早上看火口開不開放',sub:'火山氣體濃度高或火山活動升級會臨時封閉火口，官網「阿蘇火山火口規制情報」每天更新',link:'http://www.aso.ne.jp/~volcano/'});
  if(ids.includes('fuji'))g1.push({tk:1,id:'fuji',t:'訂新宿往河口湖的高速巴士',sub:'熱門班次會滿，回程一起訂；帶小孩參加一日團更省力'});
  if(S.city==='京都')g2.push({id:'kyotax',t:'京都住宿稅',sub:'2026/3/1 起依房價每人每晚 ¥200～10,000，入住時另外收，訂房時看清楚有沒有含'});
  if(ids.includes('puroland'))g1.push({tk:1,id:'puro',t:'預約三麗鷗彩虹樂園入場',sub:'要先在官網預約入場，假日容易滿',link:'https://www.puroland.jp/'});
  g1.push({id:'ins',t:'買旅遊平安險、不便險',sub:'刷卡買機票送的保險通常不包含海外突發疾病，要看清楚'});
  if(KR()){g2.push({id:'earr',t:'填韓國電子入境卡（e-Arrival Card）',sub:'2026 年起紙本入境卡取消，抵達前 3 天內上官網免費填，送出後 72 小時有效；每個人都要填'+(fam?'，小孩的由大人代填':'')+'。台灣護照免申請 K-ETA 已延長到 2027/12/31',link:'https://www.e-arrivalcard.go.kr/'});g2.push({id:'eve',t:'檢查隨身藥品',sub:'韓國海關禁止帶含管制成分的藥入境，日本買的 EVE 止痛藥就在名單上；常備藥帶原包裝'})}
  else if(ISJP())g2.push({id:'vjw',t:'填 Visit Japan Web',sub:'入境和海關資料先填好，落地掃 QR Code 比較快'+(fam?'；小孩可以登記在大人的帳號下':''),link:'https://www.vjw.digital.go.jp/'});
  else if(C().entry)g2.push({id:'entry',t:C().entry.t,sub:C().entry.sub+(fam&&C().entry.fam?'；'+C().entry.fam:''),link:C().entry.link});
  if(S.city==='釜山'){if(ids.includes('haeundae'))g1.push({tk:1,id:'capsule',t:'訂海雲台天空膠囊列車',sub:'一定要先訂，現場幾乎買不到；官網約兩週前開賣，日落時段最快沒。票算車不算人：2 人 ₩40,000、3 人 ₩45,000、4 人 ₩50,000。官網訂不到就看 KKday、Klook',link:'https://www.bluelinepark.com/'});if(ids.includes('medbeauty'))g1.push({tk:1,id:'ppeum',t:'預約醫美診所（PPEUM 釜山國際店）',sub:'官網中文頁面可以選項目和時段；價格每月不同，以官網為準。2026/1/1 起醫美不能退稅',link:'https://global.ppeum20.com/front/reservation?branchMap=global_ch'});if(ids.includes('gyeongju'))g1.push({id:'ktx',t:'訂釜山↔慶州的 KTX',sub:'Korail 官網或 App 訂，週末會滿；不想轉車就參加釜山出發的一日團',link:'https://www.korail.com/'})}
  g2.push({id:'net',t:'網路：買 eSIM 或開漫遊',sub:'出發前裝好 eSIM，落地開機就能用 Google 地圖'});
  g2.push(C().icT?{id:'ic',t:C().icT,sub:C().icSub||''}:KR()?{id:'ic',t:'交通卡：T-money',sub:'地鐵、公車、計程車、便利商店都能刷。實體卡在機場便利商店買、用韓元現金儲值；iPhone 可以用 Tmoney App 加進 Apple 錢包（網友實測 Mastercard、美國運通、銀聯可以儲值，Visa 還不行）'}:{id:'ic',t:isTYO()?'交通卡：iPhone 錢包加 Suica 或 PASMO':C().car?'交通：租車為主':S.city==='熊本'?'交通：Suica 加一張能感應的信用卡':'交通卡：iPhone 錢包加 Suica（全日本通用）',sub:S.city==='熊本'?'熊本的 JR 和市電可以刷 Suica，但巴士（機場巴士、往阿蘇和黑川的巴士）不收 Suica，要用能感應的信用卡或現金':C().car?'那霸市區的單軌電車可以刷 Suica；其他地方都靠開車':fam?'大人用手機刷；小孩用的兒童卡要在車站窗口辦，記得帶護照':'Android 和實體卡也可以，便利商店都能儲值'});
  g2.push(C().cashSub?{id:'cash',t:'換一些'+CNAME()+'現金',sub:C().cashSub}:KR()?{id:'cash',t:'換一些韓元現金',sub:`1 韓元約 NT$ ${RATE_KR}（${RATE_KR_NOTE}）；韓國幾乎到處能刷卡，現金主要用在小吃攤、地下街和 T-money 儲值`}:{id:'cash',t:'換一些日圓現金',sub:`今天 1 日圓約 NT$ ${RATE0}（${RATE_NOTE}）；小店、神社、投幣置物櫃還是要現金`});
  g2.push({id:'map',t:'Google 地圖把飯店存成「住家」',sub:'迷路時按一下就能導航回飯店'});
  if(fam){
    g3.push({id:'med',t:'小孩常備藥：退燒、腸胃、過敏、防蚊',sub:'就醫記得留收據和診斷書，回台可以申請健保核退'});
    if(kids.some(k=>k!=='big'))g3.push({id:'stroller',t:'推車',sub:'可以推到登機門再托運；大站都有電梯，但要找一下'});
    if(kids.includes('baby'))g3.push({id:'milk',t:'奶粉、尿布帶前兩天的量',sub:C().milkSub||(KR()?'剩下到樂天超市、emart 買就好':ISJP()?'剩下到阿卡將、西松屋、藥妝店買就好':'剩下到當地超市、藥妝店買就好')});
    g3.push({id:'snack',t:'飛機上的零食、平板和耳機',sub:'起降時讓小孩喝水或吃東西，耳朵比較不會痛'});
  }
  g4.push(C().plug?{id:'pb',t:'行動電源、轉接頭',sub:'行動電源不能托運、要隨身。'+C().plug}:KR()?{id:'pb',t:'行動電源、轉接頭',sub:'行動電源不能托運、不能放頭上行李架，要隨身放在座位前；韓籍航空（大韓、釜山航空、真航空、濟州、易斯達等）機上不能用行動電源充電，充電孔要貼絕緣膠帶或單獨裝袋。韓國是 220V 圓頭兩腳插座，要帶轉接頭'}:{id:'pb',t:'行動電源放隨身行李',sub:'不能托運；日本插座跟台灣一樣 100V 雙平腳，充電器直接插'});
  g4.push(C().taxSub?{id:'tax',t:'回程：退稅先別托運',sub:C().taxSub,go:'card'}:KR()?{id:'tax',t:'回程：要退稅的東西先別托運',sub:'在店裡當場扣稅的不用再辦；拿到退稅單的，托運前先到機場退稅機掃護照和單子。金海機場退稅常大排長龍',go:'card'}:{id:'tax',t:'回程：要退稅的東西先別托運',sub:'2026/11/1 起日本改成先付含稅價、出境時在機場確認後再退款，要在托運前去海關機台掃護照',go:'card'});
  g4.push({id:'early',t:`回程提早到機場`,sub:(!isTYO()?earlyOf(C()):S.port==='nrt'?'成田起飛前 4 小時從市區出發':'起飛前 3 小時從市區出發')+(ISJP()?'；退稅新制剛上路，機場確認可能要排隊':'')});
  return [{t:'現在就做',items:g1},{t:'出發前一週',items:g2},...(g3.length?[{t:'帶小孩',items:g3}]:[]),{t:'出發前一天・回程',items:g4}];
}
function bookCard(){if(!plan)return'';const L=prepItems()[0].items.filter(x=>x.tk);const KLH=typeof klookList==='function'?klookList():'';if(!L.length&&!KLH)return'';const p=getPrep();
  return `<div class="card bookc"><h2 class="sec">${L.length?'這趟要先搶的票':'這趟可以先買的票'}</h2>${L.length?'<p class="note" style="margin:0 0 6px">這幾個不先買，當天去可能進不去。買好點一下打勾。</p>':''}${L.map(x=>`<div class="ci ${p.m[x.id]?'ok':''}"><button type="button" class="cbox" data-prep="${x.id}" aria-pressed="${!!p.m[x.id]}" aria-label="完成：${esc(x.t)}"></button><div><b>${esc(x.t)}</b><p>${esc(x.sub)}</p>${x.link?`<a class="maplink" href="${esc(x.link)}" target="_blank" rel="noopener">打開官網 ›</a>`:''}</div></div>`).join('')}${KLH}<button type="button" class="mini lnk" data-view="prep" style="margin-top:8px">看完整行前準備清單 ›</button></div>`}
function prepView(){
  const p=getPrep(),G=prepItems(),all=G.flatMap(g=>g.items),n=all.filter(x=>p.m[x.id]).length,pct=Math.round(n/all.length*100);
  return `<h1 style="margin-bottom:4px">行前準備</h1><p class="hint">依照你的日期、行程${S.who==='family'?'和小孩年齡':''}產生，做完就點一下打勾，這台手機會記住。</p>
  <div class="card prog"><div class="pgtop"><b>${n} / ${all.length}</b><span>${pct===100?'全部準備好了，出發吧！':`完成 ${pct}%`}</span></div><div class="pbar"><i style="width:${pct}%"></i></div></div>
  ${G.map(g=>`<h2 class="sec2">${g.t}<span>${g.items.filter(x=>p.m[x.id]).length}/${g.items.length}</span></h2><div class="card chk-list">${g.items.map(x=>`<div class="ci ${p.m[x.id]?'ok':''}"><button type="button" class="cbox" data-prep="${x.id}" aria-pressed="${!!p.m[x.id]}" aria-label="完成：${esc(x.t)}"></button><div><button type="button" class="ct" data-prep="${x.id}">${esc(x.t)}</button><p>${esc(x.sub)}</p>${x.link?`<a class="maplink" href="${esc(x.link)}" target="_blank" rel="noopener">打開官網 ›</a>`:''}${x.go==='book'?`<button type="button" class="lk" data-jump="book">去查價格 ›</button>`:''}${x.go==='card'?`<button type="button" class="lk" data-view="card">看退稅怎麼退 ›</button>`:''}</div></div>`).join('')}</div>`).join('')}
  ${pitfalls()}${railPass()}
  <p class="foot">規定以官方公告為準。</p>`;
}

/* ---------- 記帳 ---------- */
const CATS=[['food','吃喝'],['move','交通'],['ticket','門票'],['shop','購物'],['stay','住宿'],['other','其他']];
const CATC={food:'#D7263D',move:'#2C3C66',ticket:'#E3A21A',shop:'#7FB069',stay:'#9AA3BC',other:'#B07AA1'};
function spendView(){
  const sp=getSpend(),tw=x=>x.cur==='JPY'?x.amt*sp.rate:x.amt,tot=sp.items.reduce((a,x)=>a+tw(x),0);
  const bud=plan.est.local,left=bud-tot,ph=phase(),dleft=ph.k==='on'?S.days-ph.i:ph.k==='before'?S.days:0;
  if(spDay===null)spDay=ph.k==='on'?ph.i:0;
  const byCat=CATS.map(([k,l])=>[k,l,sp.items.filter(x=>x.cat===k).reduce((a,x)=>a+tw(x),0)]).filter(x=>x[2]>0);
  const days=[...Array(S.days).keys()].map(i=>[i,sp.items.map((x,j)=>({...x,j})).filter(x=>x.d===i)]).filter(x=>x[1].length).reverse();
  const pct=Math.min(100,tot/bud*100);
  return `<h1 style="margin-bottom:4px">旅費記帳</h1><p class="hint">在${CTRY()}花的每一筆隨手記，自動換成台幣，跟你排行程時的預算比。</p>
  <div class="card prog"><div class="pgtop"><b>${money(tot)}</b><span>預算 ${money(bud)}</span></div><div class="pbar ${tot>bud?'over':''}"><i style="width:${pct}%"></i></div>
   <p class="note" style="margin:8px 0 0">${tot>bud?`超過 ${money(-left)}，後面幾天可以收一點。`:dleft?`當地花費還剩 ${money(left)}，平均一天可以花 ${money(left/dleft)}。`:`當地花費還剩 ${money(left)}。`}這趟預估總花費 ${money(plan.est.total)}＝機票 ${money(plan.est.flight)}＋住宿 ${money(plan.est.hotel)}＋吃喝交通門票 ${money(plan.est.local)}（你抓的總預算是 ${money(S.budget)}）。這一頁記的是最後那一塊。</p>
   ${byCat.length?`<div class="stack" style="margin-top:12px">${byCat.map(([k,,v])=>`<i style="width:${v/tot*100}%;background:${CATC[k]}"></i>`).join('')}</div><div class="cats">${byCat.map(([k,l,v])=>`<span><i style="background:${CATC[k]}"></i>${l} ${money(v)}</span>`).join('')}</div>`:''}</div>
  <div class="card addsp"><h2 class="sec" style="margin-top:0">記一筆</h2>
   <div class="amt"><div class="seg cur">${[['LOCAL',CSYM()+' '+CNAME()],['TWD','NT$ 台幣']].map(([v,l])=>`<button type="button" data-cur="${v}" aria-pressed="${spCur===v}">${l}</button>`).join('')}</div>
   <input id="spAmt" inputmode="decimal" placeholder="${spCur==='LOCAL'?'例如 '+(C().amtEg||(KR()?'12000':'1200')):'例如 300'}" aria-label="金額"></div>
   <p class="note" id="spConv" style="margin:6px 2px 0;min-height:1.4em"></p>
   <div class="chips">${CATS.map(([k,l])=>`<button type="button" data-cat="${k}" aria-pressed="${spCat===k}">${l}</button>`).join('')}</div>
   <div class="chips">${[...Array(S.days).keys()].map(i=>`<button type="button" data-spday="${i}" aria-pressed="${spDay===i}">Day ${i+1}</button>`).join('')}</div>
   <input id="spNote" class="note-in" placeholder="備註（可不填），例如：${C().foodEg||(KR()?'豬肉湯飯':'一蘭拉麵')}" maxlength="30">
   <button type="button" class="addbtn" data-act="spAdd">＋ 記下來</button>
   <p class="note" style="margin:10px 0 0">匯率 1 ${CNAME()} = NT$ <input id="rateIn" class="rate" inputmode="decimal" value="${sp.rate}">（預設是${RNOTE()}，可以改成你實際換到的）</p></div>
  ${days.length?days.map(([i,list])=>`<h2 class="sec2">Day ${i+1}・${md(addDays(S.date,i))}（${wd(addDays(S.date,i))}）<span>${money(list.reduce((a,x)=>a+tw(x),0))}</span></h2><div class="card splist">${list.map(x=>`<div class="spi"><i style="background:${CATC[x.cat]}"></i><span>${esc(CATS.find(c=>c[0]===x.cat)[1])}${x.note?`・${esc(x.note)}`:''}</span><b>${x.cur!=='TWD'?yen(x.amt):money(x.amt)}${x.cur!=='TWD'?`<small>${money(x.amt*sp.rate)}</small>`:''}</b><button type="button" class="del" data-spdel="${x.j}" aria-label="刪除這筆">✕</button></div>`).join('')}</div>`).join(''):`<p class="note" style="text-align:center;margin:20px 0">還沒有記帳。出發後每花一筆就記一下，回來就知道錢花去哪。</p>`}`;
}

/* ---------- 小卡：指指日文、緊急、退稅、換算 ---------- */
function phrases(){
  const fam=S.who==='family',a=S.who==='solo'?1:S.adults,k=fam?S.kids.length:0;
  if(KR()){const N=['','한','두','세','네','다섯','여섯','일곱','여덟'],n=a+k;const L=[[k?`${a} 大 ${k} 小，有位子嗎？`:`${a} 位，有位子嗎？`,`${N[n]||n} 명이에요. 자리 있어요?`]];
    if(fam&&S.kids.includes('baby'))L.push(['有換尿布的地方嗎？','기저귀 갈 곳이 있어요?']);if(fam)L.push(['有兒童座椅嗎？','아기 의자 있어요?'],['有不辣的嗎？小孩要吃','안 매운 거 있어요? 아이가 먹을 거예요'],['小孩發燒了，附近有醫院嗎？','아이가 열이 나요. 근처에 병원 있어요?']);
    L.push(['廁所在哪裡？','화장실이 어디예요?'],['可以刷卡嗎？','카드 돼요?'],['麻煩結帳','계산해 주세요'],['可以退稅嗎？（要出示護照）','택스 리펀드 돼요?'],['請不要太辣','덜 맵게 해 주세요'],['這個請給我一份','이거 하나 주세요'],['請載我到這裡（指著地圖）','여기로 가 주세요'],['請幫我叫計程車','택시 좀 불러 주세요']);
    if(S.who==='solo')L.push(['一個人可以點嗎？','혼자인데 주문돼요?']);return L}
  if(!ISJP()){const L=[[k?`${a} 大 ${k} 小，有位子嗎？`:`${a} 位，有位子嗎？`,`Table for ${a+k}, please.`]];
    if(fam&&S.kids.includes('baby'))L.push(['有換尿布的地方嗎？','Is there a baby changing room?']);if(fam)L.push(['有兒童座椅嗎？','Do you have a high chair?'],['有不辣的嗎？小孩要吃','Not spicy, please. For my child.'],['小孩發燒了，附近有醫院嗎？','My child has a fever. Is there a hospital nearby?']);
    L.push(['廁所在哪裡？','Where is the toilet?'],['可以刷卡嗎？','Can I pay by card?'],['麻煩結帳','Check, please.'],['可以退稅嗎？（要出示護照）','Can I get a tax refund?'],['請不要太辣','Not too spicy, please.'],['這個請給我一份','One of this, please.'],['請載我到這裡（指著地圖）','Please take me here.'],['請幫我叫計程車','Please call a taxi for me.']);
    if(C().phrases)L.push(...C().phrases);return L}
  const L=[k?[`${a} 大 ${k} 小，有位子嗎？`,`大人${a}人、子ども${k}人です。席はありますか？`]:[`${a} 位，有位子嗎？`,`${a}人です。席はありますか？`]];
  if(fam&&S.kids.includes('baby'))L.push(['有換尿布的地方嗎？','おむつ交換台はありますか？']);if(fam&&S.kids.some(x=>x!=='big'))L.push(['可以推嬰兒車進去嗎？','ベビーカーのまま入れますか？']);if(fam)L.push(['有兒童座椅嗎？','子ども用の椅子はありますか？'],['有兒童餐具嗎？','子ども用の食器はありますか？'],['小孩發燒了，附近有醫院嗎？','子どもが熱を出しました。近くに病院はありますか？']);
  L.push(['廁所在哪裡？','トイレはどこですか？'],['可以刷卡嗎？','カードで払えますか？'],['麻煩結帳','お会計をお願いします'],['這間可以辦免稅嗎？（出示護照；稅金先付，出境時在機場退）','免税（タックスリファンド）の手続きはできますか？'],['請幫我叫計程車','タクシーを呼んでください'],['我要去這裡（指著地圖）','ここに行きたいです']);
  if(S.who==='solo')L.push(['可以只點一份嗎？','一人前だけ注文できますか？']);
  return L;
}
function cardView(){
  const sp=getSpend();
  return `<h1 style="margin-bottom:4px">隨身小卡</h1><p class="hint">在${CTRY()}會用到的，點一下就放大。</p>
  <h2 class="sec2">指指${CLANG()}<span>點了放大給店員看</span></h2><div class="card say">${phrases().map(([zh,ja],i)=>`<button type="button" class="sayb" data-say="${i}"><b>${esc(ja)}</b><small>${esc(zh)}</small></button>`).join('')}</div>
  <h2 class="sec2">${CNAME()}換台幣</h2><div class="card"><div class="amt"><span class="yen">${CSYM()}</span><input id="convIn" inputmode="decimal" placeholder="輸入${CNAME()}，例如 ${C().convEg||(KR()?'39800':'3980')}" aria-label="${CNAME()}金額"></div><p id="convOut" class="convout">＝ NT$ 0</p><p class="note" style="margin:0">匯率 ${sp.rate}（${sp.rate===R0()?RNOTE():'你在記帳頁設定的'}）。</p></div>
  <h2 class="sec2">緊急電話</h2><div class="card emer">
${C().emg?C().emg.map(([n,l])=>`   <a href="tel:${n.replace(/[^+0-9]/g,'')}"><b>${n}</b><span>${l}</span></a>`).join('\n')+`\n   <a href="tel:+886800085095"><b>+886-800-085-095</b><span>外交部旅外國人急難救助專線（護照遺失、重大意外）</span></a>\n   <p class="note" style="margin:8px 0 0">${C().emgNote||'護照掉了先報案拿遺失證明，再聯絡外交部專線或當地台北代表處。'}</p></div>\n  <details class="fold"><summary><h2 class="sec2">退稅怎麼辦</h2><span class="fchev" aria-hidden="true"></span></summary><div class="card taxc"><p style="margin:0">${C().taxSub||'以店家與機場公告為準，要退稅的東西先別托運。'}</p></div></details>\n`:KR()?`   <a href="tel:112"><b>112</b><span>警察（被偷、遺失、車禍）</span></a>
   <a href="tel:119"><b>119</b><span>救護車、火災</span></a>
   <a href="tel:1330"><b>1330</b><span>韓國旅遊諮詢熱線（24 小時，有中文，問路、翻譯、消費糾紛）</span></a>
   <a href="tel:+886800085095"><b>+886-800-085-095</b><span>外交部旅外國人急難救助專線（護照遺失、重大意外）</span></a>
   <p class="note" style="margin:8px 0 0">護照掉了：先到警察局報案拿遺失證明，再聯絡<a href="${S.city==='首爾'?'https://www.roc-taiwan.org/kr/':'https://www.roc-taiwan.org/krpus/'}" target="_blank" rel="noopener" style="display:inline;padding:0;border:0;font:inherit;color:inherit;text-decoration:underline">${S.city==='首爾'?'駐韓國台北代表部（首爾光化門）':'駐韓國台北代表部釜山辦事處'}</a>辦返台用的入國證明${S.city==='首爾'?'。':'；領務櫃檯上午 09:00～11:30 不用預約。'}</p></div>
  <details class="fold"><summary><h2 class="sec2">退稅怎麼辦</h2><span class="fchev" aria-hidden="true"></span></summary><div class="card taxc"><ol>
   <li>店門口有 <b>Tax Free／Tax Refund</b> 標誌才能退；同一家店<b>單筆滿 ₩15,000</b>，結帳時出示<b>護照</b>。</li>
   <li><b>當場扣稅</b>（Olive Young、百貨、超市大多可以）：單筆不到 ₩1,000,000 直接付扣完稅的金額，之後不用再辦，整趟上限 ₩5,000,000。</li>
   <li>店家只給<b>退稅單</b>的：回程<b>托運行李前</b>，在機場退稅機掃護照和單子；被抽到要給海關看東西，所以先別托運、也別拆封。</li>
   <li><b>醫美 2026/1/1 起不能退稅</b>；餐廳、交通卡儲值、門票本來就不能退。</li></ol>
   <p class="note" style="margin:6px 0 0">買了之後 3 個月內要帶出境；金海機場退稅常排很久，多留時間。</p></div></details>
`:`   <a href="tel:110"><b>110</b><span>警察（被偷、遺失、車禍）</span></a>
   <a href="tel:119"><b>119</b><span>救護車、火災</span></a>
   <a href="tel:+886800085095"><b>+886-800-085-095</b><span>外交部旅外國人急難救助專線（護照遺失、重大意外）</span></a>
   <a href="tel:0354490906"><b>03-5449-0906</b><span>訪日觀光客消費者熱線（平日 10:00～16:00，消費糾紛）</span></a>
   <p class="note" style="margin:8px 0 0">護照掉了：先到「警察署」（不是派出所）拿 A4 遺失證明，再帶照片到台北駐日經濟文化代表處辦返台用的入國證明。</p></div>
  <details class="fold"><summary><h2 class="sec2">退稅新制（2026/11/1 起）</h2><span class="fchev" aria-hidden="true"></span></summary><div class="card taxc"><ol>
   <li>買東西先付<b>含稅價</b>：同一家店、同一天，未稅滿 ¥5,000 才能辦。</li>
   <li>結帳時出示<b>護照</b>，店家幫你登記。</li>
   <li>回程到機場，<b>托運行李前</b>先去海關機台（税関 KIOSK）掃護照，綠色就完成；紅色要給海關看東西。</li>
   <li>之後依照店家說的方式拿回稅金（退回信用卡、現金等），每家不一樣。</li></ol>
   <p class="note" style="margin:6px 0 0">要退稅的東西別先托運，買了之後 90 天內要帶出境。</p></div></details>
`}
  <p class="foot">電話與規定以官方公告為準。</p>`;
}
function bigSay(i){const [zh,ja]=phrases()[i];const o=document.createElement('div');o.className='bigsay';o.innerHTML=`<button type="button" class="bsx" data-act="bigclose" aria-label="關閉">✕</button><b>${esc(ja)}</b><small>${esc(zh)}</small><span class="hintx">點任何地方關閉</span>`;o.dataset.act='bigclose';document.body.appendChild(o)}

function tabbar(){
  const nb=$('#tabbar');if(!nb)return;
  if(step!==5){nb.hidden=true;return}nb.hidden=false;
  const p=getPrep(),left=prepItems().flatMap(g=>g.items).filter(x=>!p.m[x.id]).length,ph=phase();
  const T=[['plan','行程','<path d="M4 5h16v15H4z"/><path d="M4 10h16M9 3v4M15 3v4"/>'],['prep','準備','<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>'],['spend','記帳','<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>'],['card','小卡','<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>']];
  nb.innerHTML=T.map(([v,l,ico])=>`<button type="button" data-view="${v}" aria-pressed="${view===v}"><svg viewBox="0 0 24 24" aria-hidden="true">${ico}</svg><span>${l}</span>${v==='prep'&&left&&ph.k==='before'?`<em>${left}</em>`:''}</button>`).join('');
}
const reKeep=()=>{const a=$('#spAmt'),n=$('#spNote'),av=a&&a.value,nv=n&&n.value,y=window.scrollY;screen();window.scrollTo({top:y});if(a&&$('#spAmt')){$('#spAmt').value=av;$('#spNote').value=nv;convSp()}};
function convSp(){const a=$('#spAmt'),o=$('#spConv');if(!a||!o)return;const v=parseFloat(a.value),r=getSpend().rate;o.textContent=v>0?(spCur==='LOCAL'?`≈ ${money(v*r)}`:`≈ ${yen(v/r)}`):''}
function stickClick(b,d){
  if(d.view){view=d.view;try{localStorage.setItem('akangView',view)}catch(e){}screen();return true}
  if(d.today){view='plan';plan.cur=Math.min(phase().i,plan.days.length-1);savePlan();screen();const x=$('.tabs');if(x)x.scrollIntoView({block:'start'});return true}
  if(d.jump){if(d.jump==='wishTop')window.__wOpen=1;view='plan';try{localStorage.setItem('akangView','plan')}catch(e){};screen();const x=document.getElementById(d.jump==='1'?'flc':d.jump)||$('#flc');if(x)x.scrollIntoView({block:'start'});return true}
  if(d.prep){const p=getPrep();p.m[d.prep]=!p.m[d.prep];sv('akangPrep',p);reKeep();return true}
  if(d.done){const p=getDone();p.m[d.done]=!p.m[d.done];sv('akangDone',p);reKeep();return true}
  if(d.cur){spCur=d.cur;reKeep();return true}
  if(d.cat){spCat=d.cat;reKeep();return true}
  if(d.spday!==undefined){spDay=+d.spday;reKeep();return true}
  if(d.act==='spAdd'){const a=$('#spAmt'),v=parseFloat((a.value||'').replace(/,/g,''));if(!(v>0)){a.focus();a.classList.add('need');return true}
    const sp=getSpend();sp.items.push({d:spDay||0,amt:v,cur:spCur,cat:spCat,note:($('#spNote').value||'').trim().slice(0,30)});sv('akangSpend',sp);a.value='';$('#spNote').value='';const y=window.scrollY;screen();window.scrollTo({top:y});return true}
  if(d.spdel!==undefined){if(!b.dataset.arm){b.dataset.arm=1;b.textContent='刪除？';b.classList.add('arm');setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;b.textContent='✕';b.classList.remove('arm')}},3000);return true}
    const sp=getSpend();sp.items.splice(+d.spdel,1);sv('akangSpend',sp);const y=window.scrollY;screen();window.scrollTo({top:y});return true}
  if(d.say!==undefined){bigSay(+d.say);return true}
  if(d.act==='bigclose'){document.querySelectorAll('.bigsay').forEach(x=>x.remove());return true}
  return false;
}
document.addEventListener('click',ev=>{if(ev.target.classList&&ev.target.classList.contains('bigsay'))ev.target.remove()});
document.addEventListener('input',ev=>{
  if(ev.target.id==='convIn'){const v=parseFloat(ev.target.value.replace(/,/g,'')),o=$('#convOut');o.textContent='＝ '+money(v>0?v*getSpend().rate:0)}
  if(ev.target.id==='spAmt'){ev.target.classList.remove('need');convSp()}
});
document.addEventListener('change',ev=>{if(ev.target.id==='rateIn'){const v=parseFloat(ev.target.value);if(v>R0()/5&&v<R0()*5){const sp=getSpend();sp.rate=v;sv('akangSpend',sp)}const y=window.scrollY;screen();window.scrollTo({top:y})}});
/* ---------- 分享：IG 限動圖、行程連結 ---------- */
function tripCode(){const o={c:S.city,d:S.date,r:retDate(),w:S.who,a:S.adults,k:S.kids,f:S.from,b:S.budget,ar:S.arr,dp:S.dep,pt:S.port,st:S.stay||null,ai:S.air,i:plan.days.filter(d=>d.p).map(d=>d.p.id)};
  return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
/* R2-00：分享連結帶 UTM＋share_id，分得出 LINE／複製連結／IG 三路；測試連結另加 ?env=staging */
function shareId(){const roma=String((typeof C==='function'&&C()&&C().roma)||S.city||'').toLowerCase().replace(/[^a-z]/g,'')||'trip';const ymd=(typeof TODAY==='string'?TODAY:new Date().toISOString().slice(0,10)).replace(/-/g,'');const rnd=(Math.random().toString(36).slice(2)+'000000').slice(0,6);return 'share_'+roma+'-'+ymd+'-'+rnd}
function tripLink(src){const u={line:'line',copy:'copy',instagram:'instagram'}[src||'copy']||'copy';return APP_URL+'?utm_source='+u+'&utm_medium=share&utm_campaign=trip_share&share_id='+shareId()+'#t='+tripCode()}
function readShared(){try{const m=(location.hash||'').match(/[#&]t=([\w-]+)/);if(!m)return null;let b=m[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const o=JSON.parse(decodeURIComponent(escape(atob(b))));if(!o||!CT[o.c]||!o.d||!o.r)return null;return o}catch(e){return null}}
function shareCard(){
  const e=plan.est;
  return `<div class="card share" id="shareCard"><h2 class="sec">分享這趟行程</h2>
  <div class="shareBig"><a class="lineBtn" href="https://line.me/R/share?text=${encodeURIComponent(shareText('line'))}" target="_blank" rel="noopener">傳給家人（LINE）</a><button type="button" class="copyBtn" data-act="copylink"><span id="linkLbl">複製連結</span></button></div>
  <p class="shareNote">對方打開連結會看到同一份行程（城市、日期、人數、預算、每天景點），不用登入。<b>清單勾選、記帳、筆記和飯店欄位只存在這台手機，換手機會消失，不會跟著連結走。</b></p>
  <button type="button" class="storyBtn" data-act="story" style="margin-top:12px"><span class="sbx"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><circle cx="12" cy="10" r="3.2"/><path d="M8 17h8"/></svg></span><span><b>做成 IG 限動圖</b><small>${S.city} ${S.days} 天・預算 ${S.budget/10000} 萬・${e.total<=S.budget?'還剩 '+approxMoney(S.budget-e.total):'超過 '+approxMoney(e.total-S.budget)}</small></span><span class="chev">›</span></button>
  <button type="button" class="storyBtn" data-act="poster" style="margin-top:8px"><span class="sbx"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span><span><b>做成 Threads 海報圖</b><small>${S.city} ${S.days} 天・日期、人數、預算約數、一定要去的景點都在一張圖</small></span><span class="chev">›</span></button>
  <textarea id="hotelIn" class="note-in" rows="3" maxlength="200" placeholder="飯店名稱、日文地址、電話（每項一行，會印在離線小卡上，給海關和計程車司機看）" style="width:100%;margin-top:10px;resize:vertical">${esc(getHotel())}</textarea>
  <button type="button" class="storyBtn" data-act="offimg" style="margin-top:8px"><span class="sbx"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M8 8h8M8 12h8M8 16h5"/></svg></span><span><b>存一張離線小卡圖</b><small>每天去哪、住哪一區、緊急電話，沒網路也看得到</small></span><span class="chev">›</span></button>
  <div class="grid3" style="margin-top:8px"><button type="button" class="opt sm2" data-act="copy"><span id="copyLbl">複製文字</span></button></div>
  <p class="note" style="margin:10px 0 0">這台手機也會自動記住，下次打開直接回到這裡。</p></div>`;
}
function wrapText(ctx,t,max){const out=[];let line='';for(const ch of t){if(ctx.measureText(line+ch).width>max){out.push(line);line=ch}else line+=ch}if(line)out.push(line);return out}
function storyImage(){
  const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const e=plan.est,col=CITY_COLOR[S.city]||'#1E2A4A';
  const F=(w,s)=>`${w} ${s}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;
  x.fillStyle=col;x.fillRect(0,0,W,H);
  x.globalAlpha=.08;x.strokeStyle='#fff';x.lineWidth=3;for(let yy=0;yy<H+60;yy+=60)for(let xx=-60;xx<W+120;xx+=120){const ox=(yy/60)%2?60:0;for(const r of [56,38,20]){x.beginPath();x.arc(xx+ox,yy,r,Math.PI,2*Math.PI);x.stroke()}}x.globalAlpha=1;
  x.fillStyle=/^#[AB]/.test(col)?'#F7D26A':'#D7263D';x.beginPath();x.arc(W-170,250,120,0,Math.PI*2);x.fill();
  x.fillStyle='#fff';x.font=F(700,38);x.fillText('阿康的旅遊 App 幫我排的',80,130);
  x.font=F(900,150);x.fillText(S.city,80,330);x.font=F(800,46);x.globalAlpha=.7;x.fillText(C().roma+`  ·  ${S.days} 天 ${S.days-1} 夜`,84,410);x.globalAlpha=1;
  const who=S.who==='solo'?'一個人':S.who==='friends'?`${S.adults} 個大人`:`${S.adults} 大 ${S.kids.length} 小`;
  x.fillStyle='#fff';const bx=80,by=480,bw=W-160,bh=330;x.beginPath();x.roundRect(bx,by,bw,bh,40);x.fill();
  x.fillStyle='#646B80';x.font=F(700,40);x.fillText(`預算 ${S.budget/10000} 萬・${who}・${COST.from[S.from||'TPE'].name}出發`,bx+50,by+80);
  x.fillStyle='#141A2B';x.font=F(900,110);x.fillText(money(e.total).replace('NT$ ','NT$'),bx+50,by+210);
  const ok=e.total<=S.budget;x.fillStyle=ok?'#2E8B57':'#D7263D';x.font=F(800,46);x.fillText(ok?`預算內，還剩 ${money(S.budget-e.total)}`:`超過預算 ${money(e.total-S.budget)}`,bx+50,by+285);
  let y=920;x.fillStyle='#fff';x.font=F(800,44);x.fillText('每天去哪',80,y);y+=30;
  const rows=plan.days.map((d,i)=>[`Day ${i+1}`,d.p?d.p.name:d.kind==='free'?'自由安排':i===0?`抵達${S.city}`:'回家']);
  const lh=rows.length>8?72:88;
  rows.forEach(([a,b])=>{y+=lh;x.globalAlpha=.6;x.font=F(800,38);x.fillText(a,80,y);x.globalAlpha=1;x.font=F(700,44);const t=wrapText(x,b,W-330)[0];x.fillText(t,280,y)});
  const tips=plan.days.flatMap(d=>d.p?d.p.spots.map(s=>s[2]||''):[]).filter(t=>t.length>12&&t.length<70).sort((a,b)=>b.length-a.length);const tip=tips[0]||'';
  if(tip&&y<H-520){y+=70;x.font=F(700,40);const ls=wrapText(x,tip,W-240).slice(0,3);const th=110+ls.length*56;x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.roundRect(80,y,W-160,th,30);x.fill();x.fillStyle='#F7D26A';x.font=F(900,38);x.fillText('小提醒',120,y+62);x.fillStyle='#fff';x.font=F(700,40);ls.forEach((l,k)=>x.fillText(l,120,y+122+k*56))}
  x.globalAlpha=.85;x.font=F(700,38);x.fillText('你也排一個 → IG 搜尋 @goodskang',80,H-150);x.globalAlpha=.55;x.font=F(500,32);x.fillText('機票房價為 2027/1 實查行情估算，實際以訂購時為準',80,H-90);x.globalAlpha=1;
  return cv;
}

/* Threads 行程海報（2026-12-14 阿康雙軌）：1080×1350，城市/日期/人數/預算約數/一定要去/連結 QR。
   QR 是固定連結 https://goodskang.tw/trip/ 的 25×25 矩陣（本地 segno 產生、error M），畫的時候留 4 格 quiet zone，不靠外部服務。 */
const TRIP_QR=['1111111010100010101111111','1000001011001000101000001','1011101010010100001011101','1011101001101100101011101','1011101011111000101011101','1000001001101010101000001','1111111010101010101111111','0000000000111111100000000','1001111111100010110010111','0001110111010001000111110','0001101110100101100101001','1001010101000010100101111','0011001000111011101100001','1111110101101011100010010','1111011011000011010011111','1001110011110001110101101','1010101101001100111110110','0000000011101010100010110','1111111011111100101010001','1000001011001111100010000','1011101010100011111110000','1011101011010001011000011','1011101001110111010011111','1000001001111001001110111','1111111011101000111001001'];
function posterImage(){
  const W=1080,H=1350,M=72,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const e=plan.est,col=CITY_COLOR[S.city]||'#1E2A4A';
  const F=(w,s)=>`${w} ${s}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;
  const fit=(t,maxW,w,size)=>{let s=size;x.font=F(w,s);while(s>24&&x.measureText(t).width>maxW){s-=4;x.font=F(w,s)}return s};
  x.fillStyle=col;x.fillRect(0,0,W,H);
  x.globalAlpha=.08;x.strokeStyle='#fff';x.lineWidth=3;for(let yy=0;yy<H+60;yy+=60)for(let xx=-60;xx<W+120;xx+=120){const ox=(yy/60)%2?60:0;for(const r of [56,38,20]){x.beginPath();x.arc(xx+ox,yy,r,Math.PI,2*Math.PI);x.stroke()}}x.globalAlpha=1;
  x.fillStyle=/^#[AB]/.test(col)?'#F7D26A':'#D7263D';x.beginPath();x.arc(W-150,170,96,0,Math.PI*2);x.fill();
  x.fillStyle='#fff';x.font=F(700,36);x.fillText('阿康的旅遊 App・行程海報',M,92);
  fit(S.city,W-M*2-180,900,132);x.fillText(S.city,M,228);
  x.font=F(800,44);x.globalAlpha=.78;x.fillText(`${C().roma}・${S.days} 天 ${S.days-1} 夜`,M+4,292);x.globalAlpha=1;
  const who=S.who==='solo'?'1 個人':S.who==='friends'?`${S.adults} 個大人`:`${S.adults} 大 ${S.kids.length} 小`;
  const ret=retDate(),fmt=d=>`${d.slice(0,4)}/${+d.slice(5,7)}/${+d.slice(8,10)}`;
  x.fillStyle='#fff';x.beginPath();x.roundRect(M,332,W-M*2,292,36);x.fill();
  const rows=[['日期',`${fmt(S.date)} – ${fmt(ret)}（${S.days} 天 ${S.days-1} 夜）`],['人數',`${who}・${COST.from[S.from||'TPE'].name}出發`],['預算',`${approxWan(e.total)}（行情估算）`]];
  rows.forEach(([k,v],i)=>{const y=412+i*88;x.fillStyle='#646B80';x.font=F(700,36);x.fillText(k,M+44,y);x.fillStyle='#141A2B';fit(v,W-M*2-190,800,46);x.fillText(v,M+170,y)});
  x.fillStyle='#fff';x.font=F(900,48);x.fillText('這趟一定要去',M,690);
  const mustNames=(S.must||[]).map(k=>{const w=(WISH[S.city]||[]).find(v=>v[0]===k);return w?w[1]:k});
  const items=mustNames.length?mustNames.slice(0,5):plan.days.filter(d=>d.p).slice(0,4).map(d=>d.p.name);
  if(!mustNames.length){x.font=F(700,34);x.globalAlpha=.8;x.fillText('還沒勾一定要去，先照系統推薦排：',M,756);x.globalAlpha=1}
  let y=mustNames.length?752:788,lines=0;
  for(const name of items){
    if(lines>=6)break;
    x.font=F(700,42);const ls=wrapText(x,'✓ '+name,W-M*2-24).slice(0,2);
    for(const l of ls){if(lines>=6)break;x.fillText(l,M+8,y);y+=52;lines++}
  }
  if(mustNames.length>5){x.font=F(700,36);x.globalAlpha=.85;x.fillText(`等 ${mustNames.length} 個景點`,M+8,Math.min(y,1046));x.globalAlpha=1;y+=52}
  if(y<940){x.font=F(900,40);x.fillText('每天去哪',M,y+28);x.font=F(700,34);x.globalAlpha=.92;
    const dayTxt=plan.days.map((d,i)=>d.p?String(d.p.area).split('（')[0]:d.kind==='free'?'自由安排':i===0?'抵達':'回家').join(' → ');
    wrapText(x,dayTxt,W-M*2-16).slice(0,2).forEach((l,i)=>{if(y+80+i*48<1076)x.fillText(l,M+8,y+80+i*48)});x.globalAlpha=1}
  const qy=1084,qs=196,mod=qs/(25+8);
  x.fillStyle='#fff';x.beginPath();x.roundRect(M,qy,qs,qs,20);x.fill();
  x.fillStyle='#141A2B';TRIP_QR.forEach((row,r)=>{[...row].forEach((c,ci)=>{if(c==='1')x.fillRect(M+(ci+4)*mod,qy+(r+4)*mod,Math.ceil(mod),Math.ceil(mod))})});
  x.fillStyle='#fff';x.font=F(900,46);x.fillText('掃我，排你的行程',M+qs+40,qy+66);
  fit('goodskang.tw/trip',W-M*2-qs-40,800,52);x.fillText('goodskang.tw/trip',M+qs+40,qy+136);
  x.font=F(700,34);x.globalAlpha=.85;x.fillText('@goodskang・阿康的旅遊 App',M+qs+40,qy+188);x.globalAlpha=1;
  x.font=F(500,28);x.globalAlpha=.7;x.fillText('預算為行情估算，機票房價以訂購時為準',M,H-34);x.globalAlpha=1;
  return cv;
}

async function shareStory(cv0,name0,hint0){
  const cv=cv0||storyImage(),name=name0||`阿康旅遊_${S.city}_${S.days}天.png`;
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
  if(window.claude&&claude.use){let dl=null;try{dl=await claude.use('downloads')}catch(e){}
    if(dl){try{await dl.save({filename:name,data:blob});return}catch(e){if(e&&e.code==='declined')return}}}
  try{const f=new File([blob],name,{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:`${S.city} ${S.days} 天行程`});return}}catch(e){if(e&&e.name==='AbortError')return}
  const url=cv.toDataURL('image/png');const o=document.createElement('div');o.className='storyov';
  o.innerHTML=`<div class="sbox"><img src="${url}" alt="${esc(S.city)} 行程限動圖"><p>${hint0||'手機：長按圖片 → 儲存，再到 IG 限動選這張'}</p><div class="grid2">${window.claude?'':`<a class="opt sm2" href="${url}" download="${esc(name)}">下載圖片</a>`}<button type="button" class="opt sm2" data-act="storyclose" ${window.claude?'style="grid-column:1/-1"':''}>關閉</button></div></div>`;
  document.body.appendChild(o);
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b)return;
  if(b.dataset.act==='story'){shareStory()}
  if(b.dataset.act==='poster'){shareStory(posterImage(),`阿康旅遊_${S.city}_${S.days}天_Threads海報.png`,'手機：長按圖片 → 儲存，再到 Threads 發文選這張；也可以直接分享給朋友')}
  if(b.dataset.act==='offimg'){shareStory(offlineImage(),`阿康旅遊_${S.city}_離線小卡.png`,'手機：長按圖片 → 儲存到相簿，沒有網路也能看；設成鎖定畫面更快')}
  if(b.dataset.act==='storyclose'||ev.target.classList.contains('storyov')){document.querySelectorAll('.storyov').forEach(x=>x.remove())}
  if(b.dataset.act==='copylink'){const ok=()=>{const l=$('#linkLbl');if(l)l.textContent='已複製 ✓'};try{navigator.clipboard.writeText(tripLink('copy')).then(ok,()=>{})}catch(e){}}
});
/* ---------- 直飛班機挑選 ---------- */
const WK='日一二三四五六';
function flDate(d){return d==='o'?S.date:(S.ret||addDays(S.date,S.days-1))}
function flMi(dt){return dt>='2027-03-28'?2:dt<'2027-01-01'?0:1}   /* 抽樣週：12 月、1 月（冬季班表到 3/27）、4 月（夏季班表 3/28 起） */
function flRuns(x,dt){if(!x||!x[8])return !!x;if(!dt)return true;return !!(x[8][flMi(dt)]>>new Date(dt+'T00:00:00Z').getUTCDay()&1)}
function flDays(x,dt){const m=x[8]&&x[8][flMi(dt)];if(!m||m===127)return '';const a=[];for(let i=1;i<8;i++)if(m>>(i%7)&1)a.push(WK[i%7]);return '只飛週'+a.join('、')}
function flAll(d){const c=C(),f=FL[c.air]&&FL[c.air][S.from];return f?(f[d]||[]):[]}
function flList(d){const dt=flDate(d);return flAll(d).filter(x=>flRuns(x,dt))}
function flBox(d){
  const L=flList(d),cur=d==='o'?S.fo:S.fb,SL=d==='o'?SLOT_O:SLOT_B;
  if(!S.from)return `<p class="note">先選上面的出發機場，這裡會列出直飛班機。</p>`;
  if(!L.length)return `<p class="note">${flAll(d).length?`${flDate(d).slice(5).replace('-','/')}（週${WK[new Date(flDate(d)+'T00:00:00Z').getUTCDay()]}）這天沒有直飛，換一天出發或用下面的大概時間。`:'這個機場目前查不到直飛班表，用下面的大概時間就好。'}</p>`;
  const dd=flDate(d),dl=`${dd.slice(5).replace('-','/')}（週${WK[new Date(dd+'T00:00:00Z').getUTCDay()]}）`;
  const rows=[0,1,2,3,4].map(s=>[s,L.filter(x=>x[0]===s)]).filter(x=>x[1].length);
  return `${cur?`<div class="flcur"><b>${esc(cur[5])}</b> ${esc(d==='o'?`${cur[1]} ${APN[cur[2]]||cur[2]} → ${cur[3]} ${APN[cur[4]]||cur[4]}`:`${cur[1]} ${APN[cur[2]]||cur[2]} → ${cur[3]} ${APN[cur[4]]||cur[4]}`)}<small>${cur[6]?'廉航・行李另外買':'傳統航空・含託運行李'}</small></div>`:''}<details class="flmore" ${cur?'':'open'}><summary>${cur?'換班機':'選班機'}（${dl}共 ${L.length} 班直飛）</summary><div class="fls">${rows.map(([s,fs])=>`<div class="flrow"><span class="fls-t">${SL[s]}</span><div class="flbtns">${fs.map(x=>{const on=cur&&cur.join()===x.join();return `<button type="button" class="flb ${on?'on':''}" data-fl="${d}|${encodeURIComponent(JSON.stringify(x))}" aria-pressed="${on}"><b>${x[5]}</b><span class="ft">${x[1]} ${APN[x[2]]||x[2]} → ${x[3]} ${APN[x[4]]||x[4]}</span><small>${x[6]?'廉航':'傳統航空'}${flDays(x,dd)?`・${flDays(x,dd)}`:''}</small></button>`}).join('')}</div></div>`).join('')}</div></details>`;
}
function pickFlight(d,x){
  const h=+(d==='o'?x[3]:x[1]).slice(0,2);
  if(d==='o'){S.fo=x;S.arr=h<12||x[3].includes('+1')?'am':h<17?'pm':'night';if(!pickFlight.auto){S.air=x[6]?'lcc':'fsc';S.airU=1}if(isTYO())S.port=x[4]==='HND'?'hnd':'nrt'}
  else{S.fb=x;S.dep=h<12?'am':h<17?'pm':'night'}
}
/* 沒選班機時先帶入預設：去回程同一家航空優先；去程不搭紅眼、白天落地，回程下午起飛 */
function autoFlight(){
  if(!S.from)return;
  pickFlight.auto=1;try{autoFlight0()}finally{pickFlight.auto=0}}
function autoFlight0(){
  const tierAir=plan&&plan.est&&step===5?(plan.est.tier==='save'?1:0):-1;const want=S.air==='fsc'?0:S.air==='lcc'?1:tierAir,ap=isTYO()&&S.port!=='tbd'&&S.from!=='TSA'?(S.port==='hnd'?'HND':'NRT'):null,hh=t=>+t.slice(0,2)+(+t.slice(3,5))/60+(t.includes('+1')?24:0);
  const lst=d=>{let L=flList(d);if(ap){const f=L.filter(x=>(d==='o'?x[4]:x[2])===ap);if(f.length)L=f}return L};
  const sO=x=>(hh(x[1])<6?300:0)+(hh(x[1])>=6&&hh(x[3])>=8&&hh(x[3])<14?0:80)+hh(x[3])/10+(want>=0&&x[6]!==want?200:0);
  const sB=x=>(hh(x[1])<6?300:0)+(hh(x[1])>=14&&hh(x[1])<20?0:80)+Math.abs(hh(x[1])-16)/10+(want>=0&&x[6]!==want?200:0);
  const air=x=>x[5].replace(/日本航空|全日空航空/g,'').trim()||x[5];
  const kq=(()=>{try{return ksDays().length>=2}catch(e){return false}})(),kO=x=>x[4]==='KMJ'?(kq?25:120):0,kB=x=>x[2]==='KMJ'?(kq?-25:120):0;
  if(S.autoB&&S.fo&&!S.autoO&&S.fb&&air(S.fb)!==air(S.fo)){S.fb=null}   /* 去程手動換了，回程跟著換同家 */
  if(S.autoO&&S.fb&&!S.autoB&&S.fo&&air(S.fo)!==air(S.fb)){S.fo=null}
  if(S.fo&&!flRuns(S.fo,flDate('o'))||S.fo&&!S.fo[8]){S.fo=null;S.autoO=0}if(S.fb&&!flRuns(S.fb,flDate('b'))||S.fb&&!S.fb[8]){S.fb=null;S.autoB=0}
  const O=lst('o'),B=lst('b');
  const needO=!S.fo&&!S.roughO,needB=!S.fb&&!S.roughB;
  if(needO&&needB){let best=null,bs=1e9;for(const o of O)for(const r of B){const sc=sO(o)+sB(r)+kO(o)+kB(r)+(air(o)===air(r)?0:150)+(o[4]===r[2]||kq?0:20);if(sc<bs){bs=sc;best=[o,r]}}
    if(best){pickFlight('o',best[0]);pickFlight('b',best[1]);S.autoO=1;S.autoB=1}return}
  if(needO&&O.length){const ref=S.fb?air(S.fb):null;const x=O.slice().sort((p,q)=>sO(p)+(ref&&air(p)!==ref?150:0)-(sO(q)+(ref&&air(q)!==ref?150:0)))[0];pickFlight('o',x);S.autoO=1}
  if(needB&&B.length){const ref=S.fo?air(S.fo):null;const x=B.slice().sort((p,q)=>sB(p)+(ref&&air(p)!==ref?150:0)-(sB(q)+(ref&&air(q)!==ref?150:0)))[0];pickFlight('b',x);S.autoB=1}
}
function flLine(x,d){return x?`${x[5]} ${x[1]}→${x[3]}`:''}
/* ---------- 排法、必吃必買 ---------- */
function styleBar(){const fam=plan.fam,all=fam?POOL.family:POOL.adult,W=(WISH[S.city]||[]).filter(w=>all.some(p=>p.id===(fam?w[2]:w[3]))),P=(PRESETS[S.city]||[]).filter(x=>x[2].some(id=>all.some(p=>p.id===id)));
  const must=S.must||[],mid=Math.max(1,S.days-2),n=wishIds().length,over=n-mid,canAdd=k=>{try{return packWith([...must,k]).ok}catch(e){return true}},AD=autoDays();
  const card=w=>{const id=fam?w[2]:w[3],on=must.includes(w[0]),day=dayOfId(id),full=!on&&!canAdd(w[0]);return `<button type="button" class="stc wsh${full?' wfull':''}" data-wish="${w[0]}" aria-pressed="${on}"${full?' aria-disabled="true"':''}><span class="wk" data-wk="${esc(WKI['W|'+S.city+'|'+w[0]]?'W|'+S.city+'|'+w[0]:wkKey(id))}" data-nocap="1"></span><span class="stt"><b>${on?'✓ ':''}${esc(w[1])}</b>${on?`<small>${wishWhere(w,day)}${on&&wishNoFee(w)?'・門票未計入':''}</small>`:''}</span></button>`};
  const warnOn=!!((window.__wFull&&window.__wFull.name)||(window.__wCut&&window.__wCut.length)||overNote()),open=!!(step===3||window.__wOpen||warnOn),onN=W.filter(w=>must.includes(w[0])).map(w=>w[1]);
  const foldTxt=n?`已勾 ${n} 個：${onN.slice(0,3).map(esc).join('、')}${onN.length>3?` 等 ${onN.length} 個`:''}`:'還沒勾，先照最多人去的順序排好了';
  const head=step===3?'':open?`<h2 class="sec whead" style="margin-top:0"><span>這趟一定要去哪？</span>${warnOn?'':`<button type="button" class="mini lnk" data-wfold="0" aria-expanded="true">收起 ▴</button>`}</h2>`:`<h2 class="sec wfh"><button type="button" class="wfold" data-wfold="1" aria-expanded="false" aria-controls="wBody"><span><b>這趟一定要去哪？</b><small>${foldTxt}</small></span><span class="wfgo">${n?'改一下':'挑想去的'} ▾</span></button></h2>`;
  return `<div class="card stylebar${open?'':' wclosed'}" id="wishTop">${head}<div class="wbody" id="wBody"${open?'':' hidden'}><p class="note" style="margin:0 0 10px">勾了就排進行程。樂園和郊外一日遊算一整天；市區景點大約半天，離得近的兩個會幫你排在同一天（上午一個、下午一個）。這趟有 <b style="color:var(--ink)">${mid} 個整天</b>${halfTxt()}${n?`；你勾了 ${n} 個`:''}。沒勾滿的天數會自動幫你排。</p><div class="chips" style="margin:0 0 10px"><button type="button" data-pace="easy" aria-pressed="${S.pace!=='tight'}">玩鬆一點（一天最多 2 個點）</button>${S.who==='family'?'':`<button type="button" data-pace="tight" aria-pressed="${S.pace==='tight'}">玩緊一點（一天最多 3 個點）</button>`}</div><p class="note" style="margin:-4px 0 10px;font-size:12px">${S.who==='family'?'親子行程一天最多排 2 個你勾的景點；沒勾景點時不受影響。':'只限制你勾的景點同一天最多幾個；沒勾景點時兩種一樣。'}</p><p style="display:none"></p>
  ${window.__wFull&&window.__wFull.name?`<div class="warn" style="margin:0 0 10px">「${esc(window.__wFull.name)}」這趟排不下：${fullTxt(mid)}，也沒辦法跟別的景點併在同一天。${window.__wFull.tight?`<button type="button" class="mini lnk" data-pace="tight" data-padd="${esc(window.__wFull.key)}">改成玩緊一點就排得下 ›</button> `:''}<button type="button" class="mini lnk" data-go="1">多玩 ${window.__wFull.more} 天就排得下 ›</button> 或先點掉一個已經勾的。</div>`:''}${overNote()}${window.__wCut&&window.__wCut.length?`<div class="warn" style="margin:0 0 10px">天數改短了，只有 ${mid} 天可以排，已經自動拿掉：${window.__wCut.map(esc).join('、')}。</div>`:''}
  <div class="stg">${(()=>{const open=window.__wAll||must.length>6,on=W.filter(w=>must.includes(w[0])),off=W.filter(w=>!must.includes(w[0])),show=open?W:[...on,...off].slice(0,Math.max(6,on.length+(on.length%2)));return show.map(card).join('')+(show.length<W.length?`<button type="button" class="wmore" data-wmore="1">再看 ${W.length-show.length} 個熱門行程 ▾</button>`:'')})()}<button type="button" class="stc wsh all" data-wish="" aria-pressed="${!must.length&&!S.style}"><span class="stt"><b>${!must.length&&!S.style?'✓ ':''}綜合推薦</b><small>沒有特別想去的，照最多人去的順序幫我排</small></span></button></div>
  ${(MN=>MN.length?`<div class="autod"><b>怎麼排進去的</b>${MN.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:'')(mergeNotes())}${!AD.length&&n?`<div class="autod"><b>系統推薦</b><span>這趟每一天都是你勾的，沒有系統幫你排的天數。</span></div>`:''}${AD.length?`<div class="autod"><b>${n?'其餘':'這'} ${AD.length} 天幫你排的（系統推薦，含餐廳、散步，不受上面「一天最多幾個」的限制）</b>${AD.map(([i,p])=>`<span>Day ${i+1}：${esc(dayTitleOf(i))} <button type="button" class="mini lnk" data-swap="${esc(p.id)}">換一個 ›</button></span>`).join('')}</div>`:''}${P.length?`<p class="note" style="margin:12px 0 6px">幫你排的那幾天想偏哪種玩法？</p><div class="chips">${[['','都可以'],...P.map(x=>[x[0],x[1]])].map(([v,l])=>`<button type="button" data-style="${v}" aria-pressed="${(S.style||'')===v}">${l}</button>`).join('')}</div>`:''}</div></div>`}
const gmq=q=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q+' '+(C().bk||S.city))}`;
function dayEatBuy(id){const E=EATBUY[S.city];if(!E)return'';const e=E.eat.filter(x=>x[1]===id||chainDay(x[0],id)),b=E.buy.filter(x=>x[1]===id||chainDay(x[0],id));if(!e.length&&!b.length)return'';
  const ch=(arr,ic)=>arr.map(x=>`<a class="ebc" href="${esc(ebHref(x,id))}" target="_blank" rel="noopener">${(k=>k?`<span class="wk ebp" data-wk="${esc(k)}" data-nocap="1"></span>`:'')(wkAuto('E|',x[0],x[2]))}<b><i class="tg ${ic==='吃'?'te':'tb'}">${ic}</i>${esc(ebName(x,id))}</b>${ebSub(x,id)?`<small>${esc(ebSub(x,id))}</small>`:''}</a>`).join('');
  return `<div class="eb"><h3>這區吃什麼、買什麼</h3><div class="ebl">${ch(e,'吃')}${ch(b,'買')}</div></div>`}
function cityEatBuy(){const E=EATBUY[S.city];if(!E)return'';const row=(x,ic)=>`<a class="ebr" href="${esc(gmq(x[0]))}" target="_blank" rel="noopener"><span class="ebi">${(k=>k?`<span class="wk" data-wk="${esc(k)}" data-nocap="1"></span>`:'')(wkAuto('E|',x[0],x[2]))}<span class="tg ${ic==='吃'?'te':'tb'}">${ic}</span></span><span><b>${esc(x[0])}</b><small>${esc(x[2]||'')}</small></span><span class="chev">›</span></a>`;
  return `<div class="card ebcard"><h2 class="sec" style="margin-top:0">${esc(S.city)}必吃・必買</h2><p class="note" style="margin:0 0 10px">${ISJP()?'整理自近一年台灣旅遊 YouTuber 最常推薦的店':'整理自旅遊網站和 Google 地圖評論常被提到的店'}，點了開 Google 地圖。</p>${E.eat.slice(0,8).map(x=>chainOf(x[0])?chainRows(x,'吃'):row(x,'吃')).join('')}${E.eat.length>8?`<details><summary>再看 ${E.eat.length-8} 家必吃</summary>${E.eat.slice(8).map(x=>chainOf(x[0])?chainRows(x,'吃'):row(x,'吃')).join('')}</details>`:''}<details><summary>必買必逛 ${E.buy.length} 處</summary>${E.buy.map(x=>chainOf(x[0])?chainRows(x,'買'):row(x,'買')).join('')}</details><p class="wkc">有好幾間分店的店，會挑離你住的地方或行程最近的那一間；分店和營業時間是 2026/12/2 查的，出發前點進地圖再看一次。清單沒有收任何店家的錢。</p><p class="wkc">照片還在確認中，點進地圖看實景。</p></div>`}
/* ---------- 臨時出發（14 天內） ---------- */
/* 2026-12-02 Gemini 用 Google 航班查：桃園出發、12/9 去 12/13 回、直飛、1 位成人來回含稅。住宿是 11/30 在 Booking 查 12/1 入住、2 人 1 房前 15 間熱門住宿每晚中位數 */
const LM_DATE='2026-12-23',LM_CHECKED='12/16';
const LM={TYO:{cheap:['酷航 06:50 起飛、10:55 到成田',15847],am:['酷航 06:50 起飛、10:55 到成田',15847],fsc:['星宇航空 15:00 起飛、19:00 到成田',20568],h:[['上野',5472,6900],['新宿',5957,7400]]},
 KIX:{cheap:['捷星日本 18:15 起飛、21:45 到關西',14675],am:['亞洲航空 09:20 起飛、13:00 到關西',15124],fsc:['星宇航空 09:20 起飛、12:50 到關西',18267],h:[['難波',2397,3600,'大阪'],['京都站',4072,3200,'京都']]},
 FUK:{cheap:['亞洲航空 12:00 起飛、15:20 到福岡',15620],am:['亞洲航空 12:00 起飛、15:20 到福岡',15620],fsc:['中華航空 06:50 起飛、10:00 到福岡',20155],h:[['博多',5636,4600]]},
 OKA:{cheap:['泰越捷航空 14:45 起飛、17:15 到那霸',11068],am:['泰越捷航空 14:45 起飛、17:15 到那霸',11068],fsc:['日本越洋航空 JTA 19:40 起飛、22:10 到那霸',13537],h:[['那霸',2220,2800]]},
 CTS:{cheap:['台灣虎航 06:20 起飛、10:55 到新千歲',19334],am:['台灣虎航 06:20 起飛、10:55 到新千歲',19334],fsc:['星宇航空 09:15 起飛、14:05 到新千歲',30733],h:[['札幌站',3498,6500]]},
 NGO:{cheap:['樂桃航空 02:55 起飛、06:25 到中部',19069],am:['台灣虎航 08:45 起飛、12:25 到中部',19604],fsc:['日本航空 15:50 起飛、19:25 到中部',21581],h:[['名古屋站',3257,7400]]},
 KMJ:{cheap:['星宇航空 07:30 起飛、10:35 到熊本',20620],am:['星宇航空 07:30 起飛、10:35 到熊本',20620],fsc:['星宇航空 07:30 起飛、10:35 到熊本',20620],h:[]},
 PUS:{cheap:['易斯達航空 03:00 起飛、06:15 到釜山',9579],am:['釜山航空 13:25 起飛、17:00 到釜山',10729],fsc:['大韓航空 17:30 起飛、20:45 到釜山',11669],h:[]}};
const daysTo=()=>dDiff(TODAY,S.date);
const isShort=()=>S.date&&daysTo()>=0&&daysTo()<=14;
/* 實查資料只在「桃園出發、日期在 12/9 前後 3 天內」時直接拿來算錢 */
function lastMin(){const L=LMF()[C().air];if(!L||!(S.from==='TPE'||S.from==='KHH')||!S.date||S.date<TODAY)return null;return Math.abs(dDiff(LM_DATE,S.date))<=3?L:null}
/* 旺季：日本年底年初、黃金週、盂蘭盆、春節前後 */
function peakOf(a,b){const P=C().peak||(KR()?[['2027-02-05','2027-02-09','韓國春節連假'],['2027-09-14','2027-09-16','韓國中秋連假'],['07-25','08-10','韓國暑假旺季（飯店最擠、最貴）'],['2027-02-03','2027-02-12','農曆春節前後']]:[['12-27','01-04','日本過年'],['04-29','05-05','日本黃金週'],['08-11','08-16','日本盂蘭盆連假'],['2027-02-03','2027-02-12','農曆春節前後']]);
  for(const [s,e,n] of P){const full=s.length>5;for(let x=a;x<=b;x=addDays(x,1)){const k=full?x:x.slice(5);if(s<=e?(k>=s&&k<=e):(k>=s||k<=e))return n}}return''}
function lastMinCard(where){if(!isShort())return'';const n=daysTo(),L=LMF()[C().air],ret=S.ret||addDays(S.date,S.days-1),pk=peakOf(S.date,ret),exact=lastMin();
  const when=n===0?'今天':n===1?'明天':`${n} 天後`;
  const fl=L?`<div class="lmrow"><b>機票（${LMFROM()}出發來回、1 人含稅）</b>
    <p>最便宜：${L.cheap[0]}，約 <b>NT$${L.cheap[1].toLocaleString()}</b>${L.fsc&&L.fsc[0]===L.cheap[0]?'（傳統航空，含托運行李）':'（廉航不含托運行李）'}</p>
    ${L.am[0]!==L.cheap[0]?`<p>白天就落地、第一天能玩：${L.am[0]}，約 <b>NT$${L.am[1].toLocaleString()}</b>${L.am[1]>L.cheap[1]?`，比最便宜的多 NT$${(L.am[1]-L.cheap[1]).toLocaleString()}`:''}</p>`:''}
    ${L.fsc&&L.fsc[0]!==L.cheap[0]?`<p>傳統航空含行李：${L.fsc[0]}，約 <b>NT$${L.fsc[1].toLocaleString()}</b></p>`:''}
    ${S.from!=='KHH'&&LMRET[C().air]?`<p>${md(addDays(LM_DATE,4))} 回程最便宜的班機：${LMRET[C().air]}</p>`:''}<p class="note" style="margin:4px 0 0">對照 1 月出發的價格：廉航 ${(COST.from[S.from]||COST.from.TPE).lcc?`約 NT$${(COST.from[S.from]||COST.from.TPE).lcc.toLocaleString()}`:'—'}、傳統航空約 NT$${((COST.from[S.from]||COST.from.TPE).fsc||0).toLocaleString()}。${L.cheap[1]<=((COST.from[S.from]||COST.from.TPE).lcc||(COST.from[S.from]||COST.from.TPE).fsc||1e9)?'12 月初是淡季，臨時買反而沒有比較貴。':'臨時買比 1 月貴一點。'}</p></div>
   ${L.h&&L.h.filter(x=>!x[3]||x[3]===S.city).length?'':'<!--'}<div class="lmrow"><b>住宿（2 人 1 房，每晚；11/30 查 12/1 入住的價格）</b>${(L.h||[]).filter(x=>!x[3]||x[3]===S.city).map(([a,now,base])=>{const r=Math.round((now-base)/base*100);return `<p>${a}：約 <b>NT$${now.toLocaleString()}</b>，${r>=8?`<span class="up">比 1 月貴約 ${r}%</span>`:r<=-8?`比 1 月便宜約 ${-r}%`:'跟 1 月差不多'}</p>`}).join('')}</div>${L.h&&L.h.filter(x=>!x[3]||x[3]===S.city).length?'':'-->'}`:'';
  return `<div class="card lmcard"><h2 class="sec" style="margin-top:0">${when}出發，老實說貴不貴？</h2>
   ${pk?`<p class="warn" style="margin:0 0 10px">這幾天碰到<b>${pk}</b>，臨時訂機票、住宿都會明顯變貴，也常常沒位子。能改日期的話，避開這段會省很多。</p>`:''}
   ${L?`<p class="note" style="margin:0 0 8px">${exact?'':'下面是'}${LM_CHECKED} 用 Google 航班查「${md(LM_DATE)} 出發、5 天 4 夜」的價格${exact?'，你的日期就在這幾天，預算已經照這個算。':'，給你當參考；你的日期實際多少，點下面的 Google 航班、Booking 看當下價格。'}</p>${fl}`:`<p class="note">${S.from==='KHH'?'高雄沒有直飛這裡的班機（'+LM_CHECKED+' 用 Google 航班查），要改從桃園出發或轉機。':'這個城市還沒有臨時出發的實查價，點下面的 Google 航班、Booking 看當下價格。'}</p>`}
   <div class="lmrow"><b>臨時出發要先處理</b>
    <p>1. 先訂機票、再訂飯店：便宜的時段最先賣完，飯店選擇比較多。</p>
    <p>2. 樂園門票：迪士尼、環球影城平日通常還買得到，但一定要先上官網確認有票${/東京|名古屋/.test(S.city)?'；吉卜力美術館、吉卜力公園大多提前一個月就賣完，行程已經幫你排到最後備用':''}。</p>
    ${S.city==='沖繩'?'<p>3. 租車先確認還有車，再訂機票；駕照日文譯本要去監理站臨櫃辦。</p>':S.city==='北海道'?'<p>3. 雪靴、防滑鞋套、手套先備好，到了再買比較貴。</p>':KR()?'<p>3. 電子入境卡（e-Arrival Card）抵達前 3 天內填好；膠囊列車先看還有沒有票。</p>':ISJP()?'<p>3. Visit Japan Web 出發前填好，入境比較快。</p>':('<p>3. '+(C().entry?C().entry.t+'，出發前先辦好。':'入境規定出發前先確認。')+'</p>')}
   </div>${where==='step'?'':''}</div>`}
