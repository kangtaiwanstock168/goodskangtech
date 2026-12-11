/* ===== 2026-12-01 門票價格：逐一開官網查到的才放（查價日 2026/12/1）；價格會隨日期變動的寫「起」或區間 ===== */
const FEE={
'東京':[
 [/^上野動物園/,'一般 ¥600、65 歲以上 ¥300、中學生 ¥200，小學生以下免費','https://www.tokyo-zoo.net/zoo/ueno/'],
 [/墨田水族館/,'大人 ¥2,700、高中生 ¥2,000、中小學生 ¥1,400、3 歲以上幼兒 ¥900','https://www.sumida-aquarium.com/about/price/'],
 [/晴空塔＋晴空街道|晴空街道商場/,'晴空塔展望台（350 樓）：15 歲以上 ¥1,800 起、6～14 歲 ¥900 起、5 歲以下免費；加 450 樓的套票 ¥3,000／¥1,500 起。官網公告 2027/2/1 起各漲 ¥100','https://www.tokyo-skytree.jp/ticket/'],
 [/陽光水族館/,'高中生以上 ¥2,600～3,200（依日期）、中小學生 ¥1,300，4 歲以上幼兒另外收費','https://sunshinecity.jp/aquarium/ticket/'],
 [/^新宿御苑/,'一般 ¥500、65 歲以上和高中以上學生 ¥250，中學生以下免費','https://fng.or.jp/shinjuku/guide/'],
 [/京王線出發/,'三麗鷗彩虹樂園：18 歲以上 ¥3,900 起（假日 ¥5,600 以上）、3～17 歲和 60 歲以上 ¥2,800 起；下午 2 點後入場的午後票 ¥2,800 起。價格每天不同，先上官網看日曆','https://www.puroland.jp/passport/'],
 [/鐵道博物館/,'一般 ¥1,600、中小學和高中生 ¥600、3 歲以上幼兒 ¥300；前一天以前先買各便宜 ¥100','https://www.railway-museum.jp/information/'],
 [/SHIBUYA SKY/,'12 歲以上網路票：下午 3 點前入場 ¥2,700、3 點以後 ¥3,400（現場買各貴 ¥300）；6～11 歲 ¥1,200，只能當天在窗口買；未上小學免費。兩週前開賣','https://www.shibuya-scramble-square.com/sky/ticket/'],
 [/^開園前.*門口|^開園前排隊|^開園前到門口/,'迪士尼 1 日券（還沒排到日期，先用官網最低價算）：18 歲以上 ¥8,900 起、12～17 歲 ¥7,400 起、4～11 歲 ¥5,300 起，3 歲以下免費；價格依日期變動','https://www.tokyodisneyresort.jp/ticket/'],
 [/teamLab Planets/,'18 歲以上 ¥3,800 起、國高中生 ¥2,800、4～12 歲 ¥1,500、3 歲以下免費；變動價格、要選入場時段','https://www.teamlab.art/jp/e/planets/'],
 [/昭和紀念公園/,'高中生以上 ¥450、65 歲以上 ¥210，中學生以下免費','https://www.showakinen-koen.jp/price/'],
 [/^吉卜力美術館/,'大人 ¥1,000、國高中生 ¥700、小學生 ¥400、4 歲以上 ¥100；只能事先在 Lawson Ticket 買指定日期時段的票','https://l-tike.com/ghibli/']],
'大阪':[
 [/^開園前.*門口|^開園前到門口/,'環球影城 1 日券（還沒排到日期，先用官網最低價算）：12 歲以上 ¥8,400 起、4～11 歲 ¥5,500 起、65 歲以上 ¥7,600 起，3 歲以下免費；下午 3 點後入場的票 ¥5,900／¥3,900 起。價格依日期變動','https://www.usj.co.jp/web/ja/jp/tickets/lineup'],
 [/^通天閣/,'展望台：15 歲以上 ¥1,500、5～14 歲 ¥800（特定日 ¥1,800／¥900）；溜滑梯 TOWER SLIDER 另外 ¥1,100','https://www.tsutenkaku.co.jp/annai/index.html'],
 [/^海遊館/,'16 歲以上 ¥2,700～2,800（2026 年 12 月，依日期變動）、7～15 歲 ¥1,400、3～6 歲 ¥700','https://www.kaiyukan.com/info/ticket/kaiyukan/'],
 [/大阪城天守閣/,'大人 ¥1,200、大學和高中生 ¥600，中學生以下免費','https://www.osakacastle.net/guide/'],
 [/HARUKAS 300|阿倍野 HARUKAS/,'HARUKAS 300 展望台：15 歲以上 ¥2,200、6～14 歲 ¥900、5 歲以下免費；網路預售各便宜一成','https://www.abenoharukas-300.jp/observatory/ticket/'],
 [/^NIFREL/,'16 歲以上 ¥2,400、中小學生 ¥1,200、3 歲以上幼兒 ¥700、2 歲以下免費','https://www.nifrel.jp/guide/admission.html'],
 [/麵包超人博物館/,'1 歲以上大人小孩同價 ¥2,000～2,500（依日期）；要先買指定日期的網路票','https://www.kobe-anpanman.jp/guide/']]};
FEE['京都']=[
 [/^京都鐵道博物館/,'一般 ¥1,500、大學和高中生 ¥1,300、中小學生 ¥500、3 歲以上幼兒 ¥200；搭蒸汽火車另外 ¥300（中學生以下 ¥100）','https://www.kyotorailwaymuseum.jp/guide/'],
 [/^京都水族館/,'大人 ¥2,600、高中生 ¥2,000、中小學生 ¥1,400、3 歲以上幼兒 ¥900','https://www.kyoto-aquarium.com/about/price/'],
 [/^平等院/,'庭園＋鳳翔館：大人 ¥700、國高中生 ¥400、小學生 ¥300；進鳳凰堂裡面另外 ¥300，要在現場拿時段券','https://www.byodoin.or.jp/guide/']];
FEE['沖繩']=[
 [/美麗海水族館/,'大人 ¥2,180、高中生 ¥1,440、中小學生 ¥710，未滿 6 歲免費','https://churaumi.okinawa/guide/info/'],
 [/沖繩世界玉泉洞/,'入園票：大人 ¥2,000、兒童 ¥1,000','https://www.gyokusendo.co.jp/okinawaworld/fee/'],
 [/DMM Kariyushi/,'18 歲以上 ¥3,100～3,500、13～17 歲 ¥2,500～2,900、4～12 歲 ¥2,000～2,400（依日期分三種價位），3 歲以下免費','https://kariyushi-aquarium.com/fee-ticket/']];
FEE['京都'].push(
 [/^金閣寺/,'參拜費：高中生以上 ¥500、中小學生 ¥300','https://www.shokoku-ji.jp/kinkakuji/access/'],
 [/^銀閣寺/,'參拜費：高中生以上 ¥1,000、中小學生 ¥500','https://www.shokoku-ji.jp/ginkakuji/access/']);
FEE['沖繩'].push(
 [/^東南植物樂園/,'白天（9:30～17:00）：15 歲以上 ¥2,000、4～14 歲 ¥800；晚上燈光秀時段 ¥2,500／¥900；整天 ¥2,850／¥1,200，3 歲以下免費','https://www.southeast-botanical.jp/information/'],
 [/^名護鳳梨園/,'16 歲以上 ¥1,500、4～15 歲 ¥800','https://www.nagopine.com/access'],
 [/^海中展望塔/,'展望塔：高中生以上 ¥1,050、4 歲～國中生 ¥530；加玻璃船的套票 ¥2,100／¥1,050','https://www.busena-marinepark.com/observatory.html'],
 [/^鯨魚造型玻璃船/,'只搭玻璃船：高中生以上 ¥1,560、4 歲～國中生 ¥780；跟展望塔一起買套票 ¥2,100／¥1,050 比較划算','https://www.busena-marinepark.com/glassboat.html']);
const FEE_KUMA=[/^熊本城天守閣/,'高中生以上 ¥800、中小學生 ¥300，學齡前免費','https://castle.kumamoto-guide.jp/info/'];
FEE['福岡']=[
 [/^福岡麵包超人兒童博物館/,'1 歲以上都要票，¥2,000～2,200（依日期，大人小孩同價）','https://www.fukuoka-anpanman.jp/guide/'],
 [/^海洋世界/,'大人和高中生 ¥2,500、中小學生 ¥1,200、3 歲以上幼兒 ¥700、65 歲以上 ¥2,200','https://marine-world.jp/general-guide/regular-fees/'],
 [/^海之中道海濱公園/,'15 歲以上 ¥450、65 歲以上 ¥210，國中生以下免費','https://uminaka-park.jp/guide/open-hour/'],
 [/^福岡市動物園/,'大人 ¥600、高中生 ¥300，國中生以下免費','https://zoo.city.fukuoka.lg.jp/'],
 [/^福岡塔/,'高中生以上 ¥1,000、中小學生 ¥500、4 歲以上幼兒 ¥200','https://www.fukuokatower.co.jp/charge/'],
 FEE_KUMA];
FEE['熊本']=[FEE_KUMA];
FEE['北海道']=[
 [/^旭山動物園/,'大人 ¥1,000，國中生以下免費','https://www.city.asahikawa.hokkaido.jp/asahiyamazoo/generalinformation/d052849.html'],
 [/^札幌電視塔/,'展望台：高中生以上 ¥1,200、中小學生 ¥600，學齡前免費','https://www.tv-tower.co.jp/pricetime.html'],
 [/^圓山動物園/,'大人 ¥800、高中生 ¥400（要出示學生證），國中生以下免費','https://www.city.sapporo.jp/zoo/s077/76124.html'],
 [/^登別熊牧場/,'大人 ¥3,200、4 歲～小學生 ¥1,600，3 歲以下免費（含來回纜車）','https://bearpark.jp/information/'],
 [/^藻岩山/,'纜車＋迷你登山車來回：國中生以上 ¥2,100、小學生以下 ¥1,050','https://mt-moiwa.jp/guide/'],
 [/^白色戀人公園/,'付費區：高中生以上 ¥1,200、4 歲～國中生 ¥600，3 歲以下免費','https://www.shiroikoibitopark.jp/park-guide/map.html']];
/* 樂園日的門票佔每日預算多少（花費明細裡說明） */
const PARKFEE={'沖繩':{ids:['junglia'],n:' JUNGLIA',a:8800,c:5940,k:'4～11 歲',fix:1},'東京':{ids:['disney','disneyland','disneysea'],n:'迪士尼',a:8900,c:5300,k:'4～11 歲'},'大阪':{ids:['usj'],n:'環球影城',a:8400,c:5500,k:'4～11 歲'}};
function parkNote(){const P=PARKFEE[S.city];if(!P||!plan||!plan.days)return'';const n=plan.days.filter(d=>d.p&&P.ids.includes(d.p.id)).length;if(!n)return'';const r=RATE0,tw=x=>'NT$'+(Math.round(x*r/10)*10).toLocaleString();return `<br>這趟有 ${n} 天排${P.n}：光門票大人就要 ¥${P.a.toLocaleString()}${P.fix?'':' 起'}（約 ${tw(P.a)}）、${P.k} ¥${P.c.toLocaleString()}${P.fix?'':' 起'}（約 ${tw(P.c)}），${(()=>{let ids=[];try{ids=wishTickets().list.map(x=>x[2])}catch(e){}const D=plan.days.filter(d=>d.p&&P.ids.includes(d.p.id)),c=D.filter(d=>ids.includes(d.p.id)).length,u=D.length-c;const no='這筆沒有算進上面的總價，那天會比每天平均花得多，請自己多抓；在上面「這趟一定要去哪？」勾它，門票就會算進去。';return !u?'你有勾這個樂園，門票已經加進總價，園內吃喝要自己另外抓。':!c?no:`其中 ${c} 天是你勾的，門票已經加進總價；另外 ${u} 天是系統推薦的，`+no})()}`}
const KLOOK_INVITE='https://s.klook.com/c/51KY4EPB3b';
/* Klook 聯盟連結：依位置用不同的廣告編號，後台報表才分得出哪個位置有人下單（t 每天行程的門票、l 先買的票清單、c 租車、a 機場交通） */
const KAD={t:1615103,l:1615241,c:1615242,a:1615243};
const KAFF=(u,k)=>'https://affiliate.klook.com/redirect?aid=146273&aff_adid='+(KAD[k]||KAD.t)+'&k_site='+encodeURIComponent(u);
const KACT=id=>'https://www.klook.com/zh-TW/activity/'+id+'/';
const KAIR={'東京':['Skyliner（成田機場到上野、日暮里）','1410-skyliner-tokyo','NT$427 起'],'大阪':['南海電鐵特急 Rapi:t（關西機場到難波）','599-kansai-airport-namba-train-ticket-osaka','NT$291 起'],'京都':['JR 特急 HARUKA（關西機場到京都）','18400-jr-haruka-airport-express-train-tickets-osaka','NT$328 起'],'名古屋':['名鐵電車（中部機場到名古屋）','15411-central-japan-international-airport-nagoya','NT$187 起'],'首爾':['AREX 機場快線（仁川機場到首爾站）','1163-airport-to-seoul-city-center-arex-train-incheon','NT$278 起']};
function klookRows(){const rows=[],seen={};try{plan.days.forEach((d,i)=>{if(!d.p)return;d.p.spots.forEach((sp,j)=>{const t=sp[0];if(S.who!=='family'&&j>0&&KIDRE.test(t))return;const f=(FEE[S.city]||[]).find(x=>x[3]==='k'&&x[0].test(t)),kl=KL.find(x=>x[0].test(t)&&(!x[3]||x[3]===S.city));const u=f?f[2]:kl?KACT(kl[1]):'';if(!u||seen[u])return;seen[u]=1;const generic=/^開園前|^搭京王線|^搭 ITX/.test(t);rows.push({day:i,name:generic?String(d.p.name).split(/[＋：]/)[0].replace(/一整天|一日$/,''):t.replace(/（.*）$/,''),txt:(f?f[1]:kl[2]).replace(/^.*?：(?=Klook)/,''),u})})})}catch(e){}return rows}
function klookList(){try{if(!plan||!plan.days)return'';const rows=klookRows(),air=KAIR[S.city]&&!(isTYO()&&(S.port==='hnd'||S.from==='TSA'))&&!(S.city==='首爾'&&S.from==='TSA')?KAIR[S.city]:null,car=C().mode==='driving';if(!rows.length&&!air&&!car)return'';const a=(u,k,lab)=>`<a class="maplink" href="${KAFF(u,k)}" target="_blank" rel="noopener sponsored" data-kaff="${k}">${lab} ›</a>`;
 return `<div class="klist"><h3 style="margin:14px 0 2px;font-size:15px">這趟行程可以先在 Klook 買的</h3><p class="note" style="margin:0 0 6px">照你排好的行程列的；先買通常比現場便宜、不用排售票口，價格以 Klook 當天顯示的為準。</p>${rows.map(r=>`<div class="ci"><div><b><button type="button" class="lnk" data-day="${r.day}" style="font:inherit;font-weight:inherit">Day ${r.day+1}</button>・${esc(r.name)}</b><p>${esc(r.txt)}</p>${a(r.u,'l','到 Klook 看')}</div></div>`).join('')}${air?`<div class="ci"><div><b>機場交通・${esc(air[0])}</b><p>Klook 賣 ${air[2]}（2026/12/3 看到的價格），怎麼換票、怎麼搭看商品頁的說明。</p>${a(KACT(air[1]),'a','到 Klook 看')}</div></div>`:''}${car?`<div class="ci"><div><b>租車</b><p>這個城市的行程是照開車排的。Klook 可以一次比各家租車公司的價格，${C().licPrep?'記得帶齊護照、台灣駕照正本、國際駕照紙本和本人信用卡。':'記得帶台灣駕照正本和日文譯本。'}</p>${a('https://www.klook.com/zh-TW/car-rentals/','c','到 Klook 比價')}</div></div>`:''}<p class="note" style="margin:8px 0 0;font-size:12px">${kcode().replace(/<\/?span[^>]*>/g,'')}Klook 是聯盟連結，從這裡買阿康會拿到分潤，價格一樣。</p>${(x=>x?`<button type="button" class="cpy" data-copy="${esc(x.c)}">複製優惠碼 ${esc(x.c)}</button>`:'')(KCODES.find(x=>!!x.kr===KR()&&TODAY<=x.u))}</div>`}catch(e){return''}}
FEE['京都'].push([/^江戶街景拍照/,'太秦映畫村 1 日券：國中生以上 ¥2,800、小學生和 3 歲以上幼兒 ¥1,600，未滿 3 歲免費；17:00 後入場的夜間票 ¥2,000／¥1,300。Klook 賣 NT$461（定價 NT$576，2026/12/1 看到的大人價）','https://www.klook.com/zh-TW/activity/48327-toei-kyoto-studio-park/','k']);
FEE['福岡'].push([/^荷蘭街景/,'豪斯登堡 1 日護照：Klook 賣 NT$1,485 起（定價 NT$1,564）；下午 3 點後入場 NT$1,152 起（2026/12/1 看到的大人價）；3 歲以下免費','https://www.klook.com/zh-TW/activity/7254-huis-ten-bosch-ticket-fukuoka-kumamoto/','k']);
FEE['名古屋']=[
 [/^開園就進去/,'樂高樂園 1 日券：Klook 賣 NT$909 起（2026/12/1 看到的最低價，依日期變動）','https://www.klook.com/zh-TW/activity/44688-legoland-japan-nagoya/','k'],
 [/^南館：企鵝與南極/,'名古屋港水族館：大人和高中生 ¥2,030、中小學生 ¥1,010、4 歲以上幼兒 ¥500；下午 5 點後入館的夜間票 ¥1,620／¥800／¥400（只有特定期間）','https://nagoyaaqua.jp/fee/'],
 [/^名古屋城本丸御殿/,'大人 ¥1,000，國中生以下免費','https://www.nagoyajo.city.nagoya.jp/'],
 [/^東山動物園/,'高中生以上 ¥800，國中生以下免費；跟東山天空塔的共通券 ¥880','https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien/'],
 [/^犬山城/,'一般 ¥1,000、中小學生 ¥200','https://inuyama-castle.jp/'],
 [/^FUJI 名古屋科學館/,'展示室＋天象儀：一般 ¥1,000、高中和大學生 ¥600；只看展示室 ¥500／¥300；國中生以下免費','https://www.ncsm.city.nagoya.jp/visit/visitors_guide/admission.html'],
 [/^豐田產業技術紀念館/,'大人 ¥1,000、大學生 ¥600、國高中生 ¥500、小學生 ¥300','https://www.tcmit.org/visit/admission/']];
FEE['釜山']=[
 [/^尾浦站搭天空膠囊列車/,'天空膠囊列車（算車不算人，單程）：2 人一車 ₩40,000、3 人 ₩45,000、4 人 ₩50,000；改搭海岸列車比較便宜，Klook 賣 NT$240 起（2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/133293-haeundae-blueline-park-ticket-in-busan/','k'],
 [/^SEA LIFE 釜山水族館/,'Klook 賣 NT$478 起（定價 NT$669，2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/1251-sea-life-aquarium-busan/','k'],
 [/^釜山樂天世界/,'Klook 賣 NT$828 起（定價 NT$1,165，2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/75094-lotte-world-busan/','k'],
 [/^Skyline Luge/,'Klook 賣 NT$873 起（定價 NT$892，2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/95929-skyline-luge-ticket-busan/','k'],
 [/^松島海上纜車/,'Klook 賣 NT$471 起（2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/29068-busan-air-cruise-cable-car-ticket/','k'],
 [/^Spa Land/,'Klook 賣 NT$460 起（定價 NT$644，2026/12/1 看到的價格）','https://www.klook.com/zh-TW/activity/33180-spa-land-centum-city-ticket-busan/','k']];
FEE['京都'].push([/^清水寺/,'拜觀費：高中生以上 ¥500、中小學生 ¥200，學齡前免費','https://www.kiyomizudera.or.jp/']);
FEE['福岡'].push([/^九州國立博物館/,'常設展（文化交流展）：一般 ¥700、大學生 ¥350，高中生以下免費；特別展另外收費','https://www.kyuhaku.jp/visit/visit_top.html']);
FEE['名古屋'].push(
 [/^磁浮列車與新幹線/,'磁浮・鐵道館：大人 ¥1,200、中小學和高中生 ¥500、3 歲以上幼兒 ¥200，未滿 3 歲免費','https://museum.jr-central.co.jp/facilities/'],
 [/^吉卜力大倉庫/,'只進大倉庫：大人 ¥2,000、4 歲～小學生 ¥1,000；大倉庫＋全園的大散步券平日 ¥3,300／¥1,650、假日 ¥3,800／¥1,900；3 歲以下免費。全部要先上網預約指定日期','https://ghibli-park.jp/ticket/'],
 [/^名古屋麵包超人兒童博物館/,'1 歲以上都要票，¥2,200～2,400（依日期，大人小孩同價），未滿 1 歲免費','https://www.nagoya-anpanman.jp/guide/']);
FEE['熊本'].push(
 [/^熊本市動植物園/,'高中生以上 ¥500、中小學生 ¥100，學齡前免費','https://www.ezooko.jp/one_html3/pub/default.aspx?c_id=6'],
 [/^格林主題樂園/,'只入園：國中以上 ¥2,000、小學生和 3 歲以上幼兒 ¥1,000；入園＋設施玩到飽：大人 ¥6,200、中小學生 ¥5,200、幼兒 ¥4,000；未滿 3 歲免費','https://www.greenland.co.jp/park/tickets/pass/'],
 [/^阿蘇卡德利動物樂園/,'國中生以上平日 ¥2,600、假日 ¥2,900；小學生 ¥1,400、3 歲以上幼兒 ¥800，未滿 3 歲免費','https://www.cuddly.co.jp/schedule.html']);
const KL=[[/^海遊館$/,'598-osaka-aquarium-kaiyukan-japan','Klook 也有賣海遊館門票，價格依日期變動'],
 [/^teamLab Planets/,'25300-teamlab-planets-toyosu-tokyo-ticket','Klook 賣 NT$775 起（2026/12/3 看到的價格）'],
 [/^teamLab Borderless/,'20707-teamlab-borderless-admission-ticket-tokyo','Klook 賣 NT$732 起（2026/12/3 看到的價格）'],
 [/^哈利波特影城/,'84374-warner-bros-studio-tour-tokyo-making-harry-potter','Klook 賣 NT$1,306 起（2026/12/3 看到的價格）'],
 [/美麗海水族館$/,'1421-churaumi-aquarium-okinawa','Klook 賣 NT$441 起（2026/12/3 看到的價格）'],
 [/^沖繩世界玉泉洞/,'37791-okinawa-world-ticket','Klook 賣 NT$400 起（2026/12/3 看到的價格）'],
 [/^DMM Kariyushi/,'55241-dmm-kariyushi-aquarium-ticket-okinawa','Klook 賣 NT$399 起（2026/12/3 看到的價格）'],
 [/^開園前/,'46604-universal-studios-japan-e-ticket-osaka-qr-code-direct-entry','日本環球影城門票：Klook 賣 NT$1,847 起（2026/12/3 看到的價格，依日期變動）','大阪'],
 [/^開園前/,'695-tokyo-disney-resort-1-day-pass-tokyo','東京迪士尼門票：Klook 賣 NT$1,816 起（2026/12/3 看到的價格，依日期變動）','東京'],
 [/SHIBUYA SKY|澀谷 SKY/,'70672-shibuya-sky-tokyo','Klook 賣 NT$581 起（2026/12/3 看到的價格）'],
 [/^搭京王線出發/,'2276-sanrio-puroland-tokyo','三麗鷗彩虹樂園門票：Klook 賣 NT$733 起（2026/12/3 看到的價格）','東京'],
 [/^晴空塔＋晴空街道/,'41352-tokyo-skytree','晴空塔展望台：Klook 賣 NT$388 起（2026/12/3 看到的價格）','東京']];
/* Klook 後台「授權優惠碼」：可以放網站的公開碼（KOL 專屬碼只能放 IG，不放這裡）。過期自動不顯示。 */
/* ===== Klook 優惠碼：每天只改這裡 =====
   一個代碼一筆：code＝代碼、area＝'jp'（日本城市）或 'kr'（首爾、釜山）、desc＝優惠內容、until＝最後一天（YYYY-MM-DD，含當天）。
   陣列空的、或過了 until，頁尾和卡片的整段優惠文字都不顯示。
   text＝畫面上整句照寫（有填就只顯示這句，不另外加任何說明）；沒填 text 時才用 desc 組成舊格式。
   例：{code:'ABCD1234',area:'jp',until:'2026-12-31',text:'Klook ○○ 9 折，結帳輸入 ABCD1234，至 2026/12/31，以結帳頁為準'} */
const KLOOK_CODES=[
  {code:'NEWAID15OFFTNA',area:'jp',until:'2027-03-07',
   text:'Klook 精選日本行程與活動 85 折，最高折 USD 10，結帳輸入 NEWAID15OFFTNA，限指定商品、每人限用一次，至 2027/3/7，以結帳頁為準'}
];
const KCODES=KLOOK_CODES.filter(x=>x&&x.code).map(x=>({c:x.code,kr:x.area==='kr'?1:0,t:x.desc||'',full:x.text||'',u:x.until||'0000-00-00'}));
function kcode(){try{const x=(CTRY0()==='日本'||CTRY0()==='韓國')?KCODES.find(x=>!!x.kr===KR()&&TODAY<=x.u):null;if(x&&x.full)return `<span class="feek">${esc(x.full).split(esc(x.c)).join(`<b style="letter-spacing:.04em">${esc(x.c)}</b>`)}${/[。！？]$/.test(x.full)?'':'。'}</span>`;return x?`<span class="feek">Klook 這週的優惠碼 <b style="letter-spacing:.04em">${x.c}</b>：${x.t}（到 ${+x.u.slice(5,7)}/${+x.u.slice(8)}，限台灣會員、每人一次、數量有限${x.kr?'':'，JR 車票和快速通關不適用'}）。</span>`:''}catch(e){return''}}
function feeOf(title){const L=FEE[S.city]||[];if(!title)return'';const f=L.find(x=>x[0].test(title)),kl=KL.find(x=>x[0].test(title)&&(!x[3]||x[3]===S.city));if(!f&&!kl)return'';const k=f&&f[3]==='k';const note=`<span class="feek">Klook 是聯盟連結，從這裡買阿康會拿到分潤，價格一樣。第一次用 Klook？<a href="${KLOOK_INVITE}" target="_blank" rel="noopener sponsored">用邀請連結註冊，拿 NT$80 優惠碼 ›</a></span>`;const ka=(u,lab)=>`<a href="${KAFF(u)}" target="_blank" rel="noopener sponsored" data-kaff="1">${lab} ›</a>`;
 let h=f?`<b>門票</b>${esc(f[1])} ${k?ka(f[2],'Klook'):`<a href="${f[2]}" target="_blank" rel="noopener">官網 ›</a>`}`:'';
 if(kl&&!k)h+=`${f?'<br>':'<b>門票</b>'}${esc(kl[2])} ${ka('https://www.klook.com/zh-TW/activity/'+kl[1]+'/','Klook')}`;
 return `<div class="fee">${h}${k||kl?kcode()+note:''}</div>`}

/* ---------- 連鎖店：依住宿、行程挑分店（2026/12/2 Google 地圖查證分店與營業時間） ---------- */
const CHAIN={'東京':{
 '唐吉訶德':{b:{
   asakusa:['唐吉訶德 淺草店','ChIJoTFLi7-OGGARzurWx-XRFYg','24 小時'],
   ueno:['唐吉訶德 上野店','ChIJm32JTyCMGGARUkmHPgH1t5c','9:00～凌晨 4:00'],
   akiba:['唐吉訶德 秋葉原店','ChIJ7S15lB2MGGARvsUPQb9by7c','24 小時'],
   ginza:['唐吉訶德 銀座本館','ChIJE1wGD-iLGGARyisyYKXJcV8','24 小時'],
   shinjuku:['唐吉訶德 新宿歌舞伎町店','ChIJPbnq29mMGGARKCnQB1AFg4U','24 小時'],
   ikebukuro:['唐吉訶德 池袋東口站前店','ChIJn3pW72eNGGARHEb7XODgDSM','24 小時'],
   kinshicho:['唐吉訶德 錦糸町北口店','ChIJRcKWpHOJGGARW2Sbr2Y6OBA','9:00～凌晨 4:00'],
   uguisu:['唐吉訶德 鶯谷店','ChIJlyr4DgCPGGAR9oQABOZWzK0','8:00～凌晨 1:00'],
   gotanda:['唐吉訶德 五反田店','ChIJoexkgEOLGGARcYPcI5CGtUE','8:00～凌晨 1:00'],
   shibuya:['MEGA 唐吉訶德 澀谷本店','','24 小時']},
  stay:{ueno:['ueno'],nippori:['uguisu','JR 1 站到鶯谷，店比較小；要逛大間的去上野店'],asakusa:['asakusa'],kinshicho:['kinshicho'],tokyo:['ginza'],shinjuku:['shinjuku'],ikebukuro:['ikebukuro'],hama:['gotanda','品川搭山手線 2 站；住濱松町的話去銀座本館比較近'],maihama:['ginza','舞濱附近沒有，進市區那天順路去']},
  plan:{asakusa:'asakusa',ueno:'ueno',akiba:'akiba',ginza:'ginza',shinjuku:'shinjuku',ikebukuro:'ikebukuro',shibuya:'shibuya'}},
 'Bic Camera／友都八喜':{b:{
   akiba:['友都八喜 Akiba（秋葉原）','ChIJGU_M2aeOGGARdnOLcMYXuXs','9:30～22:00'],
   ueno:['友都八喜 上野','ChIJidcIap6OGGARutbJ2TK-8fQ','9:30～22:00'],
   kinshicho:['友都八喜 錦糸町','ChIJfxjo-9eIGGARGm0sgkjXR6Y','9:30～22:00'],
   yurakucho:['Bic Camera 有樂町店','ChIJ0dtyq_qLGGARUzYbCCXz1Ic','10:00～22:00'],
   shinjuku:['友都八喜 新宿西口本店','ChIJh9EUPNGMGGAR1Q9xRKA2-TA','9:30～22:00'],
   ikebukuro:['Bic Camera 池袋本店','ChIJXzAaDWeNGGARP_PwfI4ooXA','10:00～22:00']},
  stay:{ueno:['ueno'],nippori:['ueno','JR 2 站到上野'],asakusa:['akiba','筑波快線 2 站到秋葉原'],kinshicho:['kinshicho'],tokyo:['yurakucho'],shinjuku:['shinjuku'],ikebukuro:['ikebukuro'],hama:['yurakucho','濱松町搭 JR 2 站到有樂町'],maihama:['yurakucho','舞濱附近沒有大型電器行，進市區那天順路去，在東京站隔壁的有樂町站']},
  plan:{akiba:'akiba',ueno:'ueno',ginza:'yurakucho',shinjuku:'shinjuku',ikebukuro:'ikebukuro'}}}};
function chainOf(n){const c=CHAIN[S.city];return c&&c[n]||null}
function chLink(br){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(br[3]||br[0])+(br[1]?'&query_place_id='+br[1]:'')}
function chainDay(n,id){const c=chainOf(n);return !!(c&&id&&c.plan[id])}
function ebBr(x,id){const c=chainOf(x[0]);const k=c&&id&&c.plan[id];return k?c.b[k]:null}
function ebHref(x,id){const b=ebBr(x,id);return b?chLink(b):gmq(x[0])}
function ebName(x,id){const b=ebBr(x,id);return b?b[0]:x[0]}
function ebSub(x,id){const b=ebBr(x,id);let mid=false;try{mid=id==='senaga'&&/機場/.test(b[0])&&plan.days.some(d=>d.p&&d.p.id==='senaga'&&d.p._mid)}catch(e){}return b?[mid?'回家那天到機場再買（今天不經過機場）':'今天這區就有',b[2]].filter(Boolean).join('・'):(x[2]||'')}
function chainRows(x,ic){ic=ic||'買';const c=chainOf(x[0]);let sid='';try{sid=baseOf()}catch(e){}const st=c.stay&&c.stay[sid],sn=((STAYS.find(s=>s.id===sid)||{}).name||'').replace(/（.*）/,'');
 const desc=(c.d!==undefined?c.d:(x[2]||'')).replace(/[，,]?\s*24 小時/,'');
 const pic=(k=>k?`<span class="wk" data-wk="${esc(k)}" data-nocap="1"></span>`:'')(wkAuto('E|',x[0],x[2]));
 const one=(br,sub,first)=>`<a class="ebr" href="${esc(chLink(br))}" target="_blank" rel="noopener"><span class="ebi">${first?pic:''}<span class="tg ${ic==='吃'?'te':'tb'}">${ic}</span></span><span><b>${esc(br[0])}</b><small>${esc(sub)}</small></span><span class="chev">›</span></a>`;
 const out=[],seen=new Set();
 if(st){const br=c.b[st[0]];seen.add(st[0]);out.push(one(br,[st[1]?'':'離你住的'+sn+'最近',br[2],st[1],desc].filter(Boolean).join('・'),true))}
 else if(c.def){const br=c.b[c.def];seen.add(c.def);out.push(one(br,[br[2],desc].filter(Boolean).join('・'),true))}
 ((typeof plan!=='undefined'&&plan&&plan.days)||[]).forEach((d,i)=>{const k=d.p&&c.plan[d.p.id];if(k&&!seen.has(k)&&seen.size<3){seen.add(k);out.push(one(c.b[k],[`行程順路：第 ${i+1} 天去${d.p.area||d.p.name}會經過`,c.b[k][2]].filter(Boolean).join('・'),!out.length))}});
 return out.length?out.join(''):`<a class="ebr" href="${esc(gmq(x[0]))}" target="_blank" rel="noopener"><span class="ebi">${pic}<span class="tg ${ic==='吃'?'te':'tb'}">${ic}</span></span><span><b>${esc(x[0])}</b><small>${esc(x[2]||'')}</small></span><span class="chev">›</span></a>`}
CHAIN['大阪']={
 '道頓堀唐吉訶德':{d:'藥妝零食',b:{dotonbori:['唐吉訶德 道頓堀店（有摩天輪那間）','ChIJzTcpYBTnAGARRj0CBKJJsSY','24 小時'],umeda:['唐吉訶德 梅田本店','ChIJjcj6Z5PmAGARU90PonEJIls','24 小時'],shinsekai:['MEGA 唐吉訶德 新世界店','ChIJo2euN2DnAGAR8ilASZl6hR0','8:00～凌晨 5:00']},
  stay:{namba:['dotonbori'],umeda:['umeda'],tennoji:['shinsekai','通天閣旁邊'],usj:['umeda','環球影城周邊沒有，進市區那天順路去']},plan:{dotonbori:'dotonbori',shinsekai:'shinsekai',umeda:'umeda'}},
 '梅田 Yodobashi':{d:'家電、相機、玩具',b:{umeda:['友都八喜 梅田','ChIJF4pM_Y3mAGARtA_Kf1KIKPg','9:30～22:00'],namba:['Bic Camera 難波店','ChIJddTF62nnAGARhhyQ-LE9AgM','10:00～22:00']},
  stay:{namba:['namba'],umeda:['umeda'],tennoji:['namba','地鐵御堂筋線 3 站到難波'],usj:['umeda','環球影城周邊沒有，進市區那天順路去']},plan:{umeda:'umeda',dotonbori:'namba'}},
 '551 蓬萊肉包':{d:'大阪人的伴手禮，熱的最好吃',b:{namba:['551 蓬萊 本店（難波）','ChIJdZFNUxPnAGARewk2xIG6bR0','10:00～21:30，週二休'],umeda:['551 蓬萊 JR 大阪站中央口店','ChIJy1pGdo3mAGARdwilOj5Eezk','10:00～21:00'],tennoji:['551 蓬萊 天王寺站店','ChIJu6X6UPDdAGARg3sV2AZ_AnE','10:00～20:30']},
  stay:{namba:['namba'],umeda:['umeda'],tennoji:['tennoji'],usj:['umeda','在 JR 大阪站轉車時買']},plan:{dotonbori:'namba',umeda:'umeda',tsuruhashi:'tennoji'}},
 '利久牛舌':{d:'厚切牛舌',def:'umeda',b:{umeda:['利久牛舌 JR 大阪站 Eki Marché 店','ChIJ6yuRso3mAGARSgquk0iOMiA','11:00～23:00']},stay:{umeda:['umeda']},plan:{umeda:'umeda'}}};
CHAIN['名古屋']={
 '唐吉訶德 榮本店':{d:'藥妝零食',b:{sakae:['唐吉訶德 榮本店','ChIJg23hatRwA2ARD1FhEcQbp30','24 小時']},
  stay:{nagoya:['sakae','名古屋站附近沒有，地鐵東山線 2 站到榮'],sakae:['sakae'],kanayama:['sakae','地鐵名城線 4 站到榮']},plan:{sakae:'sakae'}},
 '矢場とん 味噌豬排':{d:'名古屋代表',b:{honten:['矢場とん 矢場町本店','ChIJeUhI_NNxA2ARSBP5UM663A0','11:00～21:00'],esca:['矢場とん 名古屋站 Esca 店','ChIJGbVJGuZ2A2ARbbWJAjLbez8','11:00～21:30'],kanayama:['昔の矢場とん Asunal 金山店','ChIJY2w42_V3A2ARzSpQ3Q2qCgw','11:00～23:00，平日 15:00～17:00 休息']},
  stay:{nagoya:['esca'],sakae:['honten','地鐵名城線 1 站到矢場町'],kanayama:['kanayama']},plan:{sakae:'honten',castle:'honten'}},
 '世界の山ちゃん 手羽先':{d:'胡椒炸雞翅',b:{honten:['世界の山ちゃん 本店（榮）','ChIJp0yes9pwA2ARC4GsdK2ts1Y','平日 16:00～23:15'],meieki:['世界の山ちゃん 名古屋站太閤通口店','ChIJ76XDklN3A2ARiq_7ijsi-JI','11:30～凌晨 0:15'],kanayama:['世界の山ちゃん 金山總本店','ChIJVSlUy61wA2ARXC5dL968IYk','平日 17:00～23:15']},
  stay:{nagoya:['meieki'],sakae:['honten'],kanayama:['kanayama']},plan:{sakae:'honten'}}};
CHAIN['沖繩']={
 '唐吉訶德 國際通店':{d:'藥妝零食',b:{naha:['唐吉訶德 國際通店','ChIJNcZYDXpp5TQR022qR4dmEnw','9:00～凌晨 5:00'],ginowan:['MEGA 唐吉訶德 宜野灣店','ChIJFSWbz8ps5TQRX09N2AgEhvU','9:00～凌晨 5:00'],nago:['MEGA 唐吉訶德 名護店','ChIJv5jYhPlV5DQRSNV-E1YhtHQ','9:00～凌晨 2:00']},
  stay:{naha:['naha'],chatan:['ginowan','從北谷往南開車，店很大'],onna:['nago','往北開到名護市區'],motobu:['nago','在名護市區']},plan:{naharoute:'naha'}},
 'Blue Seal 冰淇淋':{d:'紅芋、鹽金楚糕口味',b:{naha:['Blue Seal 國際通店','ChIJ69DVZ3dp5TQRIuEiLckkA1M','10:00～23:00'],chatan:['Blue Seal Depot Island 店（美國村）','ChIJReXHeAUT5TQRsRAMPjuInjM','11:00～21:00'],nago:['Blue Seal 名護店','ChIJg40VHIJV5DQR07ihYsIyF9c','10:00～21:00']},
  stay:{naha:['naha'],chatan:['chatan'],onna:['nago','在名護海邊，去美麗海的路上'],motobu:['nago','在名護海邊']},plan:{naharoute:'naha',american:'chatan',churaumi:'nago',kouri:'nago'}},
 'A&W 漢堡、沙士':{d:'沖繩限定美式速食',b:{naha:['A&W 國際通松尾店','ChIJPfTajJ1p5TQRRJriQfkOYwo','9:00～21:00'],chatan:['A&W 美濱店（美國村）','ChIJlftSOwQT5TQRvGExdZxaTdg','9:00～凌晨 0:00'],nago:['A&W 名護店','ChIJ4yXi7YNV5DQRdXlsIrDFzMw','6:00～凌晨 1:00']},
  stay:{naha:['naha'],chatan:['chatan'],onna:['nago','在名護，去美麗海的路上'],motobu:['nago','在名護']},plan:{naharoute:'naha',american:'chatan',churaumi:'nago',kouri:'nago'}}};

CHAIN['東京']['利久牛舌']={d:'仙台厚切牛舌',b:{tokyo:['利久牛舌 東京站 Gransta 八重洲店','ChIJw36KF0RRGGARhbogv5VxMCI','11:00～22:00'],shibuya:['利久牛舌 澀谷 Hikarie 店','ChIJc_r4wV6LGGAR6WuKXZsOKpI','11:00～23:00'],ikebukuro:['利久牛舌 Esola 池袋店','ChIJrfZ4CF2NGGARPktVtYDioVI','11:00～22:00'],shinjuku:['利久牛舌 新宿 Lumine EST 店','ChIJBZj3ptCMGGARCiLl7f3Ni-4','平日 11:00～21:00、週末到 22:00'],ueno:['利久牛舌 PARCO_ya 上野店','ChIJt7jaAKCOGGAR6LBiQNZwYUY','11:00～22:00']},
 stay:{ueno:['ueno'],nippori:['ueno','JR 2 站到上野'],asakusa:['ueno','地鐵銀座線 3 站到上野'],kinshicho:['tokyo','JR 總武快速線到東京站'],tokyo:['tokyo'],shinjuku:['shinjuku'],ikebukuro:['ikebukuro'],hama:['tokyo','JR 到東京站'],maihama:['tokyo','JR 京葉線到東京站']},plan:{shibuya:'shibuya',ginza:'tokyo',ueno:'ueno',shinjuku:'shinjuku',ikebukuro:'ikebukuro'}};
CHAIN['北海道']={
 '根室花丸 迴轉壽司':{d:'迴轉壽司',b:{stellar:['根室花丸 JR Tower Stellar Place 店（札幌站）','ChIJo4R12HQpC18RMlI-QkjBrEc','11:00～22:00'],cocono:['根室花丸 COCONO SUSUKINO 店','ChIJWwgmO_YpC18RM0sWaNAfRjk','11:00～21:00'],miredo:['根室花丸 miredo 店（札幌站南邊）','ChIJHydGiMwpC18RTycKO6jR04M','11:00～22:00']},
  stay:{sapporo:['stellar'],susukino:['cocono'],otaru:['stellar','小樽沒有，去札幌那天吃']},plan:{odori:'miredo'}},
 'KINOTOYA 起司塔':{d:'起司塔、霜淇淋',b:{daimaru:['KINOTOYA 大丸札幌店（札幌站）','ChIJlQ0mLnUpC18Riohyc_52D2E','10:00～20:00'],odori:['KINOTOYA Café 大通公園店','ChIJkzLD35wpC18RTxpPxh8yDgU','10:00～20:00']},
  stay:{sapporo:['daimaru'],susukino:['odori','地鐵 1 站到大通'],otaru:['daimaru','在札幌站，去札幌那天買']},plan:{odori:'odori'}}};
CHAIN['京都']={
 '伊藤久右衛門':{d:'宇治抹茶甜點',b:{kyotost:['伊藤久右衛門 京都站前店','ChIJ4YuMFq8IAWARn09clZonaTo','10:30～18:30'],gion:['伊藤久右衛門 祇園四條店','ChIJqwUUUiQJAWAR4-SxiOZ8Oa4','10:30～18:30'],uji:['伊藤久右衛門 宇治本店','ChIJ0YWlmwsRAWARqE4O5igHGMs','10:00～18:00']},
  stay:{kyotost:['kyotost'],kawara:['gion','過鴨川到祇園四條'],karasuma:['gion','在祇園四條站旁']},plan:{uji:'uji',kiyomizu:'gion'}},
 '中村藤吉':{d:'抹茶甜點',b:{kyotost:['中村藤吉 京都站店（JR 伊勢丹 3 樓）','ChIJKRpFOpoIAWAR6-4nFaJQz5A','11:00～21:00'],uji:['中村藤吉 宇治本店','ChIJsY2yLgkRAWARRxd0gBbV7XI','10:00～17:30']},
  stay:{kyotost:['kyotost'],kawara:['kyotost','市區只有京都站這間'],karasuma:['kyotost','市區只有京都站這間']},plan:{uji:'uji'}}};
CHAIN['福岡']={
 '一蘭總本店':{d:'豚骨拉麵',def:'honten',b:{honten:['一蘭 總本店（中洲）','ChIJSc8jdZORQTURu6BMwxrKbGg','24 小時'],tenjin:['一蘭 天神西通店','ChIJMY-U-oWRQTURk-QQ1fuyMFs','24 小時'],hakata:['一蘭 博多店（博多站前地下街）','ChIJw8CTf8eRQTURWPqyJLmyxkc','']},
  stay:{hakata:['hakata'],tenjin:['tenjin'],nakasu:['honten']},plan:{canal:'honten',tenjinshop:'tenjin'}},
 'Shin Shin 拉麵':{d:'博多豚骨',def:'tenjin',b:{tenjin:['Shin Shin 天神本店','ChIJaVDnv46RQTURWuJE01tjUGk','11:00 開到深夜，週三休'],hakata:['Shin Shin 博多 Deitos 店（博多站）','ChIJJZ8gdsiRQTURSesMNntag-8','11:00～23:00']},
  stay:{hakata:['hakata'],tenjin:['tenjin'],nakasu:['tenjin','地鐵 1 站到天神']},plan:{tenjinshop:'tenjin'}}};

CHAIN['釜山']={
 '古來思魚糕 海雲台店':{d:'釜山最有名的魚糕店',b:{hae:['古來思魚糕 海雲台店','','9:00～21:00','고래사어묵 해운대점'],bujeon:['古來思魚糕 釜田本店（西面旁）','','7:00～19:00','고래사어묵 부전본점'],nampo:['古來思魚糕 南浦店','','平日 9:00～19:30','고래사어묵 남포점']},
  stay:{hae:['hae'],seo:['bujeon','釜田市場旁，地鐵 1 號線釜田站'],nam:['nampo'],gwa:['hae','地鐵 2 號線到海雲台站']},plan:{haeundae:'hae',sealife:'hae',nampo:'nampo',medbeauty:'bujeon'}}};
CHAIN['名古屋']['Komeda 咖啡早餐']={b:{esca:['Komeda 珈琲店 Esca 店（名古屋站）','','7:00～22:00','コメダ珈琲店 エスカ店'],bino:['Komeda 珈琲店 BINO 榮店','','7:30～23:00','コメダ珈琲店 BINO栄店'],kanayama:['Komeda 珈琲店 金山站北口店','','7:00～22:00','コメダ珈琲店 金山駅北口店']},
  stay:{nagoya:['esca'],sakae:['bino'],kanayama:['kanayama']},plan:{sakae:'bino'}};
CHAIN['名古屋']['味仙 台灣拉麵']={d:'名古屋才有的辣拉麵',b:{jr:['味仙 JR 名古屋站店','','11:00～22:30','味仙 JR名古屋駅店'],yaba:['矢場味仙（大須）','','11:30～14:00、17:00～凌晨 1:00','矢場味仙'],sumiyoshi:['味仙 住吉店（榮）','','17:30～23:30，週日休','味仙 住吉店 名古屋']},
  stay:{nagoya:['jr'],sakae:['sumiyoshi','只開晚上；中午想吃去矢場味仙'],kanayama:['yaba','金山附近沒有，地鐵名城線 3 站到矢場町']},plan:{castle:'yaba',sakae:'sumiyoshi'}};

/* ---------- 最常踩的雷（行前準備頁） ---------- */
function pitfalls(){const kid=(S.kids||[]).length>0,jp=typeof ISJP==='function'?ISJP():!KR();
 const L=C().pitfalls?C().pitfalls:jp?[
  ['訂位','吉卜力美術館、吉卜力公園、迪士尼和環球影城的票都要先上網買指定日期，熱門日子現場買不到。','4 個人以上吃晚餐（燒肉、居酒屋）先訂位，日本店小，現場等很久。'],
  ['交通','一落地先把交通卡儲值 ¥3,000 以上，或用 iPhone 的 Apple Pay 加值，免得卡在閘門。','地鐵一日券不能搭 JR 和私鐵；特急列車要另外買特急券。'],
  ['行李','新幹線帶三邊合計超過 160 公分的行李，要先訂「附特大行李放置處」的座位，沒訂會加收 ¥1,000。','回程手提行李的液體每瓶不能超過 100ml：化妝水、布丁、果凍、味噌都要放托運。'],
  ['現金','拉麵店的食券機、寺廟拜觀費、路邊小店很多只收現金。','公車和很多售票機不收萬圓鈔，先在超商買東西找開，身上留幾張千圓鈔和零錢。'],
  ['網路','用 eSIM 的人，上飛機前把台灣門號的「數據漫遊」關掉，回來才不會收到漫遊帳單。','人多的車站（新宿、梅田）訊號會變慢，飯店地址和訂房資料先截圖。'],
  ['排隊','全部的人到齊才能排，不能一個人先排、其他人晚點再插進來。','拉麵店常常是先在店裡買食券再出來排，先看門口的告示。'],
  ...(kid?[['帶小孩','冬天室內和電車暖氣很強，穿薄長袖加好脫的外套，不要穿厚毛衣。','餐廳不能自己拿外食出來吃，副食品和小孩零食先問店員。']]:[])
 ]:[
  ['交通','T-money 交通卡只能用現金儲值，一落地先換一點韓元。','Google 地圖在韓國的導航不完整，另外裝 Naver Map 或 Kakao Map 比較準。'],
  ['現金','傳統市場、地下街小店和路邊攤多半只收現金。','百貨、餐廳、便利商店幾乎都能刷卡。'],
  ['行李','回程手提行李的液體每瓶不能超過 100ml：化妝水、精華液、面膜要放托運。','辣醬、泡菜算液體和膏狀，一樣要托運。'],
  ['網路','用 eSIM 的人，上飛機前把台灣門號的「數據漫遊」關掉。','飯店的韓文地址先截圖，計程車司機看韓文比較快。']];
 return `<details class="card pitf"><summary><b>台灣人最常踩的雷</b><span>${L.length} 類，出發前看一次</span></summary>${L.map(x=>`<div class="pfr"><i>${x[0]}</i><p>${esc(x[1])}</p><p>${esc(x[2])}</p></div>`).join('')}</details>`}

/* ---------- Gemini 12/2 查的第三批分店 ---------- */
Object.assign(CHAIN['大阪'],{
 '神座拉麵':{d:'白菜湯頭的大阪拉麵',b:{dot:['神座拉麵 道頓堀本店','','10:00～隔天 8:00','どうとんぼり神座 道頓堀本店'],lucua:['神座拉麵 LUCUA 大阪店（梅田）','','11:00～23:00','どうとんぼり神座 ルクア大阪店'],mio:['神座拉麵 天王寺 MIO Plaza 店','','11:00～23:00','どうとんぼり神座 天王寺MIOプラザ店']},
  stay:{namba:['dot'],umeda:['lucua'],tennoji:['mio'],usj:['lucua','在 JR 大阪站樓上，進市區那天順路去']},plan:{dotonbori:'dot',umeda:'lucua',tsuruhashi:'mio'}},
 '京都勝牛':{d:'炸牛排',b:{namba:['京都勝牛 難波站前店','','11:00～22:00','牛カツ京都勝牛 なんば駅前店'],umeda:['京都勝牛 梅田店','','11:00～22:00','牛カツ京都勝牛 梅田']},
  stay:{namba:['namba'],umeda:['umeda'],tennoji:['namba','地鐵御堂筋線 3 站到難波'],usj:['umeda','進市區那天順路去']},plan:{dotonbori:'namba',umeda:'umeda'}}});
Object.assign(CHAIN['沖繩'],{
 'Potama 豬肉蛋飯糰':{d:'早餐排隊名店',b:{makishi:['Potama 牧志市場店（國際通旁）','','7:00～20:00','ポーたま 牧志市場店'],chatan:['Potama 北谷美國村店','','7:00～20:00','ポーたま 北谷アメリカンビレッジ店'],air:['Potama 那霸機場國際線店','','7:00～20:00','ポーたま 那覇空港国際線フードコート店']},
  stay:{naha:['makishi'],chatan:['chatan'],onna:['chatan','往南到美國村'],motobu:['air','北部沒有分店，回程在機場吃']},plan:{naharoute:'makishi',american:'chatan',senaga:'air'}}});
Object.assign(CHAIN['北海道'],{
 '一幻 蝦湯拉麵':{d:'新千歲機場國內線 3 樓也有分店（9:00～21:00）',def:'honten',b:{honten:['一幻 蝦湯拉麵 總本店（薄野南邊）','','11:00～凌晨 3:00','えびそば一幻 総本店']},stay:{susukino:['honten']},plan:{}},
 'LeTAO 起司蛋糕':{d:'雙層起司蛋糕；新千歲機場國內線 2 樓也買得到（8:00～20:00）',def:'otaru',b:{otaru:['LeTAO 小樽本店','','9:00～18:00','小樽洋菓子舗ルタオ本店']},stay:{otaru:['otaru']},plan:{otaru:'otaru'}}});
Object.assign(CHAIN['京都'],{
 '茶之菓（Malebranche）':{d:'抹茶夾心餅「茶之菓」',b:{st:['Malebranche 京都站八條口店','','9:00～20:00','マールブランシュ 八条口店'],kiyo:['Malebranche 清水坂店','','9:00～18:00','マールブランシュ 清水坂店'],ara:['Malebranche 嵐山店','','10:00～17:00','マールブランシュ 嵐山店']},
  stay:{kyotost:['st'],kawara:['st','回程在京都站買'],karasuma:['st','回程在京都站買']},plan:{kiyomizu:'kiyo',arashiyama:'ara',railway:'st'}}});

/* ---------- 高雄出發的臨時出發機票（Gemini 12/2 用 Google 航班查，12/9 去 12/13 回、直飛、1 人來回含稅） ---------- */
const LMK={TYO:{cheap:['捷星日本 14:00 起飛、18:30 到成田',9428],am:['泰國亞洲航空 08:15 起飛、12:30 到成田',10340],fsc:['中華航空 13:05 起飛、17:25 到成田',12910],h:[]},
 KIX:{cheap:['亞洲航空 09:00 起飛、13:10 到關西',9959],am:['亞洲航空 09:00 起飛、13:10 到關西',9959],fsc:['中華航空 15:25 起飛、19:10 到關西',14193],h:[]},
 FUK:{cheap:['台灣虎航 14:25 起飛、17:55 到福岡',23880],am:['台灣虎航 14:25 起飛、17:55 到福岡',23880],fsc:['長榮航空 15:30 起飛、18:55 到福岡',37818],h:[]},
 OKA:{cheap:['捷星日本 14:35 起飛、17:15 到那霸',8525],am:['台灣虎航 09:45 起飛、12:30 到那霸',8715],fsc:['中華航空 15:50 起飛、18:30 到那霸',12082],h:[]},
 KMJ:{cheap:['中華航空 07:30 起飛、10:45 到熊本',18671],am:['中華航空 07:30 起飛、10:45 到熊本',18671],fsc:['中華航空 07:30 起飛、10:45 到熊本',18671],h:[]},
 PUS:{cheap:['濟州航空 17:05 起飛、20:35 到釜山',8781],am:['釜山航空 15:00 起飛、18:25 到釜山',9390],fsc:null,h:[]}};
function LMF(){return S.from==='KHH'?LMK:LM}
function LMFROM(){return S.from==='KHH'?'高雄':'桃園'}


/* ---------- 第四批：只有一間要去的本店（12/2 用 Google 地圖查） ---------- */
(function(){const A=(c,o)=>{CHAIN[c]=Object.assign(CHAIN[c]||{},o)};
 const keika={'桂花拉麵 本店':{def:'h',b:{h:['桂花拉麵 本店（花畑町）','ChIJDwJkFg30QDUR6MhVy7e24wk','11:00～24:00（五六到 1:00、日到 20:00）']},stay:{},plan:{}},
  '黑亭拉麵':{def:'h',b:{h:['黑亭 本店（二本木）','ChIJq6oOuPX0QDURYu8_pGXuLfI','10:30～20:30（六日到 21:00）']},stay:{},plan:{}}};
 A('熊本',keika);A('福岡',keika);
 A('福岡',{'茅乃舍 高湯包':{d:'高湯包，博多站 1 樓伴手禮區',def:'h',b:{h:['久原本家 茅乃舍 博多站 DEITOS 店','ChIJ3971eciRQTURlMNrE-kkJTM','8:00～21:00']},stay:{},plan:{}},
  '鈴懸 和菓子':{d:'和菓子，本店在中洲川端站旁',def:'h',b:{h:['鈴懸 本店','ChIJ6zU6eMiRQTUR7EQ8viREEcc','9:00～19:00']},stay:{},plan:{}}});
 A('北海道',{'六花亭 札幌本店':{def:'h',b:{h:['六花亭 札幌本店','ChIJN5rQlZ8pC18RHrY67ROV2mo','10:00～17:30，週三休']},stay:{},plan:{}}});
 A('京都',{'祇園辻利':{def:'h',b:{h:['祇園辻利 祇園本店','ChIJgUSxvcEIAWARtAne1lj8VmM','10:30～20:00']},stay:{},plan:{}}});
 A('大阪',{'蟹道樂 道頓堀本店':{def:'h',b:{h:['蟹道樂 道頓堀本店','ChIJVVVFgBPnAGARLbCliBbVOI8','11:00～22:00']},stay:{},plan:{}}});
 A('沖繩',{'Calbee+ 國際通':{def:'h',b:{h:['Calbee+ 沖繩國際通店','ChIJi2e1WHpp5TQRwcwyeQEO5WY','10:00～21:00']},stay:{},plan:{}}});
})();

/* ---------- 親子徽章（12/2 逐筆對過官方網站；對不到官網的淺草寺、上野動物園、伏見稻荷先不顯示） ---------- */
const KIDB={
 '東京':[[/迪士尼樂園|迪士尼海洋/,['推車可進，園內可租','有哺乳室（嬰兒中心）','廁所有尿布台']]],
 '大阪':[[/環球影城/,['推車可進，園內可租（¥1,100）','廁所有尿布台']],[/^海遊館/,['有電梯路線','有哺乳室']]],
 '沖繩':[[/美麗海水族館/,['有哺乳室（3 樓入口、2 樓）','部分廁所有尿布台'],'推車可以在海洋博公園的停車場和服務中心免費借，數量有限']],
 '京都':[[/清水寺/,['!入口到本堂是長階梯','有沒有階梯的繞行參拜路線'],'推車走繞行路線比較慢，小小孩用背巾比較輕鬆']]};
KIDB['大阪']=KIDB['大阪'].concat(KIDB['京都']);
function kidOf(title){try{if(S.who!=='family'||!(S.kids||[]).length)return'';const L=KIDB[S.city];if(!L||!title)return'';const f=L.find(x=>x[0].test(title));if(!f)return'';return `<div class="kidb">${f[1].map(t=>t[0]==='!'?`<i class="n">${esc(t.slice(1))}</i>`:`<i>${esc(t)}</i>`).join('')}${f[2]?`<small>${esc(f[2])}</small>`:''}</div>`}catch(e){return''}}

/* ---------- 交通票券回不回本（票價 12/2 對過官網或官方公告） ---------- */
const RAILPASS={
 '東京':[['Tokyo Subway Ticket（東京地鐵＋都營地鐵）','24 小時 ¥1,000、48 小時 ¥1,500、72 小時 ¥2,000，兒童半價（2026/3/14 起的新價格）','24 小時券一天要搭 6 趟以上才划算；72 小時券平均一天 4 趟以上才划算。不能搭 JR（山手線、去迪士尼的京葉線都是 JR）。一天只跑 2～3 個地方就直接刷 Suica。','https://www.tokyometro.jp/tst/index.html']],
 '大阪':[['HARUKA 單程優惠票（外國旅客）','關西機場到天王寺 ¥1,600、大阪／新大阪 ¥1,900、京都 ¥2,700（2026/11/1 漲價後）','住難波、心齋橋的人搭南海電鐵比較順，不用買這張；住梅田或要直接去京都才需要。','https://www.westjr.co.jp/travel-information/tc/tickets-passes/oneway/haruka/']],
 '京都':[['地鐵・巴士一日券','大人 ¥1,100、兒童 ¥550','市巴士一趟約 ¥230，一天搭 5 趟以上才划算；只去 2～3 個點就刷 ICOCA。','https://ja.kyoto.travel/feature/traffic/ticket.php'],
  ['HARUKA 單程優惠票（外國旅客）','關西機場到京都 ¥2,700（2026/11/1 漲價後）；一般票自由席 ¥3,060','比一般票便宜 ¥360，在台灣先上網買、到機場換票。','https://www.westjr.co.jp/travel-information/tc/tickets-passes/oneway/haruka/']],
 '福岡':[['福岡市地鐵一日券','大人 ¥640、兒童 ¥320','搭 3 趟以上就划算。用信用卡感應進出站，一天最多也只扣 ¥640，不用特地買票。','https://subway.city.fukuoka.lg.jp/']],
 '沖繩':[['單軌電車 Yui Rail 自由乘車券','24 小時 ¥1,000、48 小時 ¥1,800，兒童半價','從購買時間起算 24／48 小時。只在那霸市區、沒租車的那一兩天才用得到；首里城門票可以折扣。','https://www.yui-rail.co.jp/']],
 '北海道':[['札幌地鐵一日券','平日 ¥830；週六日和假日的 Donichika 票 ¥520','地鐵一趟 ¥210 起，週末搭 3 趟就划算，平日要 4 趟。用信用卡感應進出站，一天最多也只扣這個金額。不能搭市電和巴士。','https://www.city.sapporo.jp/st/josyaken/doni-chika/donichika.html']],
 '名古屋':[['巴士・地鐵全線一日券','平日 ¥870；週六日、假日和每月 8 日的 Donichi Eco 票 ¥620','地鐵一趟 ¥210 起，週末搭 3 趟就划算，平日要 5 趟。去樂高樂園搭的青波線不能用。','https://www.kotsu.city.nagoya.jp/jp/pc/TICKET/TRP0000310.htm']]};
function railPass(){try{const L=RAILPASS[S.city];if(!L)return'';const kid=(S.kids||[]).length>0;return `<details class="card pitf" id="railPass"><summary><b>交通票券要不要買？</b><span>${L.length} 張，先看回不回本</span></summary>${L.map(x=>`<div class="pfr"><i>票</i><p><b>${esc(x[0])}</b>：${esc(x[1])}</p><p>${esc(x[2])} <a href="${x[3]}" target="_blank" rel="noopener">官方頁面 ›</a></p></div>`).join('')}<p class="note" style="margin:8px 0 0">票價是 2026/12/2 對官方網站或官方公告的數字${kid?'；未上小學的小孩搭電車、地鐵多半免費（每位大人帶 2 位）':''}。</p></details>`}catch(e){return''}}

/* ---------- 一個人：時間改成上午／下午／晚上（班機、去機場、開園時間照原樣） ---------- */
function flexT(t,title){try{if(S.who!=='solo')return t;const m=/^(\d\d):(\d\d)$/.exec(t||'');if(!m||/機場|起飛|抵達|開園|開門|開館|班機|末班/.test(title||''))return t;const h=+m[1];return h<12?'上午':h<17?'下午':h<19?'傍晚':'晚上'}catch(e){return t}}

/* ---------- 必去卡片寫的位置要跟行程表一致：排成一整天、抵達或回家那天順路、或真的排不下 ---------- */
function wishSide(label){try{const keys=String(label).split(/[・、＋\/（）()]/).map(x=>x.trim()).filter(x=>x.length>=2);const hit=t=>keys.some(k=>String(t||'').includes(k));
 for(let i=0;i<plan.days.length;i++){const p=plan.days[i].p;if(!p)continue;const isPark=!!p.park||['disney','disneysea','puroland','railway'].includes(p.id);const shown=(plan.small&&!isPark)?(p.spots||[]).slice(0,2):(p.spots||[]);if(shown.some(x=>hit(x&&x[0])))return [i+1,'mid']}
 if(isTYO())return null;const c=C(),fam=plan.fam,F=F1of(),L=fam?c.lastFam:c.lastAdult;
 if(S.arr!=='night'&&F&&hit(F[0]))return [1,'arr'];if(S.dep!=='am'&&L&&hit(L[0]))return [plan.days.length,'dep'];return null}catch(e){return null}}
function wishWhere(w,day){if(day>=0){const id=(S.who==='family')?w[2]:w[3];return `排在 Day ${day+1}${halfWord(id,day)}`}const sd=wishSide(w[1]);if(sd)return `沒排進去當主行程，但 Day ${sd[0]} ${sd[1]==='arr'?'抵達那天':sd[1]==='dep'?'回家那天':'那天'}會順路去`;const n=Math.max(0,S.days-2);return `沒排進去：只有 ${n} 個整天可排，取消別的一個或多玩幾天`}

/* ---------- 預算頁寫的金額＝點下去後真的會用的預算（先試排一次，再把狀態還原） ---------- */
function tierFinal(t,v){const s0=JSON.stringify(S),p0=plan,sv0=saved,st0=step,vw0=view,ls={};['akangPlan','akangView','akangTrip'].forEach(k=>{try{ls[k]=localStorage.getItem(k)}catch(e){}});let out=v;
 try{S.tier=t;S.budget0=null;S.budget=v;GEN();if(plan.short){S.budget=Math.ceil(plan.est.total/5000)*5000;GEN()}
  if(t!=='save'){for(let k=0;k<3;k++){const e=plan.est;if(e.air==='fsc'||!e.F.fsc||!e.F.lcc)break;S.budget+=Math.ceil((e.F.fsc-e.F.lcc)*e.seats/5000)*5000;GEN()}if(plan.short){S.budget=Math.ceil(plan.est.total/5000)*5000;GEN()}}
  out=S.budget;try{const e=plan.est;(window.__TE=window.__TE||{})[t]={f:e.flight,h:e.hotel,l:e.local,x:e.tixT||0,tot:e.total,p:e.people,b:out}}catch(e){}}catch(e){out=v}
 try{const o=JSON.parse(s0);Object.keys(S).forEach(k=>{delete S[k]});Object.assign(S,o)}catch(e){}
 plan=p0;saved=sv0;step=st0;view=vw0;Object.keys(ls).forEach(k=>{try{if(ls[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,ls[k])}catch(e){}});return out}

/* ---------- 小孩都滿 3 歲時，行程文字不提奶粉、尿布 ---------- */
function ageTxt(s){try{if(typeof s!=='string'||S.who!=='family'||(S.kids||[]).includes('baby'))return s;return s.replace('牛奶、尿布和明天的早餐','牛奶和明天的早餐').replace('補奶粉、尿布','補小孩的零食和用品').replace('奶粉、尿布不夠','小孩用品不夠').replace('補尿布、飲料','補零食、飲料').replace('補尿布和零食','補零食').replace('吃飯、補尿布都方便','吃飯、補貨都方便')}catch(e){return s}}

/* ---------- 指定日期休園（排順序和當天提醒共用） ---------- */
function CLDATE(p,iso){return (p.id==='legoland'&&['2027-01-13','2027-01-14','2027-01-19','2027-01-20','2027-01-21'].includes(iso))||(p.id==='railway'&&S.city==='名古屋'&&iso==='2027-01-19')}
/* ---------- 有午睡時段的那天：第一個點排在午睡前，第二個點排在 15:00 之後 ---------- */
function napT(times,j,park){const t=times[j]||'';try{if(!plan.small||park)return t;const m=/^(\d\d):(\d\d)$/.exec(t);if(j===0)return m&&(+m[1]>11||(+m[1]===11&&+m[2]>=30))?'09:30':t;if(j===1)return m&&+m[1]>=15?t:'15:00';if(j>=2&&m){const v=+m[1]*60+ +m[2],need=900+(j-1)*60;if(v<need)return String(Math.floor(need/60)).padStart(2,'0')+':'+(need%60<30?'00':'30')}return t}catch(e){return t}}
/* ---------- 住得離機場和市區遠時，抵達那天不排市區行程 ---------- */
const FARBASE={'熊本':['aso'],'沖繩':['onna','motobu'],'北海道':['otaru']};
function F1of(){const c=C();let F=plan.fam?c.firstFam:c.firstAdult;try{if(plan.arrW){const m=mainSpot(plan.arrW);const R=[m[0],m[1]+(baseOf()&&S.city==='沖繩'&&baseOf()!=='naha'?' 逛完再開車去住宿。':''),''];R.wish=1;return R}if(inPlanDup(F[0]))F=['住的地方附近走走、吃晚餐','第一天不排景點（'+F[0].replace(/暖身|＋.*$/g,'')+'後面那天會好好逛），在住宿附近逛逛、吃飯，早點休息。'];const b=baseOf();if((FARBASE[S.city]||[]).includes(b)){const n=((STAYS.find(x=>x.id===b)||{}).name||'').replace(/（.*）/,'');const R=[`直接到${n}，住宿附近走走`,`這趟住${n}，離機場和市區有一段路。第一天不進市區，直接到住宿辦入住（還不能入住就先寄放行李），在附近走走、買好明天的早餐。`];R.far=1;return R}if(S.city==='沖繩'&&b!=='naha'&&/居酒屋|啤酒/.test(F[0]+F[1]))return [F[0],F[1]+'這趟不是住那霸，吃完還要開車回住宿，開車的人一口酒都不能喝。']}catch(e){}return F}
/* ---------- 補三張必去卡片的照片 ---------- */
try{[['福岡|lalaport','S|等身大 ν 鋼彈立像'],['北海道|moiwa','S|藻岩山夜景'],['北海道|royce','S|ROYCE Cacao & Chocolate Town']].forEach(([a,b])=>{if(!WKI[a]&&WKI[b])WKI[a]=WKI[b]})}catch(e){}
/* ---------- 首頁：下週就出發（可切桃園／高雄；標紅眼、晚到、白天班機） ---------- */
const LMRET={TYO:'捷星日本 08:30 起飛、11:50 到桃園',KIX:'台灣虎航 11:30 起飛、13:50 到桃園',FUK:'台灣虎航 10:55 起飛、12:40 到桃園',OKA:'台灣虎航 09:45 起飛、10:20 到桃園',CTS:'泰越捷航空 14:10 起飛、18:00 到桃園',NGO:'台灣虎航 19:40 起飛、22:15 到桃園',KMJ:'中華航空 18:35 起飛、20:10 到桃園',PUS:'真航空 21:50 起飛、23:40 到桃園'};
function lmTags(t){const m=t.match(/(\d\d):(\d\d) 起飛、(\d\d):(\d\d)/);if(!m)return'';const dep=+m[1],arr=+m[3];return dep<6?'<i class="lmt r">紅眼班機</i>':arr>=20?'<i class="lmt">晚上才到</i>':''}
function lmHome(){try{if(LM_DATE<TODAY)return '';const fr=window.__lmFrom==='KHH'?'KHH':'TPE',T=fr==='KHH'?LMK:LM,A2C={};CITY_ORDER.forEach(c=>{const a=CT[c].air;if(!A2C[a])A2C[a]=c});
 const rows=Object.keys(T).map(a=>[A2C[a],T[a]]).filter(r=>r[0]).sort((a,b)=>a[1].cheap[1]-b[1].cheap[1]);
 const none=fr==='KHH'?CITY_ORDER.filter(c=>!T[CT[c].air]&&A2C[CT[c].air]===c):[];
 return `<div class="card lmh"><h2 class="sec" style="margin-top:0">下週就想出發？</h2><div class="chips" style="margin:0 0 8px"><button type="button" data-lmfrom="TPE" aria-pressed="${fr==='TPE'}">桃園出發</button><button type="button" data-lmfrom="KHH" aria-pressed="${fr==='KHH'}">高雄出發</button></div><p class="note" style="margin:0 0 8px">${LM_CHECKED} 用 Google 航班查「${md(LM_DATE)} 出發、5 天 4 夜」直飛來回最低價，1 人含稅。廉航的價格不含托運行李和選位。點了直接幫你帶好日期。</p>${rows.map(([c,L])=>`<button type="button" class="lmhb" data-lmgo="${c}"><b>${c}</b><small>${esc(L.cheap[0])}${lmTags(L.cheap[0])}${L.am&&L.am[0]!==L.cheap[0]?`<br>白天就到：${esc(L.am[0])}，NT$${L.am[1].toLocaleString()}`:''}</small><em>NT$${L.cheap[1].toLocaleString()}</em></button>`).join('')}${none.length?`<p class="note" style="margin:8px 0 0">高雄沒有直飛：${none.join('、')}。</p>`:''}</div>`}catch(e){return''}}
document.addEventListener('click',ev=>{const f=ev.target.closest('[data-lmfrom]');if(f){ev.stopPropagation();window.__lmFrom=f.dataset.lmfrom;const el=document.querySelector('.lmh');if(el)el.outerHTML=lmHome();return}
 const b=ev.target.closest('[data-lmgo]');if(!b)return;ev.stopPropagation();const c=b.dataset.lmgo;if(S.city!==c){S.stay=null;S.real=null;S.fo=null;S.fb=null;S.style=null;S.must=[]}S.city=c;useCity();if(!isTYO())S.port='tbd';S.from=window.__lmFrom==='KHH'?'KHH':'TPE';try{const T=S.from==='KHH'?LMK:LM,m=(T[CT[c].air].cheap[0].match(/、(\d\d):\d\d 到/)||[])[1];if(m)S.arr=+m<12?'am':+m<17?'pm':'night'}catch(e){}S.date=LM_DATE;S.ret=addDays(LM_DATE,4);S.days=5;step=1;screen();window.scrollTo({top:0})},true);
function getHotel(){try{return localStorage.getItem('akangHotel')||''}catch(e){return''}}
document.addEventListener('input',ev=>{if(ev.target&&ev.target.id==='hotelIn'){try{localStorage.setItem('akangHotel',ev.target.value.slice(0,200))}catch(e){}}});

/* ---------- 離線小卡圖 ---------- */
function offlineImage(){
 const W=1080,H=1920,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 const F=(w,s)=>`${w} ${s}px "PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif`;
 x.fillStyle='#0E1220';x.fillRect(0,0,W,H);x.fillStyle=CITY_COLOR[S.city]||'#D7263D';x.fillRect(0,0,W,18);
 x.fillStyle='#fff';x.textBaseline='top';x.font=F(800,76);x.fillText(`${S.city} ${S.days} 天`,70,80);
 x.font=F(500,38);x.globalAlpha=.8;x.fillText(`${md(S.date)}（${wd(S.date)}）～ ${md(retDate())}（${wd(retDate())}）・沒有網路也看得到`,70,180);x.globalAlpha=1;
 let y=270;const line=(t,sz,wgt,al)=>{x.font=F(wgt||500,sz);x.globalAlpha=al||1;for(const l of wrapText(x,t,W-140)){x.fillText(l,70,y);y+=sz*1.42}x.globalAlpha=1};
 const head=t=>{y+=18;x.fillStyle=CITY_COLOR[S.city]||'#D7263D';x.fillRect(70,y+8,10,40);x.fillStyle='#fff';x.font=F(800,44);x.fillText(t,96,y);y+=74};
 head('每天去哪裡');const dd=plan.days,sz=dd.length>7?34:40;
 dd.forEach((d,i)=>{const dt=addDays(S.date,i);line(`${md(dt)}（${wd(dt)}） ${d.p?d.p.name:d.kind==='free'?'自由安排':i===0?'抵達'+S.city:'回台灣'}`,sz,i===0||i===dd.length-1?500:700,i===0||i===dd.length-1?.75:1)});
 let st='';try{st=(STAYS.find(s=>s.id===baseOf())||{}).name||''}catch(e){}
 head('住哪裡');line(st?`住宿區：${st}`:'住宿區：還沒選',40,700);{const h=getHotel().trim();if(h){h.split(/\n/).slice(0,4).forEach(t=>line(t,40,700))}else line('飯店名稱、地址、電話：回到 App 的「分享這趟行程」填好，再存一次這張圖',32,500,.7)}
 head('緊急電話');(C().emg?C().emg.map(([n,l])=>n+'　'+l):KR()?['112　警察（被偷、遺失、車禍）','119　救護車、火災','1330　韓國旅遊諮詢（有中文）']:['110　警察（被偷、遺失、車禍）','119　救護車、火災']).forEach(t=>line(t,40,700));
 line('+886-800-085-095　外交部旅外國人急難救助（護照遺失、重大意外）',36,700);
 x.font=F(500,30);x.globalAlpha=.55;x.fillText('阿康的旅遊 App　goodskang.tw/trip',70,H-90);x.globalAlpha=1;return cv}



/* 獨旅的時段標籤：同一天連續兩個一樣的（上午、上午）第二個改成「接著」 */
let __ftLast='';function flexT2(t,title){const r=flexT(t,title);if(r===t){__ftLast='';return r}if(r===__ftLast)return '接著';__ftLast=r;return r}

/* ---------- 排順序時的地理分區：同一區的日子要連在一起（迪士尼樂園和海洋、阿蘇和黑川、美麗海和古宇利…） ---------- */
const GEO={'東京':{disney:'舞濱',disneysea:'舞濱',disneyland:'舞濱',ueno:'上野淺草',asakusa:'上野淺草',akiba:'上野淺草',odaiba:'灣岸',toyosu:'灣岸',kamakura:'湘南',misaki:'湘南',atami:'湘南'},
 '大阪':{usj:'灣區',kaiyukan:'灣區',dotonbori:'南區',shinsekai:'南區',tennoji:'南區',tsuruhashi:'南區',rinku:'南邊',wakayama:'南邊'},
 '京都':{fushimi:'南',uji:'南',nara:'南',arashiyama:'西',eigamura:'西',kinkaku:'西',kiyomizu:'東',ginkaku:'東',nishiki:'東',shimogamo:'東',kibune:'北'},
 '福岡':{mojiko:'北九州',kokura:'北九州',marine:'海之中道',canal:'市區',anpanman:'市區',tenjinshop:'市區',ohori:'市區',momochi:'市區'},
 '沖繩':{churaumi:'北部',junglia:'北部',kouri:'北部',busena:'北部',american:'中部',botanical:'中部',kaichu:'中部',minatogawa:'中部',manzamo:'中部',naharoute:'南部',south:'南部',senaga:'南部',shuri:'南部'},
 '北海道':{asahiyama:'旭川',biei:'旭川',otaru:'小樽方向',shakotan:'小樽方向',teine:'小樽方向',shiroi:'小樽方向',odori:'札幌市區',maruyama:'札幌市區',moiwa:'札幌市區',beer:'札幌市區',jogai:'札幌市區'},
 '名古屋':{legoland:'港區',railway:'港區',aquarium:'港區',castle:'市區',sakae:'市區',science:'市區',atsuta:'市區',toyota:'市區'},
 '熊本':{aso:'阿蘇',cuddly:'阿蘇',minamiaso:'阿蘇',kurokawa:'阿蘇',daikanbo:'阿蘇',takachiho:'阿蘇',castle:'熊本市區',kumamon:'熊本市區',zoo:'熊本市區',onepiece:'熊本市區'},
 '釜山':{haeundae:'東邊',sealife:'東邊',lotteworld:'東邊',yonggungsa:'東邊',gwangalli:'東邊',gamcheon:'南邊',nampo:'南邊',songdo:'南邊'}};

/* ---------- 必去卡片與當天主圖：指定「一看就知道是那裡」的照片（維基共享資源），不用條目的第一張圖 ---------- */
try{const PH={'東京|disneysea':'Mount Prometheus.jpg','W|東京|tds':'Mount Prometheus.jpg','W|東京|slam':'江ノ電2001F 鎌倉高校前.jpg','東京|hp':'Warner Bros Studio Tour Tokyo 2024-11-03.jpg','W|東京|ginza':'Ginza 4-Chome Crossing 2020-04-19.jpg','W|東京|teamlab':'Odaiba Statue of Liberty & Rainbow Bridge 4.jpg','東京|akiba':'Akihabara Night.jpg','東京|puroland':'2024 Sanrio Puroland (1).jpg',
 '大阪|nara':'2008-10-11 deer near a stand selling deer cookies in Nara.jpg','京都|nara':'2008-10-11 deer near a stand selling deer cookies in Nara.jpg','W|京都|fushimi':'Fushimi-Inari-Shrine-Senbon-Torii-2016-Luka-Peternel.jpg','W|京都|arashiyama':'Arashiyama-Bamboo-Grove-Sunset.jpg','W|福岡|canal':'Nakasu Yatai Stalls (19979437930).jpg',
 '沖繩|american':'Depot Island - panoramio.jpg','沖繩|junglia':'Subtropical Forest of Yanbaru National Park Okinawa 2018.jpg','北海道|asahiyama':'Asahiyama zoo Penguin.jpg','北海道|noboribetsu':'Jigokudani (Hell Valley), Noboribetsu Onsen, Hokkaido, April 2023 09.jpg','W|北海道|moiwa':'City nightscape of Sapporo from Mt. Moiwa 20260703b.jpg','北海道|moiwa':'City nightscape of Sapporo from Mt. Moiwa 20260703b.jpg','北海道|royce':"ROYCE' Town Station - Station Sign.jpg",
 '名古屋|legoland':'View of LEGOLAND Japan Hotel (2), Kinjofuto Minato Ward Nagoya 2022.jpg','熊本|minamiaso':'上色見熊野座神社 (35456238636).jpg','熊本|onepiece':'Kumamoto Prefectural office new.jpg','釜山|sealife':'Busan Aquarium.jpg','W|東京|teamlab':'Photos at teamlab planets tokyo.jpg','東京|odaiba':'Photos at teamlab planets tokyo.jpg','東京|hp':'Warner Bros. Studio Tour Tokyo - The Making of Harry Potter - 53406766632.jpg','東京|karuizawa':'Old Karuizawa ginza06n3872.jpg','沖繩|junglia':'Junglia Okinawa seen from Mount Katsuu 202607.jpg','沖繩|senaga':'Umikaji Terrace Senagajima.jpg','S|瀨長島 Umikaji Terrace':'Umikaji Terrace Senagajima.jpg','沖繩|american':'P 日本 Japan 沖繩 OKINAWA Mihama the Beach Tower Hotel room balcony view Vessel Hotel n 美國村 American Village night January 2025 R12S 01.jpg','S|海邊咖啡午餐':'Okinawa Ocean Expo Park Emerald Beach hdsr Vlux5 04.jpg','S|名護鳳梨園':'Nago Pineapple Park (32183097142).jpg','S|竹林小徑':'Arashiyama-Bamboo-Grove-Sunset.jpg','S|備瀨福木林道':'Bise Fukugi Tree Road 01.JPG','S|超級任天堂世界':'Super Nintendo World (Universal Studios Japan).png'};for(const k in PH)WKI[k]='c:File:'+PH[k]}catch(e){}

/* ---------- 回程那天的說法照實際起飛時間（17:55 不叫晚上的飛機） ---------- */
function depWord(){try{if(S.fb){const h=+S.fb[1].slice(0,2);return h<12?'早上':h<17?'下午':h<19?'傍晚':'晚上'}}catch(e){}return S.dep==='am'?'早上':S.dep==='night'?'晚上':'下午'}
/* ---------- 同一個景點不排兩天：別天已經整天去的地方，這天的順路點就拿掉 ---------- */
function dupSpot(p,title){try{for(const d of plan.days){const q=d.p;if(!q||q===p||q.id===p.id)continue;const ks=String(q.name).replace(/一整天|（.*?）/g,'').split(/[＋・、\/]/).map(x=>x.trim().replace(/一日遊$|市區$/,'')).filter(x=>x.length>=3);if(ks.some(k=>String(title).includes(k)))return true}}catch(e){}return false}
/* ---------- 獨旅／朋友：畫面上不出現小孩、親子的句子（景點名稱和必去清單的名字不動） ---------- */
const KIDRE=/小小孩|小孩|小朋友|孩子|親子|兒童|幼兒|嬰兒|寶寶|推車|尿布|哺乳|奶粉|學齡前|帶小|中小學生|小學生|中學生以下|未滿\s*\d+\s*歲|\d+\s*歲以下|\d+\s*～\s*\d+\s*歲/;
function adultText(t){if(!KIDRE.test(t))return t;return t.split(/(?<=[。！？])/).map(sen=>{if(!KIDRE.test(sen))return sen;const end=(sen.match(/[。！？]$/)||[''])[0];const parts=sen.replace(/[。！？]$/,'').split(/(?<=[；;])/).map(seg=>{if(!KIDRE.test(seg))return seg;const e2=(seg.match(/[；;]$/)||[''])[0];const tk=seg.replace(/[；;]$/,'').split(/([，、]|,(?!\d))/);let out='';for(let i=0;i<tk.length;i+=2){if(KIDRE.test(tk[i]))continue;out+=(out?(tk[i-1]||'，'):'')+tk[i]}return out.trim()?out+e2:''}).filter(Boolean);if(!parts.length)return '';let r=parts.join('').replace(/[；;]$/,'');return r?r+end:''}).join('')}
function adultSweep(){try{if(S.who==='family')return;const app=document.getElementById('app');if(!app||!app.querySelector('.dock,.tabs,.stylebar,[data-view]'))return;const w=document.createTreeWalker(app,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);for(const n of L){const v=n.nodeValue;if(!v||!KIDRE.test(v))continue;const pe=n.parentElement;if(!pe||pe.closest('script,style,input,textarea,[data-who],[data-kid],.wsh,h1,h2,h3,.sth'))continue;const nv=adultText(v);if(nv===v)continue;if(nv.trim()){n.nodeValue=nv}else{n.nodeValue='';let e=pe;while(e&&e!==app&&!e.textContent.trim()&&!e.querySelector('img,svg,input,button')){const up=e.parentElement;e.remove();e=up}}}}catch(e){}}
try{new MutationObserver(()=>{if(window.__asw)return;window.__asw=1;Promise.resolve().then(()=>{try{adultSweep()}finally{window.__asw=0}})}).observe(document.getElementById('app')||document.body,{childList:true,subtree:true})}catch(e){}

/* ---------- GA 事件：每一格誰怎麼點、卡在哪（不記任何個人資料；我們自己測試用的網址不記） ---------- */
/* R2-00：GA 事件帶 env=staging/prod（?env=staging 優先，其次看網址是不是 trip-staging），測試流量才分得出來 */
window.__ENVX=(()=>{try{const m=(location.search||'').match(/[?&]env=(staging|prod)/);if(m)return m[1];return /trip-staging/.test(location.pathname)?'staging':'prod'}catch(e){return 'prod'}})();
(function(){try{
 const off=()=>/[?&]v=q|[?&]notrack/.test(location.search)||window.__nt||navigator.webdriver||!window.gtag;
 const ev=(name,p)=>{try{if(off())return;gtag('event',name,Object.assign({env:window.__ENVX||'prod',city:S.city||'',who:S.who||'',days:S.days||0,tier:(typeof plan!=='undefined'&&plan&&plan.est&&plan.est.tier)||'',step:typeof step!=='undefined'?step:-1,view:typeof view!=='undefined'?view:''},p||{}))}catch(e){}};
 window.__ev=ev;let lastStep=-2,built='';
 const seen=()=>{try{if(typeof step==='undefined')return;if(step!==lastStep){lastStep=step;ev('trip_step',{to_step:step})}
   if(step===4&&typeof plan!=='undefined'&&plan&&plan.days){const k=[S.city,S.who,S.days,(S.must||[]).join('+'),baseOf()].join('|');if(k!==built){built=k;ev('trip_plan',{musts:(S.must||[]).join('+')||'none',must_n:(S.must||[]).length,base:baseOf(),order:plan.days.filter(d=>d.p).map(d=>d.p.id).join('>'),budget:S.budget||0,total:Math.round(plan.est.total||0)})}}}catch(e){}};
 document.addEventListener('click',e=>{try{const t=e.target&&e.target.closest?e.target:null;if(!t)return;
   const a=t.closest('a[href]');if(a&&/^https?:/.test(a.href)&&a.host!==location.host){ev('trip_outbound',{host:a.host,label:(a.textContent||'').trim().slice(0,40)});return}
   const b=t.closest('[data-city],[data-who],[data-budget],[data-wish],[data-wmore],[data-wfold],[data-day],[data-view],[data-stay],[data-go],[data-fb],[data-done],[data-from],[data-cal],[data-lmgo],[data-jump],[data-style],[data-swap],[data-act],[data-kid45],[data-kid12],[data-age],[data-k],#goBtn,#goBtn2,button');if(!b)return;const d=b.dataset||{};
   let kind='button',value=(b.id||b.textContent||'').trim().slice(0,40);
   for(const k of ['city','who','budget','wish','wmore','wfold','day','view','stay','go','fb','done','from','cal','lmgo','jump','style','swap','act','kid45','kid12','age','k'])if(d[k]!==undefined){kind=k;value=String(d[k]||(k==='wish'?'auto':'1'));break}
   if(b.id==='goBtn'||b.id==='goBtn2'){kind='next';value=b.id}
   if(kind==='budget')value=d.tier||'custom';
   if(kind==='kid45')value=d.v==='3'?'age3':'age4_5';if(kind==='kid12')value=d.v==='12'?'age12':'age6_11';if(kind==='age')value=d.age;
   const was=kind==='wish'?b.getAttribute('aria-pressed'):'';
   setTimeout(()=>{try{const p={kind,value,click_value:value};if(kind==='wish'){p.result=was==='true'?'off':(window.__wFull?'blocked_full':'on');p.must_n=(S.must||[]).length}ev('trip_click',p);seen()}catch(e){}},0)}catch(e){}},true);
 window.addEventListener('error',e=>{ev('trip_error',{msg:String(e.message||'').slice(0,90),line:e.lineno||0})});
 window.addEventListener('unhandledrejection',e=>{ev('trip_error',{msg:('promise '+String(e.reason&&e.reason.message||e.reason||'')).slice(0,90)})});

 setTimeout(seen,800);
}catch(e){}})();

/* ---------- 必去怎麼排：樂園和郊外一日遊算一整天；市區景點算半天，同一區的可以排在同一天（上午一個、下午一個） ---------- */
const HALFG={'東京':{ueno:'東邊',asakusa:'東邊',akiba:'東邊',kiyosumi:'東邊',shibamata:'東邊',odaiba:'灣岸',toyosu:'灣岸',ginza:'灣岸',azabudai:'灣岸',shinjuku:'西邊',shibuya:'西邊',ikebukuro:'西邊',kichijoji:'西邊',koenji:'西邊',gotokuji:'西邊',togoshi:'西邊'},
 '大阪':{castle:'市區',dotonbori:'市區',shinsekai:'市區',tennoji:'市區',umeda:'市區',nakanoshima:'市區',tsuruhashi:'市區',kidsplaza:'市區'},
 '京都':{kiyomizu:'東邊',nishiki:'東邊',ginkaku:'東邊',shimogamo:'東邊',fushimi:'南邊',uji:'南邊',railway:'南邊',arashiyama:'西邊',kinkaku:'西邊',eigamura:'西邊'},
 '福岡':{anpanman:'市區',ohori:'市區',momochi:'市區',canal:'市區',tenjinshop:'市區',lalaport:'市區'},
 '沖繩':{naharoute:'那霸',shuri:'那霸',senaga:'那霸',american:'中部西海岸',minatogawa:'中部西海岸',manzamo:'中部西海岸'},
 '北海道':{odori:'札幌',maruyama:'札幌',moiwa:'札幌',beer:'札幌',jogai:'札幌',shiroi:'札幌'},
 '名古屋':{castle:'市區',sakae:'市區',science:'市區',atsuta:'市區',toyota:'市區',higashiyama:'市區',aquarium:'港區',railway:'港區'},
 '熊本':{castle:'熊本市區',kumamon:'熊本市區',zoo:'熊本市區',onepiece:'熊本市區'},
 '釜山':{gamcheon:'南邊',nampo:'南邊',songdo:'南邊',haeundae:'東邊',sealife:'東邊',gwangalli:'東邊'}};
const HALFMIN={'東京':30,'大阪':20,'京都':25,'福岡':20,'沖繩':30,'北海道':20,'名古屋':20,'熊本':15,'釜山':25};
const STAYH={castle:2.5,shuri:2.5,senaga:2.5,manzamo:1.5,moiwa:2.5,minatogawa:2,nishiki:2.5,kinkaku:2,ginkaku:2.5,shimogamo:2,atsuta:2.5,science:3,toyota:3,ohori:2.5,momochi:2.5,tenjinshop:3,kumamon:2,onepiece:2.5,songdo:3,gwangalli:3,akiba:3,ginza:3.5,kiyosumi:2.5,gotokuji:2,togoshi:2.5,shibamata:3,koenji:3,tsuruhashi:2.5,nakanoshima:2.5,jogai:2,beer:2.5,shiroi:2.5,maruyama:3};
function stayH(id){return STAYH[id]||(halfG(id)?3.5:7)}
function dayHours(g){return g.reduce((a,x)=>a+stayH(x.id),0)+(g.length-1)*((HALFMIN[S.city]||25)/60)+(g.length>1?1:0)}
function paceHours(){return S.pace==='tight'?11:9}
function halfG(id){return (HALFG[S.city]||{})[id]||''}
function paceCap(){return S.pace==='tight'&&S.who!=='family'?3:2}
function wishItemsOf(keys){const fam=S.who==='family',L=WISH[S.city]||[],P=(fam?POOL.family:POOL.adult)||[];const ids=[];for(const k of keys){const w=L.find(x=>x[0]===k);const id=w&&(fam?w[2]:w[3]);if(id&&!ids.includes(id))ids.push(id)}return ids.map(id=>P.find(p=>p.id===id)).filter(Boolean)}
function packWith(keys,days,cap){const mid=Math.max(1,(days||S.days)-2);const g=wishItemsOf(keys).map(x=>[x]);cap=cap||paceCap();const ex={arr:null,dep:null};while(g.length>mid){let best=null;for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const a=g[i],b=g[j];if(a.length+b.length>cap)continue;const ga=halfG(a[0].id);if(!ga||!a.concat(b).every(x=>halfG(x.id)===ga))continue;if(dayHours(a.concat(b))>paceHours())continue;if(!best||a.length+b.length<best[2])best=[i,j,a.length+b.length]}if(!best){const one=x=>x.length===1&&halfG(x[0].id)&&stayH(x[0].id)<=3.5;if(!ex.arr&&S.arr==='am'){const k=g.findIndex(one);if(k>=0){ex.arr=g[k][0];g.splice(k,1);continue}}if(!ex.dep&&S.dep==='night'){const k=g.findIndex(one);if(k>=0){ex.dep=g[k][0];g.splice(k,1);continue}}return {ok:false,groups:g,mid}}const [i,j]=best;g[i]=g[i].concat(g[j]);g.splice(j,1)}return {ok:true,groups:g,mid,arr:ex.arr,dep:ex.dep}}
function wishPack(keys){try{return packWith(keys||S.must||[])}catch(e){return {ok:true,groups:[],mid:Math.max(1,S.days-2)}}}
function mainSpot(x){const L=x.spots.filter(sp=>!/^回|回市區|回飯店/.test(sp[0])&&!(S.who!=='family'&&/不能單獨入場/.test(sp.join(''))));const ks=String(x.name).replace(/一整天/,'').split(/[＋・、\/（）]/).map(k=>k.trim()).filter(k=>k.length>=2);return L.find(sp=>ks.some(k=>sp[0].includes(k)||sp[0].includes(k.slice(0,2))))||L[0]}
function sameTxt(a,b){a=String(a||'');b=String(b||'');const G=/一番街|午餐|晚餐|早餐|早午餐|商店街|動物園|水族館|博物館|美術館|公園散步|購物中心|溫泉街|展望台|伴手禮|吃第一餐|飯店附近/g;a=a.replace(G,'|');b=b.replace(G,'#');for(let i=0;i+3<=a.length;i++){const t=a.slice(i,i+3);if(/[|\s＋・、，。：（）]/.test(t))continue;if(b.includes(t))return true}return false}
function inPlanDup(title){try{for(const x of [plan.arrW,plan.depW]){if(!x)continue;if(sameTxt(title,x.name))return true;for(const sp of x.spots)if(sameTxt(title,sp[0]))return true}for(const d of plan.days){if(!d.p)continue;if(sameTxt(title,d.p.name))return true;for(const sp of d.p.spots)if(sameTxt(title,sp[0]))return true}}catch(e){}return false}
function wparts(label){return String(label).split(/[・、＋]/).map(x=>x.trim().replace(/一日遊?$/,'')).filter(x=>x.length>=2)}
function fz(title,part){const a=String(title).replace(/[\s（）()]/g,''),b=String(part).replace(/[\s（）()]/g,'').replace(/^(東京|首爾|大阪|京都|沖繩|釜山|名古屋|福岡|熊本)(?=.{2})/,'');if(a.includes(b))return true;if(b.length<=3)return a.includes(b.slice(0,2));for(let i=0;i+3<=b.length;i++)if(a.includes(b.slice(i,i+3)))return true;return false}
function wishesOf(x){try{const fam=S.who==='family';return (WISH[S.city]||[]).filter(w=>(S.must||[]).includes(w[0])&&(fam?w[2]:w[3])===x.id)}catch(e){return []}}
const WALIAS={'灌籃高手平交道':'鎌倉高校前','淺草雷門':'雷門','東大門 DDP':'DDP','醫美診所':'PPEUM','漢江':'漢江公園','富士山':'河口湖','銀座精品':'銀座逛街','秋葉原動漫':'秋葉原電器街','川越小江戶':'藏造一番街','歌舞伎町':'哥吉拉','澀谷街頭':'SHIBUYA','奈良餵鹿':'餵鹿','伏見稻荷千本鳥居':'千本鳥居','嵐山竹林':'竹林小徑','宇治抹茶':'抹茶','麵包超人博物館':'麵包超人','LaLaport 鋼彈':'鋼彈','黑川溫泉':'溫泉街','阿蘇火山':'草千里','天神購物':'天神','古宇利島':'古宇利大橋','JUNGLIA 叢林樂園':'恐龍探險','玉泉洞':'玉泉洞','登別溫泉':'地獄谷','美瑛':'青池','瀧野公園玩雪':'滑雪圈','定山溪溫泉':'日歸溫泉','藻岩山夜景':'藻岩山纜車','ROYCE 巧克力小鎮':'ROYCE','樂高樂園':'迷你樂園','吉卜力公園':'吉卜力大倉庫','磁浮鐵道館':'磁浮列車','名古屋港水族館':'企鵝','東山動植物園':'東山動物園','高千穗峽划船':'高千穗峽','上色見神社':'上色見熊野座神社','天草看海豚':'海豚','航海王銅像':'魯夫像','廣安里夜景':'廣安里海水浴場','無人機秀':'無人機','SEA LIFE 水族館':'SEA LIFE','勝尾寺達摩':'勝尾寺','由布院':'湯之坪','糸島海邊':'夫婦岩','熊本市區':'水前寺','河原町':'寺町','札幌市區':'大通公園','名古屋美食':'矢場','福岡':'太宰府'};
function fzS(title,part){const a=String(title).replace(/[\s（）()]/g,''),al=WALIAS[String(part).trim()],b=String(part).replace(/[\s（）()]/g,'');return a.includes(b)||(!!al&&a.includes(al.replace(/\s/g,'')))}
function wishMain(x,w){const P=wparts(w[1]);return x.spots.find((sp,j)=>!(S.who!=='family'&&j>0&&KIDRE.test(sp[0]))&&P.some(p=>fzS(sp[0],p)))||mainSpot(x)}
function wishTagged(x){const W=wishesOf(x);if(!W.length)return [];const M=W.map(w=>wishMain(x,w));return x.spots.filter(sp=>M.includes(sp)||W.some(w=>wparts(w[1]).some(p=>fzS(sp[0],p))))}
function wishKeep(x){const W=wishesOf(x);if(!W.length)return null;const m=mainSpot(x),M=W.map(w=>wishMain(x,w));const L=x.spots.filter((sp,j)=>sp===m||M.includes(sp)||(!(S.who!=='family'&&j>0&&KIDRE.test(sp[0]))&&W.some(w=>wparts(w[1]).some(p=>fzS(sp[0],p)||(!/^(午餐|晚餐|早餐|晚上|傍晚|回)/.test(sp[0])&&fz(sp[0],p))))));return L.length?L:[m]}
function chipOf(title,i){try{const d=plan.days[i];const items=d.p?(d.p.parts||[d.p]):d.kind==='arrive'&&plan.arrW?[plan.arrW]:d.kind==='leave'&&plan.depW?[plan.depW]:[];for(const x of items)for(const w of wishesOf(x)){const m=wishMain(x,w);if(m&&m[0]===title)return w[1]}for(const x of items)for(const w of wishesOf(x))for(const p of wparts(w[1]))if(fzS(title,p))return p}catch(e){}return ''}
function arrWord(){try{if(S.fo){const h=+S.fo[3].slice(0,2);return h<6?'清晨':h<12?'早上':h<17?'下午':'晚上'}}catch(e){}return S.arr==='am'?'早上':S.arr==='night'?'晚上':'下午'}
function halfTxt(){const a=S.arr==='am',b=S.dep==='night';return a&&b?'，加上抵達日下午和回程日白天，各可以再排半天景點':a?'，加上抵達日下午可以再排半天景點':b?'，加上回程日白天可以再排半天景點':''}
function fullTxt(mid){const a=S.arr==='am',b=S.dep==='night';if(!(a||b))return `${mid} 個整天已經排滿了（這趟的抵達日和回程日時間不夠，排不了景點）`;const hv=a&&b?'抵達日、回程日的半天':a?'抵達日的半天（回程日時間不夠排景點）':'回程日的半天（抵達日時間不夠排景點）';const used=(!a||plan.arrW)&&(!b||plan.depW);return used?`${mid} 個整天排滿了，${hv}也排滿了`:`${mid} 個整天已經排滿了，這個景點要玩大半天，放不進${hv}`}
function mergeItems(g){const small0=S.who==='family'&&(S.kids||[]).some(k=>k!=='big');if(small0&&g.length>1){try{const lastOf=x=>Math.min(...wishTagged(x).map(sp=>{const o=openOf(sp[0]);return o?o.last:9999}),9999);const e=g.slice().sort((a,b)=>lastOf(a)-lastOf(b))[0];if(lastOf(e)<=990&&e!==g[0])g=[e,...g.filter(x=>x!==e)]}catch(e){}}const A=g[0],small=S.who==='family'&&(S.kids||[]).some(k=>k!=='big');const mins=HALFMIN[S.city]||25;const hop=(x,sp)=>[sp[0],sp[1],(sp[2]&&sp[2]!=='—'?sp[2]+' ':'')+`從上一個點過來${C().mode==='driving'?'開車':'搭車'}大約 ${mins} 分鐘。`];const HEAVY=/浮潛|潛水|獨木舟|SUP|體驗|溫泉|泡湯|夜景|晚餐|居酒屋|午餐|早餐/;
 const pk=(x,n)=>{const k=wishKeep(x);if(k)return k;const m=mainSpot(x);if(n<2||small)return [m];const L=x.spots.filter(sp=>sp!==m&&!/^回|回市區|回飯店/.test(sp[0])&&!HEAVY.test(sp[0])&&!(S.who!=='family'&&KIDRE.test(sp[0]+sp[1]+sp[2])));return stayH(x.id)>2.5&&L.length?[m,L[0]]:[m]};
 const f=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+(m%60<30?'00':'30');const start=small?570:540;let cur=start,spots=[],t=[];
 const MEALX=/^(午餐|晚餐|早餐|晚上|傍晚|下午點心)/,DAYRE=/動物園|城|寺|宮|神社|博物館|美術館|公園|韓屋村|市場|牧場|植物/;
 const picks=g.map(x=>{const b=pk(x,g.length===2?2:1);const own=wishesOf(x).map(w=>wishMain(x,w));const b2=b.filter(sp=>own.includes(sp)||!g.some(y=>y!==x&&wishesOf(y).some(w=>wparts(w[1]).some(p=>fzS(sp[0],p)))));return b2.length?b2:b});
 if(small){const all=[];picks.forEach((b,gi)=>{const x=g[gi],tg=wishTagged(x);let nb=b.filter(sp=>!MEALX.test(sp[0])&&(!tg.length||tg.includes(sp)));if(!nb.length)nb=b.slice(0,1);nb.forEach(sp=>all.push({sp,gi,x}))});const first=all[0],rest=all.slice(1);rest.sort((a,b)=>(DAYRE.test(b.sp[0])?1:0)-(DAYRE.test(a.sp[0])?1:0));const step=rest.length<=3?90:60;spots.push(first.sp);t.push('09:30');let pg=first.gi;rest.forEach((o,k)=>{spots.push(o.gi!==pg?hop(o.x,o.sp):o.sp);pg=o.gi;t.push(f(900+k*step))});cur=900+Math.max(1,rest.length)*step}
 else g.forEach((x,gi)=>{const b=picks[gi];if(gi)cur+=(gi===1?60:0)+mins;b.forEach((sp,j)=>{spots.push(gi&&j===0?hop(x,sp):sp);t.push(f(cur));cur+=Math.round(stayH(x.id)*60/b.length)})});
 if(!small&&!spots.some(sp=>/午餐|早午餐/.test(sp[0]))){const mm=t.map(x=>{const m=/^(\d\d):(\d\d)$/.exec(x);return m?+m[1]*60+ +m[2]:null});const k=mm.findIndex((v,i)=>i>0&&v!=null&&v>=720);if(k>0&&mm[k-1]!=null&&mm[k-1]<780){let lt;if(mm[k]-mm[k-1]>=120)lt=Math.max(690,Math.min(750,mm[k]-60));else{lt=Math.max(690,mm[k-1]+60);const sh=lt+60-mm[k];if(sh>0){for(let q=k;q<t.length;q++)if(mm[q]!=null)t[q]=f(mm[q]+sh);cur+=sh}}spots.splice(k,0,['午餐：在上午那一區吃完再移動','附近吃什麼，看這一頁下面的「這區吃什麼、買什麼」。','']);t.splice(k,0,f(lt))}}
 if(!small){for(const x of g){const ev=x.spots.find(sp=>/^晚上：|居酒屋$/.test(sp[0]));if(ev&&!spots.includes(ev)){spots.push(ev);t.push('晚上');break}}}
 return Object.assign({},A,{ids:g.map(x=>x.id),parts:g,merged:1,park:0,hours:(cur-start)/60,area:[...new Set(g.map(x=>String(x.area).replace(/（.*）/,'')))].join('＋'),name:g.map(x=>{const w=wishesOf(x)[0];return w?w[1]:String(x.name).replace(/一整天|＋.*$/g,'')}).join('＋'),spots,t,cl:undefined,off:undefined,clx:undefined})}
function capMust(){try{const L=WISH[S.city]||[];if(!L.length||!S.must||!S.must.length)return;let m=S.must.filter(k=>L.some(w=>w[0]===k));const cut=[];while(m.length&&!packWith(m).ok)cut.unshift(m.pop());if(cut.length||m.length!==S.must.length){S.must=m;if(cut.length)window.__wCut=cut.map(k=>(L.find(w=>w[0]===k)||[])[1]).filter(Boolean)}}catch(e){}}
function dayOfId(id){if(plan.arrW&&plan.arrW.id===id)return 0;if(plan.depW&&plan.depW.id===id)return plan.days.length-1;return plan.days.findIndex(d=>d.p&&(d.p.id===id||(d.p.ids||[]).includes(id)))}
function halfWord(id,day){try{if(plan.arrW&&plan.arrW.id===id)return '（抵達那天下午）';if(plan.depW&&plan.depW.id===id)return '（回家那天白天）';const p=plan.days[day].p;if(!p||!p.ids)return '';const i=p.ids.indexOf(id),n=p.ids.length;return n===2?(i===0?' 上午':' 下午'):(i===0?' 上午':i===1?' 下午':' 傍晚')}catch(e){return ''}}
function autoDays(){try{const W=wishItemsOf(S.must||[]).map(x=>x.id);return plan.days.map((d,i)=>d.p&&!d.p.ids&&!W.includes(d.p.id)?[i,d.p]:null).filter(Boolean)}catch(e){return []}}
const __build0=build;build=function(){capMust();return __build0.apply(this,arguments)};

function L1of(){const c=C();let L=plan.fam?c.lastFam:c.lastAdult;try{if(plan.depW){const m=mainSpot(plan.depW);return [m[0],m[1]]}if(inPlanDup(L[0]))L=['住的地方附近最後採買','前幾天已經去過'+L[0].replace(/吃.*$|＋.*$/g,'')+'，這天不重複排：在住宿附近買伴手禮、吃早午餐，行李整理好再去機場。']}catch(e){}return L}
function fmtWan(v){return (Math.round(v/1000)/10).toFixed(1).replace('.0','')}
function stayTierP(x){try{const sp=stayP(x),t=(plan&&plan.est&&plan.est.tier)||'std';return Math.round(t==='save'?sp.lo:t==='std'?sp.med:sp.hi*1.6)}catch(e){return stayP(x).med}}
function mergeNotes(){try{const out=[];plan.days.forEach((d,i)=>{if(d.p&&d.p.parts){const nm=d.p.parts.map(x=>String(x.name).replace(/一整天|＋.*$/g,''));const mv=C().mode==='driving'?'開車':'搭車',mn=HALFMIN[S.city]||25;out.push(d.p.parts.length===2?`${nm.join('和')}離得近（都在${halfG(d.p.parts[0].id)}），幫你排在 Day ${i+1} 上午和下午，中間${mv}約 ${mn} 分鐘。`:`${nm.map(x=>x.replace(/（.*?）/g,'')).join('、')}離得近（${String(d.p.area||'').split('・')[0]}），幫你排在 Day ${i+1} 同一天，每段${mv}約 ${mn} 分鐘。`)}});if(plan.arrW)out.push(`${String(plan.arrW.name).replace(/一整天|＋.*$/g,'')}排在抵達那天下午（你的班機中午前就到）。`);if(plan.depW)out.push(`${String(plan.depW.name).replace(/一整天|＋.*$/g,'')}排在回家那天白天（你是${depWord()}的班機）。`);return out}catch(e){return []}}
function isAutoDay(d){try{if(!d||!d.p||d.p.ids)return false;return !wishItemsOf(S.must||[]).some(x=>x.id===d.p.id)}catch(e){return false}}

/* ---------- 勾選景點的門票加進總價（大人票，照門票表第一個價格）；總價變低時說原因 ---------- */
function feeAdultTW(str){const m=String(str).match(/(¥|NT\$|₩)\s*([\d,]+)/);if(!m)return 0;const v=+m[2].replace(/,/g,'');return Math.round((m[1]==='¥'?v*RATE0:m[1]==='₩'?v*RATE_KR:v)/10)*10}
const KIDAGE={baby:0,small:3,big:6},KIDLB={baby:'0–2 歲',small:'3–5 歲',big:'6–12 歲'};
function feeTW(sym,v){return Math.round((sym==='¥'?v*RATE0:sym==='₩'?v*RATE_KR:v)/10)*10}
/* 從門票文字讀出年齡分級：回傳 [最小歲,最大歲,台幣] */
function feeRules(str){const all=String(str),s=all.split(/[；。]/)[0],R=[],C='(¥|NT\\$|₩)\\s*([\\d,]+)',n=x=>+String(x).replace(/,/g,'');let m;
 let re=new RegExp('(\\d+)\\s*[～~\\-]\\s*(\\d+)\\s*歲[^¥₩、，；]*?'+C,'g');while((m=re.exec(s)))R.push([+m[1],+m[2],feeTW(m[3],n(m[4]))]);
 re=new RegExp('(\\d+)\\s*歲以上(幼兒)?[^¥₩、，；～]*?'+C,'g');while((m=re.exec(s)))R.push([+m[1],m[2]?5:99,feeTW(m[3],n(m[4]))]);
 re=new RegExp('(\\d+)\\s*歲～小學生[^¥₩、，；]*?'+C,'g');while((m=re.exec(s)))R.push([+m[1],12,feeTW(m[2],n(m[3]))]);
 re=new RegExp('(?:中小學生|國中小|小・中學生)[^¥₩、，；]*?'+C);if((m=re.exec(s)))R.push([6,15,feeTW(m[1],n(m[2]))]);
 re=new RegExp('(?:^|[、，\\s])小學生[^¥₩、，；以]*?'+C);if((m=re.exec(s)))R.push([6,12,feeTW(m[1],n(m[2]))]);
 if((m=/(\d+)\s*歲以下[^、，；。]{0,12}免費/.exec(all)))R.push([0,+m[1],0]);if((m=/未滿\s*(\d+)\s*歲[^、，；。]{0,6}免費/.exec(all)))R.push([0,+m[1]-1,0]);
 if(/小學生以下免費/.test(all))R.push([0,12,0]);if(/中學生以下免費/.test(all))R.push([0,15,0]);if(/學齡前免費/.test(all))R.push([0,5,0]);if(/未上小學[^、，；。]{0,4}免費|未就學[^、，；。]{0,6}免費/.test(all))R.push([0,5,0]);{const mm=new RegExp('(\\d+)\\s*個月～小學生[^¥₩、，；]*?'+C).exec(s);if(mm)R.push([Math.ceil(+mm[1]/12),12,feeTW(mm[2],n(mm[3]))])}if(/(\d+)\s*個月(?:以下|未滿)[^、，；。]{0,6}免費|未滿\s*36\s*個月/.test(all))R.push([0,2,0]);
 return R}
/* 小孩票：有對到年齡分級就用那一級；比所有分級都小算免費（0）；完全沒有年齡資料就照大人票算 */
function kidFee(str,kind,adultP,ki){const a=((kind==='small'||kind==='big')&&ki!=null&&S.kidAge&&S.kidAge[ki]!=null)?S.kidAge[ki]:(kind in KIDAGE)?KIDAGE[kind]:9,R=feeRules(str);const c=R.filter(r=>a>=r[0]&&a<=r[1]).sort((x,y)=>(x[1]-x[0])-(y[1]-y[0]))[0];if(c)return [c[2],c[2]?'r':'f'];const priced=R.filter(r=>r[2]>0&&r[1]<90);if(priced.length&&a<Math.min(...priced.map(r=>r[0])))return [0,'f'];return [adultP,'a']}
function tixName(f,sp,x){const lm=String(f[1]).match(/^([^：，、¥$]{2,24})：/);const gen=lm&&/^(展望台|參拜費|拜觀費|入園票|付費區|只|白天|常設展|庭園|纜車|展示室|大人|\d+ 歲以上|網路票)/.test(lm[1]);return lm&&!gen?lm[1].replace(/（.*）/,''):gen?sp[0].replace(/（.*）/,''):/^開園|^搭|^先去|^按預約/.test(sp[0])?String(x.name).replace(/一整天|＋.*$/g,''):sp[0].replace(/（.*）/,'')}
const PAIDRE2=/門票|入園券|入場券|1 日券|買票/,NOFEE_IDS=['everland','legoland','hirakata','hp','puroland'];
function wishTickets(){try{const fam=S.who==='family',adults=S.who==='solo'?1:S.adults,kids=fam?(S.kids||[]):[],L=FEE[S.city]||[],out=[],miss=[],seen=new Set();
 const got=new Set(),pend=[],items=wishItemsOf(S.must||[]);for(const x of items){if(!wishesOf(x).length)continue;window.__feeIso=isoOfId(x.id);const sm=fam&&(S.kids||[]).some(k=>k!=='big'),tg=wishTagged(x);for(const sp of (sm?tg:[...new Set([...tg,...(wishKeep(x)||[])])])){if(!sp||seen.has(sp[0]))continue;seen.add(sp[0]);const f=L.find(r=>r[0].test(sp[0])&&!/^不想自己/.test(r[1]));const p=f?feeAdultTW(f[1]):0;
   if(!p){if(f)pend.push([sp[0].replace(/（.*）/,''),x.id]);continue}got.add(x.id);
   const ks=kids.map((k,ki)=>{let r=kidFee(f[1],k,p,ki);if(k==='baby'){if(r[1]==='a')r=[0,'f'];const r3=kidFee(f[1],'small',p);if(r[0]>r3[0])r=[r3[0],r3[1]]}return [k,r[0],r[1]]});out.push(carRow(f,sp,x,adults,kids)||[tixName(f,sp,x),p,x.id,ks,sp[0]])}}
 for(const x of items){if(got.has(x.id)||!wishesOf(x).length)continue;window.__feeIso=isoOfId(x.id);if(!plan.days.some(d=>d.p&&!d.p.parts&&d.p.id===x.id))continue;const sm=fam&&(S.kids||[]).some(k=>k!=='big');const sps=(sm&&!x.park)?shownSmall(x):(x.spots||[]);let best=null;for(const sp of sps){if(sp.syn||seen.has(sp[0]))continue;const f=L.find(r=>r[0].test(sp[0])&&!/^不想自己/.test(r[1]));if(!f)continue;const p=feeAdultTW(f[1]);if(p&&(!best||p>best[2]))best=[f,sp,p]}if(best){const [f,sp,p]=best;seen.add(sp[0]);got.add(x.id);const ks=kids.map((k,ki)=>{let r=kidFee(f[1],k,p,ki);if(k==='baby'){if(r[1]==='a')r=[0,'f'];const r3=kidFee(f[1],'small',p);if(r[0]>r3[0])r=[r3[0],r3[1]]}return [k,r[0],r[1]]});out.push(carRow(f,sp,x,adults,kids)||[tixName(f,sp,x),p,x.id,ks,sp[0]])}}
window.__feeIso=null;pend.forEach(m=>{if(!got.has(m[1]))miss.push(m)});for(const x of items){if(got.has(x.id)||miss.some(m=>m[1]===x.id)||!wishesOf(x).length)continue;const txt=x.spots.map(sp=>sp.join(' ')).join(' ')+x.name;if(NOFEE_IDS.includes(x.id)||(x.park&&PAIDRE2.test(txt)))miss.push([wishesOf(x)[0][1],x.id])}
 const total=out.reduce((a,b)=>a+(b[6]!=null?b[6]:b[1]*adults+b[3].reduce((c,k)=>c+k[1],0)),0);return{list:out,miss,adults,kids:kids.length,total}}catch(e){window.__feeIso=null;return{list:[],miss:[],adults:0,kids:0,total:0}}}
function wishNoFee(w){try{const id=(S.who==='family')?w[2]:w[3];return wishTickets().miss.some(m=>m[1]===id)}catch(e){return false}}
function tixLine(e){try{const t=e.tix;if(!t||(!t.list.length&&!(t.miss||[]).length))return'';let h='';
 if(t.list.length){const nmf=v=>S.who==='family'?v:String(v).replace(/兒童|親子/g,'');const rows=t.list.map(x=>{if(x[5])return `・${esc(x[5])}`;const kp=x[3].map((k,ki)=>`${k[0]==='small'&&S.kidAge&&S.kidAge[ki]!=null?(S.kidAge[ki]===3?'3 歲':'4–5 歲'):k[0]==='big'&&S.kidAge&&S.kidAge[ki]===12?'12 歲':k[0]==='big'&&S.kidAge&&S.kidAge[ki]===6?'6–11 歲':KIDLB[k[0]]} ${k[1]?money(k[1]):'免費 0'}${k[2]==='a'?'（查不到兒童票，照大人票算）':''}${k[2]==='r45'?'（3 歲免費、4–5 歲要買兒童票，這裡照 4–5 歲算）':''}`);const sub=x[1]*t.adults+x[3].reduce((c,k)=>c+k[1],0);const cd=closedDayOf(x[2]);return `・${esc(nmf(x[0]))}：大人 ${t.adults} 人 × ${money(x[1])}${kp.length?'；小孩 '+kp.join('、'):''}＝${money(sub)}${cd?`（排到 ${cd.slice(5).replace('-','/')} 休館日，換日期後才用得到）`:''}`});
  h+=`<br>行程裡的景點門票（你勾的景點，加上同一天順路排進去、查得到票價的；沒有標價的小景點算在上面「吃喝交通」的零星小門票裡）：<br>${rows.join('<br>')}<br>門票合計 ${money(t.total)}。大人照查到的票價算：${(()=>{try{const D=(window.DATEFEE||{})[S.city];const r=D&&t.list.find(x=>D.ids.includes(x[2]));if(!r)return'';const p=parkPrice(S.city,isoOfId(r[2]));return p?`${S.city==='東京'?'迪士尼':'環球影城'}照你排到那天（${p.md}）的官網價，其他`:''}catch(e){return''}})()}寫「起」的是官網最低價，實際可能高一點${t.kids?'；小孩照各景點的年齡分級算，每一格用最小的年齡去對（0–2 歲用 0 歲、3–5 歲用 3 歲、6–12 歲用 6 歲），免費的寫 0；小孩年紀比較大時，實際票價可能高一級':''}。`}
 if((t.miss||[]).length)h+=`<br><b>門票未計入</b>：${[...new Set(t.miss.map(m=>esc(m[0])))].join('、')}（沒有可靠的票價資料，要自己另外抓）。`;return h}catch(x){return''}}
function lowerWhy(){try{const e=plan.est,W=window,key=[S.city,S.who,S.days,S.adults,(S.kids||[]).join(''),S.from,S.date].join('|'),sig=(S.must||[]).slice().sort().join('+');if(W.__ec&&W.__ec.key!==key){W.__ep=null}else if(W.__ec&&W.__ec.sig!==sig){W.__ep=W.__ec}W.__ec={key,sig,total:e.total,stay:e.stayName,roomP:e.roomP,air:e.air,seatP:e.seatP,tier:e.tier,hotel:e.hotel,flight:e.flight,local:e.local};const p=W.__ep;if(!p||p.key!==key||e.total>=p.total)return'';const nNow=(S.must||[]).length,nPrev=p.sig?p.sig.split('+').length:0;if(!nNow||nNow<nPrev)return'';const r=[],nm=x=>String(x).replace(/（.*）/,'');if(e.tier!==p.tier)r.push(`價位從「${TIER[p.tier]}」變成「${TIER[e.tier]}」`);if(e.hotel<p.hotel)r.push(p.stay!==e.stayName?`住宿區從${nm(p.stay)}換成${nm(e.stayName)}，每晚房價 ${money(p.roomP)} → ${money(e.roomP)}`:`住宿每晚房價 ${money(p.roomP)} → ${money(e.roomP)}`);if(e.flight<p.flight)r.push(`機票改用${e.air==='lcc'?'廉航':'傳統航空'}，每人來回 ${money(p.seatP)} → ${money(e.seatP)}`);if(e.local<p.local)r.push('行程裡的景點門票變少了');if(!r.length)return'';return `<p class="note" style="margin:6px 0 0"><b>總價比你改勾選景點之前少 ${money(p.total-e.total)}</b>，原因：${r.join('；')}。</p>`}catch(x){return''}}
/* 海遊館開館時間（官網月曆 2026/12/3 看的）：2027/1 平日 10:00、週末 9:30，1/13、1/14 休館 */
const KAI_OPEN={'2027-01':{1:'09:00',2:'08:30',3:'08:30',9:'09:30',10:'09:00',11:'09:00',16:'09:30',17:'09:30',23:'09:30',24:'09:30',30:'09:30',31:'09:30'}};
function kaiOpen(iso){const m=KAI_OPEN[String(iso).slice(0,7)];if(!m)return'';return m[+iso.slice(8)]||'10:00'}

/* ---------- 每天的標題照實際排的寫：標題裡某一段（例：啤酒博物館＋「藻岩山」）如果是你勾的景點、而且已經排在別天，這天就不再排、標題也拿掉那一段 ---------- */
function trimDupNames(){if(!plan||!plan.days)return;const ck=s=>String(s).replace(/一整天|（.*?）/g,'').trim();plan.days.forEach(d=>{const p=d.p;if(!p||p.merged||p.parts||p.park)return;const parts=String(p.name).split('＋');if(parts.length<2)return;const own=(wishesOf(p).length?wishKeep(p):[]).map(sp=>sp[0]);const T=[];plan.days.forEach(e=>{if(!e.p||e.p===p)return;(e.p.parts||[e.p]).forEach(q=>{if(q.id!==p.id&&wishesOf(q).length)wishKeep(q).forEach(sp=>T.push(String(sp[0])))})});if(!T.length)return;const drop=parts.filter((k,i)=>i>0&&ck(k).length>=2&&T.some(t=>t.includes(ck(k)))&&!own.some(t=>t.includes(ck(k))));if(!drop.length)return;const keys=drop.map(ck);const spots=p.spots.filter(sp=>!keys.some(k=>String(sp[0]).includes(k)));if(spots.length<2)return;const q=Object.assign({},p,{name:parts.filter(k=>!drop.includes(k)).join('＋'),spots});if(p.t&&p.t.length===p.spots.length)q.t=p.t.filter((_,j)=>!keys.some(k=>String(p.spots[j][0]).includes(k)));d.p=q})}

/* ---------- 開館時間（2026/12/3 開各官網看的）：開館前不排進場；[標題, 開館分, 最後入場分 或 函式, 說明] ---------- */
const OPENT=[
 [/^上野動物園/,570,960,'9:30～17:00，16:00 停止入園；每週一休（遇假日改隔天）、12/29～1/1 休'],
 [/^吉卜力美術館/,600,960,'10:00～18:00，最後一個入場時段 16:00；每週二休，另有不定期的長休館'],
 [/^大阪城天守閣/,540,1050,'9:00～18:00，17:30 停止入館；12/28～1/1 休'],
 [/^通天閣/,540,1275,'9:00～21:45，21:15 停止入場；沒有固定休館日'],
 [/^首里城正殿/,510,m=>m>=4&&m<=11?1110:1050,'付費區 12～3 月 8:30～18:00（17:30 停止入場）、4～11 月到 19:00；目前沒有預定休園日'],
 [/美麗海水族館/,510,1050,'8:30～18:30，17:30 停止入館；到 2027/3/31 沒有休館日'],
 [/^景福宮/,540,m=>m<=2||m>=11?960:m>=6&&m<=8?1050:1020,'1～2 月 9:00～17:00（16:00 停止入場）；每週二休'],
 [/^SEA LIFE COEX/,600,1140,'10:00～20:00，19:00 停止入場；全年無休'],
 [/墨田水族館/,600,1140,'平日 10:00～20:00、週末假日 9:00～21:00，閉館前 1 小時停止入館；全年無休'],
 [/^COEX 星空圖書館/,630,1290,'COEX 商場 10:30～22:00；免費'],
 [/^海遊館$/,0,0,'']
];
function openOf(title,iso){if(/^(搭車去|開車去|搭團體巴士)/.test(String(arguments[0])))return null;const r=OPENT.find(r=>r[0].test(String(title)));if(!r||!r[3])return null;const mo=+String(iso||'2027-01-15').slice(5,7);return{open:r[1],last:typeof r[2]==='function'?r[2](mo):r[2],txt:r[3]}}
function openFix(title,tm,iso){try{if(TR_RE.test(String(title)))return tm;const m0=/^(\d\d):(\d\d)$/.exec(String(tm));if(m0&&iso){let ex=0;for(const r of OUT_OPEN)if(r[0].test(String(title)))ex=Math.max(ex,r[1](iso));if(ex&&(+m0[1]*60+ +m0[2])<ex)tm=String(Math.floor(ex/60)).padStart(2,'0')+':'+String(ex%60).padStart(2,'0')}const o=openOf(title,iso),m=/^(\d\d):(\d\d)$/.exec(String(tm));if(!o||!m)return tm;const v=+m[1]*60+ +m[2];if(v<o.open)return String(Math.floor(o.open/60)).padStart(2,'0')+':'+String(o.open%60).padStart(2,'0');return tm}catch(e){return tm}}
function openTip(title,iso){const o=openOf(title,iso);return o?`開館時間（官網 2026/12/3 查）：${o.txt}。`:''}
const HOLJP=['2027-01-01','2027-01-11','2027-02-11','2027-02-23','2027-03-21','2027-03-22','2027-04-29','2027-05-03','2027-05-04','2027-05-05','2027-07-19','2027-08-11','2027-09-20','2027-09-23','2027-10-11','2027-11-03','2027-11-23'];
function partClosed(q,iso){try{if(!q||!iso)return false;if(q.clG&&iso>=q.clG.from&&iso<=q.clG.to)return q.clG.list.includes(iso);if(q.clJ&&iso>=q.clJ.from&&iso<=q.clJ.to)return q.clJ.list.includes(iso);if(q.clJ)return new Date(iso+'T00:00:00Z').getUTCDay()===1&&!HOLJP.includes(iso);const hol=x=>!KR()&&HOLJP.includes(x),dow=new Date(iso+'T00:00:00Z').getUTCDay(),prev=addDays(iso,-1);const on=k=>({mon:1,tue:2,wed:3})[k];if(offNote(q,iso))return true;if(q.cl&&((dow===on(q.cl)&&!hol(iso))||(!q.clSoft&&dow===(on(q.cl)%7)+1&&hol(prev)&&new Date(prev+'T00:00:00Z').getUTCDay()===on(q.cl))))return true;if(CLDATE(q,iso))return true;if(q.clx&&q.clx(iso))return true}catch(e){}return false}

/* 樂園營業時間（官網 2026/12/3 查）：USJ 行事曆 2027/1/13～16 是 9:00～20:00；迪士尼 12/3 當天 9:00～21:00，1 月的官網還沒公布 */
const PARKH={usj:iso=>(iso>='2027-01-13'&&iso<='2027-01-16')?'官網行事曆：這天營業 9:00～20:00；全年無休。':'營業時間每天不同，出發前看官網行事曆；全年無休。',disney:iso=>disH('tdl',iso),disneyland:iso=>disH('tdl',iso),disneysea:iso=>disH('tds',iso)};

/* ---------- 超出預算照實寫（不替使用者改預算）、休館警告的名稱和下一步 ---------- */
function overInfo(){try{const e=plan.est;if(!plan.short||plan.short<=0)return null;const b=plan.b0,tix=e.tixT||0,r=[];let stayChanged=false;if(tix>0)r.push(`行程裡的景點門票共 ${money(tix)}`);if(b&&e.hotel>b.hotel){stayChanged=b.stay!==e.stayName;r.push(stayChanged?`住宿區從${String(b.stay).replace(/（.*）/,'')}換成${String(e.stayName).replace(/（.*）/,'')}，每晚 ${money(b.roomP)} → ${money(e.roomP)}，${e.nights} 晚多 ${money(e.hotel-b.hotel)}`:`住宿每晚 ${money(b.roomP)} → ${money(e.roomP)}，多 ${money(e.hotel-b.hotel)}`)}if(b&&e.flight>b.flight)r.push(`機票多 ${money(e.flight-b.flight)}`);return{over:plan.short,budget:S.budget,total:e.total,tix,reasons:r,stayChanged,stay0:b?b.stay:'',stay:e.stayName}}catch(x){return null}}
function overNote(){const o=overInfo();if(!o||!S.tier)return'';return `<div class="warn" data-over="1" style="margin:0 0 10px">你選的預算是 ${money(o.budget)}，照現在的行程預估 ${money(o.total)}，<b>超出 ${money(o.over)}</b>。${o.reasons.length?'多出來的是：'+o.reasons.join('；')+'。':''}預算沒有幫你改：要調高請點最上面的「預算」，或取消一個要門票的景點。</div>`}
function closeName(p){try{const w=wishesOf(p)[0];if(w)return w[1]}catch(e){}return p.clName||String(p.name).split('＋')[0].split('：')[0]}
function closeTail(d){try{if(isAutoDay(d)&&plan.spare.length)return '建議按下面「↻ 這天是系統推薦的，換一個」換掉。'}catch(e){}return '這是你勾的景點：建議改出發日期，或<button type="button" class="mini lnk" data-jump="wishTop">回上面「這趟一定要去哪？」取消它 ›</button>'}

function closeWord(q){return q&&q.clJ?'的休園日（官網營業日曆 2026/12/3 查；2027/1 起原則每週一休園，假日、旺季除外）':'的休館日'}

function swapDay(di){const day=plan.days[di];if(!isAutoDay(day))return;const iso=addDays(S.date,di),used=new Set(plan.days.filter(x=>x.p).flatMap(x=>x.p.ids||[x.p.id]));let k=plan.spare.findIndex(n=>!used.has(n.id)&&!n.ids&&!(typeof partClosed==='function'&&partClosed(n,iso))&&!(typeof inPlanDup==='function'&&inPlanDup(String(n.name).split('＋')[0])));if(k<0)k=plan.spare.findIndex(n=>!used.has(n.id)&&!n.ids);if(k<0)return;const n=plan.spare.splice(k,1)[0];plan.spare.push(day.p);day.p=n;try{trimDupNames()}catch(e){}fixMidSenaga();kibuneFix();try{const b0=plan.b0,e2=estimate(plan.est.tier);plan.est=e2;plan.short=Math.max(0,e2.total-S.budget);plan.b0=b0}catch(e){}plan.fresh=true;savePlan();save();{const y=window.scrollY;screen();window.scrollTo({top:y})}return}

function closedDayOf(id){try{for(let i=0;i<plan.days.length;i++){const p=plan.days[i].p;if(!p)continue;const q=(p.parts||[p]).find(q=>q.id===id||(q.ids||[]).includes(id));if(q){const iso=addDays(S.date,i);return partClosed(q,iso)?iso:''}}}catch(e){}return''}

/* 系統推薦排到要買票的樂園或大景點（門票約 NT$500 以上）：門票沒有算進總價，明細要講清楚 */
function itemFee(x){try{const L=FEE[S.city]||[];let best=null;for(const sp of (x.spots||[])){if(sp.syn)continue;const f=L.find(r=>r[0].test(sp[0])&&!/^不想自己/.test(r[1]));if(!f)continue;const p=feeAdultTW(f[1]);if(p&&(!best||p>best[1]))best=[tixName(f,sp,x),p,(String(f[1]).match(/(¥|₩)\s*[\d,]+/)||[''])[0].replace(/\s/g,''),0,/算車不算人/.test(f[1])?(()=>{const c=carCalc(f,S.who==='solo'?1:S.adults,S.who==='family'?(S.kids||[]).length:0);return `天空膠囊列車算車不算人，${c.n} 個人要坐 ${c.cars.length} 車（${c.cars.map(v=>v+' 人座').join('＋')}），₩${c.won.toLocaleString()}（約 ${money(c.tw)}）`})():'',sp[0]]}return best}catch(e){return null}}
function autoFeeDays(){try{const P=PARKFEE[S.city],out=[];plan.days.forEach((d,i)=>{if(!isAutoDay(d))return;const p=d.p;if(P&&P.ids.includes(p.id))return;if(COMBO[S.city+'|'+p.id])return;const sm=S.who==='family'&&(S.kids||[]).some(k=>k!=='big');const pv=(sm&&!p.park&&!p.parts)?Object.assign({},p,{spots:smallShown(p)}):p;const f=itemFee(pv),cm=cardMax(pv);if(f&&f[1]>=500)out.push([i,String(p.name).replace(/一整天/,''),f]);else if(cm>=500)out.push([i,String(p.name).replace(/一整天/,''),['卡片上寫的票價',cm,'',1]]);else if(!f&&(p.park||NOFEE_IDS.includes(p.id)))out.push([i,String(p.name).replace(/一整天/,''),null])});return out}catch(e){return []}}
function cardMax(p){try{if(COMBO[S.city+'|'+p.id])return 0;const txt=(p.spots||[]).map(s=>s.join(' ')).join(' ');const pr=[...txt.matchAll(/(大人|門票|入場|入園|一般|票)[^。；，]{0,14}?(¥|₩)\s?([\d,]+)/g)].map(m=>feeAdultTW(m[2]+m[3]));return Math.max(0,...pr)}catch(e){return 0}}
function autoFeeNote(){try{const A=autoFeeDays();if(!A.length)return'';const nm=v=>S.who==='family'?v:String(v).replace(/兒童|親子/g,'');return A.map(([i,n0,f])=>{const n=(()=>{try{return dayTitleOf(i)||n0}catch(e){return n0}})();return `<br><span data-autofee="${i}" data-src="${esc(f&&f[5]||'')}">Day ${i+1} 系統幫你排了${esc(n)}：${f&&f[3]?`這天卡片上寫的票價最高約 ${money(f[1])}（看你選哪一種），`:f&&f[4]?`${esc(f[4])}，`:f?`${esc(nm(f[0]))}大人${f[2]?' '+f[2]+'（約 '+money(f[1])+'）':'約 '+money(f[1])}，`:'要另外買門票（沒有可靠的票價資料），'}這筆<b>沒有算進上面的總價</b>，那天會比每天平均花得多，請自己多抓；在上面「這趟一定要去哪？」勾它，門票就會算進去。</span>`}).join('')}catch(e){return''}}
function closedFix(p,x,iso){try{if(!p||p.parts||!partClosed(p,iso))return x;const cn=p.clName||closeName(p);const cut=t=>String(t||'').split('。').filter(z=>z&&!/不要排在週|都是週.休館|國立科學博物館|開門就進去/.test(z)).map(z=>z+'。').join('');if(cn&&String(x[0]).includes(String(cn).replace(/（.*$/,''))&&p.id!=='kaiyukan')return [x[0],'這天休館，要換日期才進得去。',''];if(p.id==='ueno'&&/兒童動物園/.test(x[0]))return ['上野公園放電','動物園今天休館，園內的兒童動物園也沒開；到上野公園空地讓小孩跑，常常會跟日本小朋友玩在一起。',''];return [x[0],cut(x[1])||x[1],cut(x[2])]}catch(e){return x}}

/* 瀨長島排在中間天（不是回家那天）時，不寫「最後一天順路」、也不排「還車、去機場」 */
function fixMidSenaga(){try{if(!plan||!plan.days)return;plan.days.forEach(d=>{const fx=q=>{if(!q||q.id!=='senaga'||q._mid)return q;return Object.assign({},q,{_mid:1,name:String(q.name).replace(/（最後一天順路）/,''),spots:(q.spots||[]).filter(sp=>!/^還車、去機場/.test(sp[0])).concat([['回住宿或到豐崎的 iias 商場逛逛','水族館樓下就是 iias 沖繩豐崎，美食街、超市、伴手禮都有；晚餐吃完再開車回住宿。','']])})};if(d.p&&d.p.parts){d.p.parts=d.p.parts.map(fx);if(d.p.spots)d.p.spots=d.p.spots.filter(sp=>!/^還車、去機場/.test(sp[0]));if(d.p.name)d.p.name=String(d.p.name).replace(/（最後一天順路）/,'')}else if(d.p)d.p=fx(d.p)})}catch(e){}}
function kibuneFix(){try{if(S.city!=='京都'||typeof KIBUNE_SMALL==='undefined')return;const sm=!!(plan&&plan.small);const fx=q=>{if(!q||q.id!=='kibune')return;if(!q._sp0){q._sp0=q.spots;q._nm0=q.name}q.spots=sm?KIBUNE_SMALL:q._sp0;q.name=sm?'貴船神社＋貴船川散步':q._nm0};[POOL.family,POOL.adult,plan&&plan.spare,plan&&plan.days&&plan.days.map(d=>d.p)].forEach(L=>(L||[]).forEach(q=>{fx(q);if(q&&q.parts)q.parts.forEach(fx)}))}catch(e){}}
const __build1=build;build=function(){const r=__build1.apply(this,arguments);fixMidSenaga();kibuneFix();return r};

function shownSmall(x){return smallShown(x)}
function smallShown(x){try{if(isOut(x))return outShown(x);const nm=sp=>!mealOnly(sp[0]);if(wishesOf(x).length){const k=wishKeep(x).filter(sp=>!/^(午餐|晚餐|早餐|晚上|傍晚)/.test(sp[0]));const ld=(/^搭/.test(String((x.spots[0]||[])[0]))&&!k.includes(x.spots[0]))?[x.spots[0]]:[];return [...ld,...k,...x.spots.filter(sp=>!k.includes(sp)&&!ld.includes(sp))].filter(nm).slice(0,Math.max(2,k.length))}return (x.spots||[]).filter(nm).slice(0,2)}catch(e){return (x.spots||[]).slice(0,2)}}

/* ---------- 帶小小孩的郊外一日遊：不排固定午睡，景點連著排，午睡排在回程車上 ---------- */
function outRide(p){try{const base=baseOf(),R=ROUTE[p.id]||{},rk=(typeof RKEY!=='undefined'&&RKEY[base])||base;return rideMin(R[rk])||0}catch(e){return 0}}
function mealOnly(t){t=String(t);return /(^|[^早])午餐/.test(t)&&!/＋/.test(t)}
const OUT_IDS=['otaru','dazaifu','takino','tosu','marine','kibune','tachikawa'],OUT_NOT=['umeda','ikebukuro','disney','disneysea','puroland','railway'],TR_RE=/^搭|^開車去|新幹線到|特急到/;function isOutSelf(p){try{return !!p&&!OUT_NOT.includes(p.id)&&(OUT_IDS.includes(p.id)||/一日/.test(String(p.name)))}catch(e){return false}}function isOut(p){try{if(!p||p.park||p.parts||p.merged||OUT_NOT.includes(p.id))return false;return isOutSelf(p)||outRide(p)>=60}catch(e){return false}}function nearOut(p){try{const nm=String(p.name),rm=outRide(p);return isOutSelf(p)&&!/一日團/.test(nm)&&rm>0&&rm<40&&!TR_RE.test(String(((p.spots||[])[0]||[])[0]))}catch(e){return false}}function outKind(p){if(!isOutSelf(p))return '離住的地方較遠・一日來回';return nearOut(p)?'近郊半天':'郊外一日遊'}const OUT_OPEN=[[/鳥栖 Premium Outlets/,()=>600],[/吉卜力大倉庫/,iso=>{const w=new Date(iso+'T00:00:00Z').getUTCDay();return (w===0||w===6||HOLJP.includes(iso))?540:600}],[/^海洋世界/,iso=>{const m=+String(iso).slice(5,7);return (m===12||m<=2)?600:570}]];function outOpen(title,iso){let v=0;try{const o=openOf(title,iso);if(o)v=o.open}catch(e){}for(const r of OUT_OPEN)if(r[0].test(String(title)))v=Math.max(v,r[1](iso));return v}
const OUT_RET=/^回|^下午回|^傍晚回|下山|^晚上|^晚餐|再回[\u4e00-\u9fa5]{1,6}$/;
const KIBUNE_SMALL=[['貴船神社本宮','叡山電鐵在「貴船口」站下車（鞍馬的前一站），轉京都巴士 33 號約 5 分鐘到「貴船」站，再走約 5 分鐘。紅燈籠石階是經典畫面，水占卜籤放進水裡才會浮出字。','本宮前是石階，推車推不上去，先收起來或用揹巾。'],['午餐：貴船的餐廳','神社前這條路上有幾間餐廳。溪上的川床料理只有 5～9 月、要先訂位，其他月份在室內吃。',''],['貴船川沿路散步','本宮前後這段路沿著溪走、坡度很緩，走到小孩累了就折返。路窄、會有車經過，牽好小孩。','鞍馬寺走到貴船的山路健行約 1.5 小時，適合大一點的小孩或大人；帶 0～5 歲這趟先不排。']];
function outShown(p){try{const sp=(p.id==='kibune'&&plan&&plan.small)?KIBUNE_SMALL:(p.spots||[]),nm=String(p.name),tour=/一日團/.test(nm),rm=outRide(p)||(tour?150:0),cap=tour?3:2,near=nearOut(p),drive=(()=>{try{return C().mode==='driving'}catch(e){return false}})();let k=[];try{if(wishesOf(p).length)k=wishKeep(p).filter(x=>!/^(午餐|晚餐|早餐|晚上|傍晚)/.test(x[0])&&!OUT_RET.test(x[0])&&!mealOnly(x[0]))}catch(e){}const keep=new Set();let mealJ=-1,trFirst=false;const sights=[];sp.forEach((x,j)=>{const t=String(x[0]);if(OUT_RET.test(t)||/^(晚餐|早餐|晚上|傍晚)/.test(t))return;if(j===0&&TR_RE.test(t)){keep.add(j);trFirst=true;return}if(mealOnly(t)){if(mealJ<0)mealJ=j;return}sights.push(j)});const kj=k.map(x=>sp.indexOf(x)).filter(j=>sights.includes(j));let chosen,later=[];if(near){const kq=sights.length?[sights[0],...kj.filter(j=>j!==sights[0])]:kj;chosen=kq.slice(0,cap);later=kq.slice(cap);for(const j of sights){if(chosen.length>=cap)break;if(!chosen.includes(j)&&!later.includes(j))chosen.push(j)}}else{chosen=sights.slice(0,cap);kj.forEach(j=>{if(!chosen.includes(j))chosen.push(j)})}chosen.forEach(j=>keep.add(j));let arr=[...keep].sort((a,b)=>a-b).map(j=>sp[j]);const fs=arr.findIndex(x=>!TR_RE.test(String(x[0])));const hasMeal=arr.some(x=>/(^|[^早])午餐/.test(String(x[0])));if(!hasMeal){const m=mealJ>=0?sp[mealJ]:Object.assign(['午餐：在景點附近吃','郊外這天不回市區吃：到了就先看好附近的餐廳，11 點半前後吃、避開人潮；找不到合適的，就先買好便當、飯糰，上車前或在車上吃。小孩吃飽，回程比較好睡。',''],{syn:1});arr.splice(fs>=0?fs+1:arr.length,0,m)}if(!trFirst&&(rm>=40||tour)){const first=arr.find(x=>!mealOnly(x[0]))||arr[0];const dst=String(first?first[0]:'').replace(/（.*?）/g,'').replace(/^先去/,'').split(/[＋、：:]/)[0];arr.unshift(Object.assign(tour?[`搭團體巴士出發（去程約 ${rm} 分）`,'一日團是整天跟車：早上集合上車，小孩起得早，去程可以先在車上補眠。','集合時間和地點照你訂的團為準，前一晚先確認；推車能不能上車也先問。']:[`${drive?'開車去':'搭車去'}${dst}（約 ${rm} 分）`,drive?'郊外這天早點出門，小孩可以在車上吃早餐、補眠；路線看上面「怎麼去」。':'郊外這天早點出門，去程小孩可以在車上吃早餐、看風景；車程和轉車方式看上面「怎麼去」。',''],{syn:1}))}arr.later=near?sights.filter(j=>!chosen.includes(j)).slice(0,2).map(j=>String(sp[j][0])):[];arr.near=near;return arr}catch(e){return (p.spots||[]).slice(0,3)}}
function outPlan(p,shown,iso){const nm=String(p.name),tour=/一日團/.test(nm),rm=outRide(p)||(tour?150:0),f=v=>String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0'),up=(v,q)=>Math.ceil(v/q)*q;const isTr=(x,j)=>j===0&&TR_RE.test(String(x[0]));const hasTr=!!(shown[0]&&isTr(shown[0],0)),fi=hasTr?1:0,rx=rm||60;let S1=570;try{if(shown[fi])S1=Math.max(S1,outOpen(shown[fi][0],iso)||0)}catch(e){}const times=[];if(hasTr){let dep=Math.floor((S1-rx)/10)*10;if(dep<450){dep=450;S1=up(dep+rx,10)}times.push(f(dep))}let t=S1;shown.forEach((x,j)=>{if(j<fi)return;const ti=String(x[0]);if(mealOnly(ti))t=Math.max(t,660);times.push(f(j===fi?t:up(t,30)));t=(j===fi?t:up(t,30))+(mealOnly(ti)?60:90)});const drive=(()=>{try{return C().mode==='driving'}catch(e){return false}})();const later=(shown.later||[]);let ret;if(tour)ret=['傍晚','搭團體巴士回程（照團的時間；下午小孩在推車上睡，回程車上休息）','一日團的回程時間是固定的，照行程表走，通常傍晚才上車：去程先在車上補眠，下午就讓小孩在推車上睡，大人照樣逛；回程車上再休息。','回到市區通常已經傍晚，晚餐在下車的地方附近解決。'];else if(shown.near)ret=[f(Math.min(up(t,30),840)),`回住的地方睡午覺（門到門約 ${rm+15}～${rm+25} 分，路上睡著就讓他睡）`,'近郊這天不把景點切成上午、下午兩半：上午到中午連著玩完、吃過午餐就回去，小孩回到住的地方睡午覺；睡醒在附近走走、吃晚餐。在景點裡想睡，就放推車上睡。',later.length?`睡醒有力氣再去：${later.join('、')}。`:''];else ret=[f(up(t,30)),drive?`開車回住宿（${rm?'約 '+rm+' 分，':''}小孩在安全座椅上睡午覺）`:`搭車回住的地方（${rm?'約 '+rm+' 分，':''}小孩在車上睡午覺）`,'這天不另外排午睡：上午到中午把景點連著玩完，回程剛好是小孩平常午睡的時間，上車就讓他睡。在景點裡想睡，就放推車上睡，大人照樣逛。','回程的車票先訂好；回到住的地方附近再吃晚餐，早點休息。'];return {times,ret,later}}
/* 天空膠囊列車這種「算車不算人」的票：照人數算要幾車 */
function carCalc(f,adults,kidsN){const P={};[...String(f[1]).matchAll(/(\d)\s*人[^₩、；]*?₩\s*([\d,]+)/g)].forEach(m=>P[+m[1]]=+m[2].replace(/,/g,''));const n=adults+kidsN;let left=n,won=0,cars=[];while(left>0){const c=Math.min(4,left===5?3:left),seat=Math.max(2,c);won+=P[seat]||P[2];cars.push(seat);left-=c}return {n,cars,won,tw:feeTW('₩',won)}}
function carRow(f,sp,x,adults,kids){try{if(!/算車不算人/.test(f[1]))return null;const c=carCalc(f,adults,kids.length);return ['天空膠囊列車',Math.round(c.tw/adults),x.id,kids.map(k=>[k,0,'f']),sp[0],`天空膠囊列車（算車不算人，單程）：${c.n} 個人坐 ${c.cars.length} 車（${c.cars.map(v=>v+' 人座').join('＋')}），₩${c.won.toLocaleString()}＝${money(c.tw)}${c.n===1?'；一個人也要付 2 人座的車錢':''}`,c.tw]}catch(e){return null}}
/* 套票已經含車錢和餐：不另外加，也不提醒要多抓 */
const COMBO={'東京|misaki':'京急「三崎鮪魚票」（紙本票品川出發 ¥5,000，約 NT$1,050）已經包含：京急來回電車、當地巴士、一餐鮪魚料理、一張設施體驗券。這天的車錢和午餐本來就算在上面「吃喝交通」每天的平均裡，所以沒有再另外加這張票，也沒有另外算電車、鮪魚餐或設施門票，不會重複算。'};
function comboNote(){try{return plan.days.map((d,i)=>{const p=d.p;if(!p)return'';return (p.parts||[p]).map(q=>COMBO[S.city+'|'+q.id]?`<br><span data-combo="${i}">Day ${i+1} ${esc(String(q.name))}：${esc(COMBO[S.city+'|'+q.id])}</span>`:'').join('')}).join('')}catch(e){return''}}
/* 小小孩版：清單名稱、分頁區域都照卡片上實際排的格子 */
function unesc(t){return String(t).replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'")}
function dayShownOf(i){try{const h=dayBody(i);const hs=[...h.matchAll(/<h3>([^<]*)<\/h3>/g)].map(m=>unesc(m[1]));const m=/<h2>([^<]*)<\/h2>/.exec(h);return {title:m?unesc(m[1]):'',h:hs}}catch(e){return {title:'',h:[]}}}
function dayTitleOf(i){try{const p=plan.days[i].p;if(!p)return'';if(!plan.small||p.park||p.parts)return String(p.name).replace(/一整天/,'');return (dayShownOf(i).title||String(p.name)).replace(/一整天/,'')}catch(e){return ''}}
function dayAreaOf(i){try{const p=plan.days[i].p,area=String(p.area);if(!plan.small||p.park||p.parts)return area;dayBody(i);const dr=(window.__drop||{})[i]||[],sh=(window.__shown||{})[i]||[];if(!dr.length)return area;const parts=area.split(/[・＋]/);const keep=parts.filter(a=>!(hitTok(a,dr)&&!hitTok(a,sh)));return keep.length?keep.join('・'):area}catch(e){return ''}}

function tokT(t){return String(t).replace(/[（）()]/g,' ').split(/[＋、・：:，,\s\/或]+/).map(x=>x.replace(/^(午餐|晚餐|早餐|先去|搭|逛)/,'').replace(/一日遊|一日團|一日|一整天/,'')).filter(x=>x.length>=2&&!/^(週|晚上|傍晚|下午|上午)/.test(x))}
function hitTok(part,list){const a=tokT(part),b=list.flatMap(tokT);return a.some(x=>b.some(y=>x.includes(y)||y.includes(x)||(x.length>=3&&y.length>=3&&x.slice(0,3)===y.slice(0,3))))}

try{for(const g of ['family','adult']){const p=((CT['福岡']||{}).pool||{})[g]&&CT['福岡'].pool[g].find(x=>x.id==='marine');if(p){p.clx=iso=>iso>='2027-01-18'&&iso<='2027-01-21';p.clName='海之中道海洋世界'}}}catch(e){}

/* 迪士尼 2027/1 營業時間（官網每日行事曆 2026/12/4 逐日查）：兩園 1 月都是 9:00～21:00，例外：1/28 兩園 9:00～19:00、海洋 1/22 9:00～18:30 */
function disH(pk,iso){try{if(String(iso).slice(0,7)==='2027-01'){const ex={tdl:{'2027-01-28':'9:00～19:00'},tds:{'2027-01-22':'9:00～18:30','2027-01-28':'9:00～19:00'}}[pk]||{};const h=ex[iso]||'9:00～21:00';return `官網行事曆（2026/12/4 查）：這天營業 ${h}${ex[iso]?'，比平常早關，晚上的遊行、煙火先看官網有沒有':''}；全年無休。`}}catch(e){}return '營業時間每天不同，出發前看官網行事曆；全年無休。'}

function descFix(title,desc,iso){try{if(/^海洋世界/.test(String(title))&&iso>='2027-01-12'&&iso<='2027-04-09')return '九州的海為主題，海獺、企鵝都能近看。2027/1/12～4/9 表演池整修，海豚秀、海獅秀暫停（官網公告，工程順利會提早恢復）；這段時間改看外洋大水槽的表演和各池的餵食時間。';if(/^道頓堀/.test(String(title))&&S.city==='大阪'&&/固力果/.test(String(desc))&&iso>='2026-12-01'&&iso<='2027-05-31')return String(desc)+'（固力果跑跑人看板 2026/12 起換新施工、用布幕包著，預計 2027 年春天才換好；出發前查一下最新狀況。）'}catch(e){}return desc}
