/* ===== 第四批新城市（2026-12-11 實查，底稿 hidden_files/city-{phuket,nhatrang,cebu,manila,kotakinabalu,penang}-2026-12-11.md）
   普吉島、芽莊、宿霧、馬尼拉、亞庇、檳城。房價／機票行情估算；Klook 只列實查有售品項連搜尋頁。 ===== */
const TH21=o=>({country:'泰國',cur:'THB',csym:'฿',cname:'泰銖',rate:.97,rateNote:'2026/12/10 約 1 泰銖＝0.97 台幣，心算先用 1:1',lang:'泰文',amtEg:'500 泰銖',convEg:'1,000 泰銖約 NT$970',
 entry:{t:'TDAC 數位入境卡（抵達前 3 天內填）',sub:'台灣護照免簽 30 天；TDAC 到官方 tdac.immigration.go.th 免費填，嬰幼兒也要填，要求付費的都是假站。護照效期 6 個月以上；財力證明抽查每人 20,000 泰銖現金、每家庭 40,000，信用卡不能替代。電子菸禁止攜入',link:'https://tdac.immigration.go.th/'},
 ic:'Grab／Bolt 叫車',icT:'移動靠 Grab／Bolt／包車',icSub:'叫車 App 先顯示價格，避開嘟嘟車喊價；跳島一日遊接送多以芭東為標準免費接送區，住其他區先確認加價',
 transitNote:'海灘區之間距離遠，叫 Grab／Bolt 或包車；一天排一個海灘區，不要南北來回趕。',
 cashSub:'夜市、海灘攤、嘟嘟車多收現金，先備小額鈔票；入境財力證明也要現金',
 milkSub:'7-11、Big C、Central Phuket 超市買得到尿布奶粉；住海灘度假村先在商場補齊',
 plug:'220V，插座扁圓混合型，台灣兩扁腳多可直接插，三孔需轉接頭；110V 專用吹風機、電捲棒不要直接用',
 taxSub:'退稅門檻與流程出發前查官方；購物出示護照、保留收據與退稅單，離境時在機場辦理',
 emg:[['191','警察報案'],['1669','醫療急救／救護車'],['199','消防'],['1155','觀光警察 24 小時（多語言）']],
 emgNote:'旅客糾紛、遺失護照先打 1155；泰國醫療常需付款保證，保險海外救援專線先存手機。',
 phrases:[['不辣','mai phet ไมเผ็ด'],['多少錢？','tao rai เท่าไหร่'],['謝謝','khop khun khrap/kha ขอบคุณ']],hol:[],...o});
const VN21=o=>({country:'越南',cur:'VND',csym:'₫',cname:'越南盾',rate:.00127,rateNote:'2026/12/10 約 1 台幣＝785 越南盾；台幣不好換，先換美金百元鈔',lang:'越南文',amtEg:'100,000 越南盾',convEg:'100,000 越南盾約 NT$127',
 entry:{t:'越南 e-Visa（出發前先辦）',sub:'台灣護照去越南本土無免簽，先到官方 evisa.gov.vn 辦 e-Visa：單次 25 美元、多次 50 美元、最長 90 天，抓 3–7 個工作天、建議提前至少兩週；入境口岸選金蘭 CXR，核發後不能改；每人一份含嬰幼兒，核准後列印與護照一起出示',link:'https://evisa.gov.vn/'},
 ic:'Grab 叫車',icT:'移動靠 Grab／包車，沒有實用大眾運輸',icSub:'Grab／Be App 先顯示車資、免議價；幾乎無兒童安全座椅，想要座椅訂可指定座椅的包車／機場接送',
 transitNote:'市區、樂園、金蘭度假村距離不近，叫 Grab／包車；分區住，不要天天跨區來回。',
 cashSub:'市場、街頭小吃、計程車多收現金，備小面額；紙鈔零很多，20,000 與 500,000 皆偏藍易混淆，付錢數零',
 milkSub:'市區超市、藥局買得到尿布奶粉；住金蘭度假村先在市區補齊',
 plug:'220V／50Hz，插座兩扁／兩圓為主；110V 單電壓吹風機、電棒不可直接用，帶萬用轉接頭',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境時在機場辦理',
 emg:[['113','警察'],['114','消防'],['115','救護車']],
 emgNote:'緊急線多為越南語，請飯店協助撥打；駐胡志明市辦事處緊急 +84-903-927-019（重大急難，出發前再確認）。',
 phrases:[['謝謝','cảm ơn'],['多少錢？','bao nhiêu tiền?'],['不要辣','không cay']],hol:[],...o});
const PH21=o=>({country:'菲律賓',cur:'PHP',csym:'₱',cname:'披索',rate:.515,rateNote:'2026/12/10 約 1 披索＝NT$0.515，披索金額除以 2 約等於台幣',lang:'英文',amtEg:'₱1,000',convEg:'₱1,000 約 NT$515',
 entry:{t:'eTravel 登記（抵達前 72 小時內填）',sub:'台灣護照免簽 14 天，不可延期、不可轉換其他簽證；所有旅客抵達前 72 小時內到官方 etravel.gov.ph 免費登記、保存 QR 碼，嬰幼兒由父母代填。護照效期至少比停留多 6 個月，備住宿證明與回程機票；未滿 15 歲建議帶英文版出生證明或戶口名簿。超過 14 天出發前辦 ETA 或 9(a) 簽證',link:'https://etravel.gov.ph/'},
 ic:'Grab 叫車',icT:'移動靠 Grab，App 先看價',icSub:'Grab App 先顯示車資，在指定上車點上車，勿搭路邊攬客車；備小額披索付門票、船費與小吃',
 transitNote:'跨區用 Grab 先看價；尖峰塞車嚴重，一天排一個區，不要跨城趕場。',
 cashSub:'景點門票、船費、夜市、小吃多收現金，備小額披索；飯店、商場、Grab 可刷卡',
 milkSub:'商場超市、藥局買得到尿布奶粉；住度假村先在市區商場補齊',
 plug:'220V／60Hz，插座美式兩扁腳為主、形狀多可直插但電壓不同；110V 專用吹風機、電熱水壺不可直接用',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境時在機場辦理',
 emg:[['911','警察／救護／消防（全國統一）'],['0917-819-4597','駐菲律賓代表處急難救助（境內直撥）']],
 emgNote:'急難救助僅供車禍、搶劫、生命安危等重大緊急情況；出發前存好飯店地址與保險救援專線。',
 phrases:[['謝謝','Thank you / Salamat'],['多少錢？','How much is it?'],['不要辣','No spicy, please']],hol:[],...o});
const MY21=o=>({country:'馬來西亞',cur:'MYR',csym:'RM',cname:'令吉',rate:8,rateNote:'2026/12/10 約 1 令吉＝NT$8，心算 RM×8',lang:'英文',amtEg:'RM50',convEg:'RM100 約 NT$800',
 entry:{t:'MDAC 數位入境卡（入境前 3 天內填）',sub:'台灣護照免簽 30 天；入境前 3 天內到官方 imigresen-online.imi.gov.my/mdac/main 免費填 MDAC，每位旅客含孩童都要填，勿相信收費假站。護照效期 6 個月以上，備回程機票與住宿訂單備查；住宿旅遊稅每房每晚 RM10，訂房確認是否已含',link:'https://imigresen-online.imi.gov.my/mdac/main'},
 ic:'Grab 叫車',icT:'移動靠 Grab，App 先看價',icSub:'Grab 可綁信用卡，帶小孩叫車不用找零；行李多選大車，兒童安全座椅供應出發前在 App 確認',
 transitNote:'跨區叫 Grab 先看價；戶外排上午、室內排午後躲雷陣雨。',
 cashSub:'飯店、百貨、連鎖店刷卡普遍；茶室、夜市、碼頭小額消費備小額 RM 現金',
 milkSub:'商場超市、藥局買得到尿布奶粉；住度假村先在市區補齊',
 plug:'230V／50Hz，英規 G 型三孔方插，台灣插頭不能直接插，必須帶轉接頭；110V 專用電器不可直接用',
 taxSub:'住宿旅遊稅每房每晚 RM10（訂房看總價是否已含）；購物退稅出示護照保留收據，離境機場辦理',
 emg:[['999','警察／救護車／消防'],['994','消防']],
 emgNote:'緊急先撥 999 說明地點與狀況；駐馬來西亞辦事處急難電話出發前上領事事務局官網確認最新版。',
 phrases:[['謝謝','Thank you / Terima kasih'],['多少錢？','How much is it?'],['不要辣','No spicy, please']],hol:[],...o});

/* ---------- 普吉島 ---------- */
(()=>{const stays=[
 ST('kata','卡塔／卡倫 Kata／Karon','$$$',2800,4000,6000,'海水較清、沙灘寬、安靜好睡，親子滑水道度假村多；卡塔街區步行吃飯方便','離機場最遠約 65–85 分鐘；雨季離岸流強，下水看紅黃旗','親子首選、跳島＋沙灘兼顧'),
 ST('patong','芭東 Patong','$$',2200,3200,5000,'機能最強：Jungceylon 商場、海鮮市場、餐廳按摩密集；跳島接送多以芭東為免費接送區','Bangla Road 夜生活吵、人潮多、海水能見度一般；親子住南北端或靜巷','想吃喝方便、跳島接送省事'),
 ST('bangtao','邦濤／拉古娜／卡馬拉','$$$$',4000,6000,9500,'質感度假村、Boat Avenue 市集、海灘俱樂部，離機場約 35–45 分鐘','房價高、步行機能不如芭東，靠飯店與叫車','住好一點、泡度假村'),
 ST('maikhao','邁考 Mai Khao（北端）','$$$',3000,4500,7000,'離機場約 15–20 分鐘、長沙灘安靜、大型親子度假村，晚到班機免拉車','離主要景點與跳島碼頭遠，只適合泡飯店','紅眼晚到、只泡度假村')];
const F=[
 D18('andamanda','中部','安達曼達水上樂園',9,'water',[['Andamanda Phuket','每日 10:00–18:00；122cm 以上 1,800 泰銖、91–121cm 1,200、91cm 以下免費。幼兒免費門檻低，適合一家大小泡一天。','']]),
 D18('aquaria','普吉鎮','Aquaria 水族館＋Central Phuket',8,'fish',[['Aquaria Phuket','Central Phuket Floresta B1，每日 10:30–18:00；雨天備案首選，逛商場順遊，票價以售票頁為準。',''],['Central Phuket 商場','冷氣、美食街、超市一次補給，約 10:30–22:00。','']]),
 D18('carnival','卡馬拉','夢幻嘉年華 Carnival Magic',8,'ferris',[['Carnival Magic','週一、三、六傍晚開園，遊行約 20:30；成人約 2,100 泰銖、含自助餐約 2,600。晚間燈光樂園，幼兒先午睡撐晚場。','開園時間出發前查當日公告；與幻多奇錯開營業日。']]),
 D18('fantasea','卡馬拉','幻多奇 Phuket FantaSea',7,'theater',[['Phuket FantaSea','週二、五、日 17:00–23:30，主秀約 21:00；表演約 1,800 泰銖、含晚餐約 2,200（以官方為準）。','排程先看星期幾，別跟 Carnival Magic 搞混。']]),
 D18('kata','西岸','卡塔海灘玩沙戲水',8,'beach',[['卡塔海灘 Kata Beach','免費，月牙海灣樹蔭多，乾季水清適合親子戲水；雨季浪大是衝浪點，幼兒下水看旗幟。','']]),
 D18('oldtown','普吉鎮','普吉老城＋週日步行街',8,'market',[['普吉老城','中葡騎樓、咖啡館、Soi Romanee，早上拍照人少，街道免費。',''],['週日步行街 Lard Yai','週日 16:00–22:00 Thalang Road 封街市集，小吃手作多；推車傍晚早到避人潮。','']]),
 D18('island','外島','跳島一日遊（皮皮島／攀牙灣）',8,'ship',[['皮皮島／攀牙灣一日遊','全日行程，國家公園費是否含在團費先問清；雨季海況差可能取消，幼兒暈船先備藥。瑪雅灣 8–9 月禁止登灘、斯米蘭 5/16–10/14 封島。','']]),
 D18('bigbuddha','南部','普吉大佛＋查龍寺',7,'temple',[['普吉大佛 Big Buddha','免費隨喜捐獻，遮肩過膝，山路陡建議叫車上山；開放時間出發前查公告。',''],['查龍寺 Wat Chalong','每日 07:00–17:00 免費，入殿脫鞋；與大佛同排半日。',''],['神仙半島日落','免費，南端岬角看夕陽，親子注意崖邊與人潮。','']])];
const A=[F[6],F[5],F[7],F[2],F[0],F[1],F[4],F[3]];
CT['普吉島']=TH21({code:'HKT',air:'HKT',roma:'PHUKET',tag:'跳島浮潛・卡塔海灘・老城・水上樂園',bk:'普吉島',roomF:.9,dayF:.8,car:0,mode:'transit',
 foodEg:'福建麵、瑪莎曼咖哩、芒果糯米飯',
 peak:[['12-20','01-05','乾季最旺（房價最高）'],['11-01','04-30','普吉乾季（跳島海況穩）']],
 pitfalls:[['雨季 5–10 月硬排跳島','西岸浪大離岸流強、跳島可能取消，斯米蘭封島、瑪雅灣 8–9 月禁登灘；雨季以本島與室內為主'],['海灘下水不看旗幟','卡倫入水坡深、雨季離岸流強，紅旗絕對不下水'],['芭東住在 Bangla Road 旁','夜生活吵到半夜，親子住南北端或靜巷'],['海鮮沒先問價就點','Banzaan、拉威市場先確認秤重與料理費再下單'],['電子煙帶進泰國','泰國禁止攜入電子煙，不要帶']],
 from:{TPE:{name:'桃園',lcc:7500,fsc:11000,note:'桃園直飛普吉島台灣虎航約 4 小時 20 分，班次少、日期彈性低，旺季早訂；其他經曼谷轉機約 6.5–9 小時。帶幼兒優先直飛，省轉機抱睡與行李搬運。'},
  TSA:{name:'松山',...NODIRECT(0,'普吉島')},RMQ:{name:'台中',...NODIRECT(0,'普吉島')},KHH:{name:'高雄',...NODIRECT(0,'普吉島')}},
 arrive:'機場在島北端：計程車櫃檯固定價到普吉鎮 650 泰銖、芭東 800、卡塔 1,000（每車）；Smart Bus 一口價 100 泰銖但停固定站、到芭東約 80–90 分鐘，推車行李多不推。Grab 機場有官方上車點',
 early:'起飛前 3 小時到機場；住卡塔／卡倫車程 65–85 分鐘，飯店出發再往前推',
 firstFam:['放行李、海灘散步吃晚餐','先到飯店放行李，傍晚海灘踩沙，吃一碗不辣的福建麵或瑪莎曼咖哩。'],
 firstAdult:['第一餐：泰南咖哩＋海鮮','放好行李先吃泰南咖哩，晚上逛住的那一區夜市。'],
 lastFam:['最後採買：Big C 一次買齊','泰國限定零食、果乾、香料包在 Big C／7-Eleven 買齊；海灘邊紀念品常比超市貴，先比價。'],
 lastAdult:['最後採買：珍珠＋蠟染布','珍珠多比幾家，蠟染布、藤編包在老城買。'],
 rec:fam=>fam?'kata':'patong',stays,
 bases:{kata:'Kata Beach Phuket',patong:'Patong Beach Phuket',bangtao:'Bang Tao Beach Phuket',maikhao:'Mai Khao Beach Phuket'},
 dest:{andamanda:'Andamanda Phuket',aquaria:'Aquaria Phuket',carnival:'Carnival Magic Phuket',fantasea:'Phuket FantaSea',kata:'Kata Beach Phuket',oldtown:'Phuket Old Town',island:'Phi Phi Islands',bigbuddha:'Big Buddha Phuket'},
 route:RT18(stays,'一天一個海灘區；跳島排天氣最穩的一天、不要排回程日。乾季 11–4 月跳島最佳，雨季改本島室內。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('普吉島');CITY_COLOR['普吉島']='#1F7A8C';
APN.HKT='普吉';
WISH['普吉島']=[['andamanda','安達曼達水上樂園','andamanda','andamanda'],['aquaria','Aquaria 水族館','aquaria','aquaria'],['carnival','夢幻嘉年華','carnival','carnival'],['fantasea','幻多奇','fantasea','fantasea'],['kata','卡塔海灘','kata','kata'],['oldtown','普吉老城','oldtown','oldtown'],['island','跳島一日遊','island','island'],['bigbuddha','大佛＋查龍寺','bigbuddha','bigbuddha']];
PRESETS['普吉島']=[['first','親子 4 天',['kata','andamanda','island','oldtown']],['food','大人 4 天',['island','oldtown','bigbuddha','carnival']]];
EATBUY['普吉島']={eat:[['福建麵 Mee Hokkien','老城在地小吃，點不辣給小孩'],['瑪莎曼咖哩','較不辣，親子友善'],['泰南咖哩、冬陰功','大人必試，辣度先講'],['芒果糯米飯',''],['海鮮現挑現煮','Banzaan／拉威市場先問秤重與料理費'],['O-Aew 刨冰甜點','普吉老城甜點']],buy:[['泰國限定零食','冬陰功、芒果口味小包裝分送'],['果乾、香料調味包','Big C 一次買齊'],['珍珠飾品','多比幾家再買'],['蠟染布、藤編包',''],['虎標萬金油、Yadom 鼻通','藥妝與機場都有']]};
WX['普吉島']='32/24/5/0,33/25/3/0,34/26/5/0,34/26/9/0,33/26/16/0,32/25/17/0,32/25/18/0,32/25/18/0,32/25/20/0,32/25/22/0,32/24/16/0,32/24/8/0';
FEE['普吉島']=[[/^Andamanda/,'Klook 有賣安達曼達水上樂園門票，價格以 Klook 頁面為準',KL18('普吉島','Andamanda'),'k'],
 [/^Aquaria Phuket/,'Klook 有賣 Aquaria Phuket 水族館門票，價格以 Klook 頁面為準',KL18('普吉島','Aquaria Phuket'),'k'],
 [/^Carnival Magic/,'Klook 有賣夢幻嘉年華門票，價格以 Klook 頁面為準',KL18('普吉島','Carnival Magic'),'k'],
 [/^皮皮島/,'Klook 有賣皮皮島一日遊，價格以 Klook 頁面為準',KL18('普吉島','皮皮島一日遊'),'k']];
})();

/* ---------- 芽莊 ---------- */
(()=>{const stays=[
 ST('tranphu','市區陳富海灘一帶','$$',1800,2600,3800,'海灘在對面、夜市超市餐廳步行可達、市區景點近、房價選擇多','市區公共海灘人多，飯店多高樓型、親子設施不如度假村','第一次來、想吃喝逛街方便'),
 ST('camranh','金蘭灣長灘度假村帶','$$$',3000,4500,7000,'大型度假村私人海灘、兒童泳池滑水道，離機場約 10–15 分鐘，晚班機最輕鬆','離市區 45–60 分鐘，進城吃飯逛景點都要搭車','帶幼兒泡飯店、晚班機抵達'),
 ST('vinpearl','竹島珍珠島','$$$',3200,4800,7500,'住島上玩 VinWonders 不用每天搭纜車往返、私人海灘安靜','進出靠纜車／快艇，晚上去市區夜市不方便','主攻樂園、住 1 晚搭配市區'),
 ST('north','北芽莊','$$',1400,2000,3000,'房價相對便宜，近婆那加塔與五指岩','離市中心與纜車站遠，餐廳選擇少','預算優先、避開觀光人潮')];
const F=[
 D18('vinwonders','竹島','VinWonders 珍珠島樂園一整天',9,'castle',[['VinWonders Nha Trang','主題樂園＋水上樂園＋水族館＋動物園，搭跨海纜車上島；全日票含來回纜車成人 1,050,000 VND、兒童 100–140cm 800,000、未滿 100cm 免費，約 09:00–20:00。','留一整天，帶泳衣毛巾；部分設施有身高限制。']]),
 D18('beach','市區','芽莊海灘＋沉香塔',8,'beach',[['陳富海灘＋沉香塔廣場','市區長沙灘傍晚散步放風箏，免費；幼兒下水看救生員旗幟。',''],['芽莊夜市','約 19:00–22:00 烤海鮮小吃紀念品，多收現金帶小面額，帶小孩早點去。','']]),
 D18('museum','南部','國立海洋博物館',7,'fish',[['國立海洋博物館','活體水族箱＋標本，06:00–18:00，成人 40,000 VND、6 歲以下免費；約 1–1.5 小時，雨天備案，近纜車站順遊。','']]),
 D18('iresort','郊區','I-Resort 泥漿浴水上樂園',8,'water',[['I-Resort','08:00–17:30；礦泉池＋水上樂園成人 200,000／兒童 100,000 VND，泥漿浴成人約 350,000–400,000。','幼兒玩水區為主，泥漿浴水溫與適用年齡現場先問。']]),
 D18('island','外島','黑島浮潛跳島',8,'snorkel',[['黑島 Hòn Mun 浮潛','海洋保護區珊瑚魚群，半日／一日船團含接送午餐；帶小孩選有兒童救生衣、非酒吧船的團，暈船藥先備。','']]),
 D18('ponagar','北部','婆那加塔＋五指岩',7,'temple',[['婆那加占婆塔','占婆紅磚塔，30,000 VND／人、兒童免費；入塔遮肩膀膝蓋，現場可借長袍，約 30–60 分鐘。',''],['鍾嶼石岬角（五指岩）','06:00–18:00，成人 30,000／兒童 15,000 VND；岩石濕滑穿防滑鞋。','']]),
 D18('city','市區','隆山寺＋石頭教堂',7,'church',[['隆山寺白佛寺','07:00–17:30 免費；登白色大佛走階梯，推車只逛山腳寺院。',''],['芽莊大教堂','哥德式石造教堂，免費參觀依彌撒時間，約 20–40 分鐘。','']]),
 D18('thapba','北部','塔巴溫泉泥漿浴',7,'water',[['塔巴溫泉 Tháp Bà','私人泥漿浴缸成人 350,000 VND，只泡礦泉池 120,000；與婆那加塔同區排同一上午。','']])];
const A=[F[0],F[4],F[5],F[6],F[7],F[1],F[3],F[2]];
CT['芽莊']=VN21({code:'CXR',air:'CXR',roma:'NHA TRANG',tag:'珍珠島樂園・泥漿浴・跳島浮潛・海鮮',bk:'芽莊',roomF:.65,dayF:.65,car:0,mode:'transit',
 foodEg:'魚餅米線、寧和烤肉捲、越式迷你米煎餅',
 peak:[['02-01','04-30','芽莊乾季（海平、適合跳島）'],['06-01','08-31','芽莊暑假旺季（最熱、海況佳）']],
 pitfalls:[['e-Visa 沒辦就出發','富國島免簽不適用芽莊，口岸選金蘭 CXR、核發後不能改，只認官方 evisa.gov.vn'],['10–11 月雨季來','芽莊雨季 9–12 月，10–11 月雨量最大、颱風淹水風險最高；跳島排前段留彈性'],['海鮮沒問總價就點','按重量計價，先確認每公斤價與總價再下單'],['越南盾數錯零','20,000 與 500,000 皆偏藍，付款看清零的個數'],['肉類、燕窩沉香亂帶','肉製品不要帶回台灣；高價沉香燕窩真偽與攜帶規定複雜，不當場拍板']],
 from:{TPE:{name:'桃園',lcc:6000,fsc:0,note:'桃園直飛金蘭越捷約 3 小時 15 分，多為低成本航空，託運行李餐食常另購，訂票先確認額度；班表頻率出發前查航空公司。晚間抵達機場到市區還要 45–60 分鐘，第一晚住宿配合。'},
  TSA:{name:'松山',...NODIRECT(0,'芽莊')},RMQ:{name:'台中',...NODIRECT(0,'芽莊（包機不定期）')},KHH:{name:'高雄',...NODIRECT(0,'芽莊（包機不定期）')}},
 arrive:'金蘭機場到芽莊市區約 35 公里、45–60 分鐘：Grab 約 250,000–350,000 VND，排班計程車 4 人座固定價 300,000、7 人座 360,000；機場巴士約 50,000／人，帶大行李幼兒不建議。住金蘭灣度假村約 10–20 分鐘',
 early:'起飛前 2.5–3 小時到機場；住市區再多抓 1 小時車程，e-Visa 列印本帶好',
 firstFam:['放行李、海灘散步吃魚餅米線','先到飯店放行李，傍晚陳富海灘散步，吃一碗魚餅米線。'],
 firstAdult:['第一餐：寧和烤肉捲＋海鮮','放好行李先吃烤肉捲，晚上夜市烤海鮮先問總價。'],
 lastFam:['最後採買：樂天瑪特一次買齊','咖啡、腰果、果乾超市明碼標價買；肉製品不要帶回台灣。'],
 lastAdult:['最後採買：壇市場海味乾貨','真空包裝魷魚乾魚乾，先問每公斤價與總價。'],
 rec:fam=>fam?'tranphu':'tranphu',stays,
 bases:{tranphu:'Nha Trang Tran Phu Beach',camranh:'Bai Dai Cam Ranh',vinpearl:'Vinpearl Nha Trang',north:'Hon Chong Nha Trang'},
 dest:{vinwonders:'VinWonders Nha Trang',beach:'Nha Trang Beach',museum:'National Oceanographic Museum Nha Trang',iresort:'I-Resort Nha Trang',island:'Hon Mun Island Nha Trang',ponagar:'Po Nagar Cham Towers',city:'Long Son Pagoda Nha Trang',thapba:'Thap Ba Hot Springs Nha Trang'},
 route:RT18(stays,'市區吃逛＋竹島樂園一整天；帶學齡前晚班機先住金蘭灣再移市區，行李多寧可一區到底。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('芽莊');CITY_COLOR['芽莊']='#2A9D8F';
APN.CXR='金蘭';
WISH['芽莊']=[['vinwonders','VinWonders 珍珠島樂園','vinwonders','vinwonders'],['beach','芽莊海灘＋夜市','beach','beach'],['museum','海洋博物館','museum','museum'],['iresort','I-Resort 泥漿浴','iresort','iresort'],['island','黑島浮潛','island','island'],['ponagar','婆那加塔＋五指岩','ponagar','ponagar'],['city','隆山寺＋石頭教堂','city','city'],['thapba','塔巴溫泉','thapba','thapba']];
PRESETS['芽莊']=[['first','親子 4 天',['beach','vinwonders','iresort','ponagar']],['food','大人 4 天',['ponagar','island','city','thapba']]];
EATBUY['芽莊']={eat:[['魚餅米線 Bún chả cá','芽莊招牌早餐，約 40,000–50,000 VND'],['寧和烤肉捲','炭烤豬肉米紙自捲，約 50,000–60,000 VND'],['越式迷你米煎餅','陶模炭烤小煎餅，約 40,000 VND／盤'],['海鮮燒烤','按重量計價，先問總價'],['滴漏咖啡、椰子水','咖啡因高小孩勿喝']],buy:[['咖啡、腰果、果乾','樂天瑪特明碼標價買'],['海味乾貨','壇市場真空包裝，先問總價'],['魚露、香料','托運封口防漏'],['藤編包、度假裙','夜市帶現金先問價']]};
WX['芽莊']='28/21/5/0,29/22/3/0,30/23/3/0,32/25/3/0,33/26/5/0,34/27/4/0,34/27/4/0,34/27/6/0,32/26/10/0,31/25/16/0,30/24/18/0,29/22/12/0';
FEE['芽莊']=[[/^VinWonders Nha Trang/,'Klook 有賣 VinWonders Nha Trang 門票（含纜車方案），價格以 Klook 頁面為準',KL18('芽莊','VinWonders'),'k'],
 [/^黑島/,'Klook 有賣黑島浮潛半日行程，價格以 Klook 頁面為準',KL18('芽莊','黑島浮潛'),'k']];
})();

/* ---------- 宿霧 ---------- */
(()=>{const stays=[
 ST('mactan','麥克坦島度假村區','$$$',3200,4800,7500,'同島就是機場，落地約 10–25 分鐘到飯店；親子泳池私人沙灘選擇多','進市區跨橋 30 分鐘以上、尖峰塞車；周邊在地生活感弱','第一次帶小孩、想玩水放空'),
 ST('ayala','Ayala／Cebu Business Park','$$$',2800,4000,6000,'鄰 Ayala Center 商場，餐廳超市伴手禮一次搞定，夜間照明步行環境相對好','沒有海灘；去機場約 30–45 分鐘','親子市區基地、雨天備案'),
 ST('itpark','IT Park／Lahug','$$',2200,3200,4800,'步行友善、餐廳咖啡密集，Sugbo Mercado 夜市在此區，治安整潔評價佳','沒有海灘；淺眠小孩避開夜市酒吧正上方','愛吃愛逛夜市的家庭'),
 ST('panglao','薄荷島 Panglao（Alona）','$$',2000,3000,4500,'跳島浮潛出發方便，餐廳商店集中 Alona 一帶','要搭 2 小時渡輪＋陸路接駁；旺季 Alona 人多吵','排 2 晚以上薄荷島的家庭')];
const F=[
 D18('oceanpark','市區','宿霧海洋公園＋SM Seaside',9,'fish',[['Cebu Ocean Park','室內水族館雨天備案，約 10:00–18:00；線上平日 ₱750、假日 ₱900，身高 3 英尺以下免費。',''],['SM Seaside City','冷氣餐廳超市伴手禮，Ocean Park 旁順遊。','']]),
 D18('safari','北部','宿霧野生動物園一整天',8,'paw',[['Cebu Safari and Adventure Park','市區北邊車程約 1.5–2 小時，170 公頃千隻動物、遊園車；約 08:00–17:00、最後入園約 13:30，票價以官網為準。','全天行程，幼兒車上補眠算進去。']]),
 D18('anjoworld','南部','Anjo World 主題樂園',7,'ferris',[['Anjo World','摩天輪遊樂設施＋Snow World；一日暢玩平日 ₱650、假日 ₱800，身高 86cm 以下免費但可玩設施有限。','開放日出發前查，先看身高限制再答應小孩。']]),
 D18('island','麥克坦','麥克坦跳島浮潛',9,'snorkel',[['Hilutungan／Nalusuan 跳島','淺水浮潛沙洲拍照半天行程；拼船約 ₱1,500–2,700／人，保護區費另計，訂船前問清是否含費。幼兒穿救生衣、選上午風浪小時段。','']]),
 D18('bohol','薄荷島','巧克力山＋眼鏡猴＋羅伯克河',9,'mountain',[['巧克力山','1,260 座圓錐山丘，門票約 ₱100–150，爬 214 階上觀景台，推車上不去幼兒用揹巾。',''],['眼鏡猴保護區','全球最小靈長類之一，全程安靜禁閃光燈禁觸摸，先跟小孩約法三章。',''],['羅伯克河遊船','有頂棚漂浮餐廳邊吃午餐邊看河景約 1–1.5 小時，幼兒坐得住。','']]),
 D18('heritage','市區','麥哲倫十字架＋聖嬰大教堂',7,'church',[['麥哲倫十字架＋聖嬰大教堂','1521 年歷史地標免費，約 08:00–18:00；大教堂服裝遮肩與膝。',''],['聖佩德羅堡','西班牙三角堡壘門票 ₱50，約 08:00–19:00，市區古蹟半日串連。','']]),
 D18('leah','山上','莉亞神殿＋Tops 觀景台',7,'tower',[['Temple of Leah','羅馬式建築，門票平日 ₱120／假日 ₱150，停留 45–60 分鐘。',''],['Tops Lookout','俯瞰宿霧市與麥克坦海峽，門票 ₱100，黃昏到入夜最佳。','']]),
 D18('oslob','南部','歐斯陸鯨鯊共游（大人）',7,'fish',[['Oslob 鯨鯊共游','市區車程約 3.5 小時，僅上午約 06:00–12:00，下水約 30 分鐘；外國旅客浮潛 ₱1,000，禁觸摸禁防曬乳。凌晨出發，幼兒與怕水者不適合，鯨鯊出現不保證。','']])];
const A=[F[4],F[3],F[7],F[5],F[6],F[0],F[1],F[2]];
CT['宿霧']=PH21({code:'CEB',air:'CEB',roma:'CEBU',tag:'跳島浮潛・巧克力山・眼鏡猴・烤乳豬',bk:'宿霧',roomF:.85,dayF:.8,car:0,mode:'transit',
 foodEg:'烤乳豬 Lechon、Sisig、芒果冰沙',
 peak:[['01-10','01-20','Sinulog 節慶（人潮房價高）'],['12-01','05-31','宿霧乾季（2–4 月最穩定）']],
 pitfalls:[['免簽 14 天排超過','免簽不可延期，超過 14 天出發前辦 ETA 或 9(a) 簽證'],['未滿 15 歲沒帶親子證明','建議帶英文版出生證明或戶口名簿，姓名與護照一致'],['回程船班接太緊的飛機','薄荷島渡輪颱風季可能取消，回程前留緩衝夜在宿霧'],['鯨鯊行程硬帶幼兒','凌晨出發車程 3.5 小時，幼兒不適合，大人分組去'],['跳島沒問含不含保護區費','訂船前問清船費、保護區費、裝備是否全含']],
 from:{TPE:{name:'桃園',lcc:6500,fsc:9000,note:'桃園直飛宿霧約 2 小時 55 分，長榮、星宇、華航；經馬尼拉轉機最快約 5 小時 50 分，親子短天數不建議轉機。機場在麥克坦島，落地進市區還要跨橋，第一天別排滿。'},
  TSA:{name:'松山',...NODIRECT(0,'宿霧')},RMQ:{name:'台中',...NODIRECT(0,'宿霧')},KHH:{name:'高雄',...NODIRECT(0,'宿霧（當季班表待查）')}},
 arrive:'機場到市區／Ayala 約 14–15 公里、30–90 分鐘視塞車，Grab 約 ₱300–500；到麥克坦度假村同島約 10–25 分鐘。宿霧↔薄荷島 OceanJet 快艇約 2 小時，票價約 ₱960 起、碼頭費約 ₱25 現金，提前 30 分鐘報到',
 early:'起飛前 3 小時到機場；住市區跨橋塞車多抓時間，薄荷島回程留緩衝夜',
 firstFam:['放行李、飯店泳池／商場','先到飯店放行李，泳池放電或 Ayala 商場吃晚餐，買芒果乾零食。'],
 firstAdult:['第一餐：烤乳豬 Lechon','放好行李先吃宿霧烤乳豬，晚上夜市。'],
 lastFam:['最後採買：7D 芒果乾','超市或工廠直營店買比機場便宜；OTAP 酥餅、香蕉乾一次買齊。'],
 lastAdult:['最後採買：芒果乾＋椰子油','Kultura、Ayala 超市一次買齊。'],
 rec:fam=>fam?'mactan':'ayala',stays,
 bases:{mactan:'Mactan Cebu',ayala:'Ayala Center Cebu',itpark:'IT Park Cebu',panglao:'Alona Beach Panglao'},
 dest:{oceanpark:'Cebu Ocean Park',safari:'Cebu Safari and Adventure Park',anjoworld:'Anjo World Cebu',island:'Hilutungan Island Cebu',bohol:'Chocolate Hills Bohol',heritage:'Magellan Cross Cebu',leah:'Temple of Leah Cebu',oslob:'Oslob Whale Shark'},
 route:RT18(stays,'4–5 天住一區不換飯店；6 天以上再拆宿霧 3 晚＋薄荷島 2 晚。船班與戶外行程排上午。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('宿霧');CITY_COLOR['宿霧']='#E8871E';
APN.CEB='麥克坦—宿霧';
WISH['宿霧']=[['oceanpark','宿霧海洋公園','oceanpark','oceanpark'],['safari','野生動物園','safari','safari'],['anjoworld','Anjo World','anjoworld','anjoworld'],['island','麥克坦跳島','island','island'],['bohol','巧克力山＋眼鏡猴','bohol','bohol'],['heritage','麥哲倫十字架','heritage','heritage'],['leah','莉亞神殿＋Tops','leah','leah'],['oslob','歐斯陸鯨鯊','oslob','oslob']];
PRESETS['宿霧']=[['first','親子 4 天',['oceanpark','island','bohol','heritage']],['food','大人 4 天',['bohol','oslob','island','leah']]];
EATBUY['宿霧']={eat:[['烤乳豬 Lechon','宿霧招牌皮脆肉嫩'],['Sisig 鐵板碎豬肉',''],['Kansi 牛骨湯',''],['新鮮芒果與芒果冰沙',''],['Jollibee 炸雞配甜義大利麵','小孩接受度高的在地速食備案']],buy:[['7D 芒果乾','第一名伴手禮，超市／直營店比機場便宜'],['香蕉乾、OTAP 酥餅',''],['豬皮餅零食、椰子油',''],['Kultura 手工藝品','SM City Cebu 一次買齊']]};
WX['宿霧']='30/24/8/0,31/24/6/0,32/25/5/0,33/26/4/0,33/26/7/0,32/26/13/0,32/25/16/0,32/25/15/0,32/25/15/0,32/25/15/0,31/25/13/0,31/24/10/0';
FEE['宿霧']=[[/^Cebu Ocean Park/,'Klook 有賣宿霧海洋公園門票，價格以 Klook 頁面為準',KL18('宿霧','Cebu Ocean Park'),'k'],
 [/^巧克力山/,'Klook 有賣薄荷島鄉村之旅（巧克力山、眼鏡猴、遊河），價格以 Klook 頁面為準',KL18('宿霧','薄荷島一日遊'),'k'],
 [/^Hilutungan/,'Klook 有賣麥克坦島水上活動，價格以 Klook 頁面為準',KL18('宿霧','麥克坦水上活動'),'k']];
})();

/* ---------- 馬尼拉 ---------- */
(()=>{const stays=[
 ST('bgc','BGC（Bonifacio Global City）','$$$',3200,4800,7500,'規劃新區人行道寬可推車，High Street 商場餐廳集中，Mind Museum、KidZania 在此，體感最安全整齊','房價偏高、無 MRT 站；去老城尖峰可逾 1 小時','帶幼兒推車家庭首選'),
 ST('makati','Makati CBD','$$$',3000,4500,7000,'Greenbelt／Glorietta 商場步行串連，餐廳選擇多，Grab 好叫','街道較 BGC 雜；Poblacion 夜生活區避開','第一次來、兼顧吃逛交通'),
 ST('bay','灣區／Pasay（MOA）','$$$',2800,4200,6500,'離機場最近，MOA 大商場與海灣夕陽，度假村型飯店園區內安全','區外不適合步行靠叫車；去老城與 BGC 都要塞車','只停 1–2 晚、趕早班機')];
const F=[
 D18('mind','BGC','Mind Museum 科學館',9,'museum',[['The Mind Museum','互動科學館雨天酷熱備案第一名；週二至週日 09:00–18:00 週一休，成人 ₱625／3 小時、兒童 ₱550。','']]),
 D18('oceanpark','灣區','Manila Ocean Park',8,'fish',[['Manila Ocean Park','海洋隧道與表演半天行程；票價套票制落差大，先線上買勿現場買高價票，時間出發前查官網。','']]),
 D18('kidzania','BGC','KidZania 職業體驗',7,'city',[['KidZania Manila','職業角色扮演適合約 4 歲以上能聽英文指令的孩子，幼兒參與度有限；時間票價出發前查官網。','']]),
 D18('dreamplay','灣區','DreamPlay 夢工廠樂園',7,'castle',[['DreamPlay by DreamWorks','室內夢工廠主題遊樂雨天備案，週三至週日 11:00–20:00；0–10 歲須付費成人陪同。','']]),
 D18('moa','灣區','SM Mall of Asia＋海灣夕陽',8,'bag',[['SM Mall of Asia','冷氣美食街母嬰需求一次解決，傍晚看馬尼拉灣夕陽，商場免費入場。','']]),
 D18('intramuros','老城','Intramuros 王城區',8,'castle',[['Intramuros＋Fort Santiago','西班牙殖民老城半天；Fort Santiago ₱75，推車石板路不好推幼兒用背巾。',''],['San Agustin Church','王城區最古老石造教堂，博物館 ₱200，中午休息。','']]),
 D18('museum','Ermita','國家博物館＋Rizal Park',7,'museum',[['National Museum','美術人類學自然史三館，每日 09:00–18:00 免費，冷氣強推車友善。',''],['Rizal Park＋Baywalk','公園免費，傍晚接夕陽；白天曝曬幼兒避正午。','']]),
 D18('binondo','唐人街','Binondo 中國城吃小吃',7,'food',[['Binondo 中國城','世界最古老唐人街之一，餃子麵食小吃巡禮免門票；人多車雜幼兒牽緊避尖峰。','']])];
const A=[F[5],F[7],F[6],F[0],F[4],F[1],F[2],F[3]];
CT['馬尼拉']=PH21({code:'MNL',air:'MNL',roma:'MANILA',tag:'BGC・王城區・中國城・海灣夕陽',bk:'馬尼拉',roomF:.95,dayF:.85,car:0,mode:'transit',
 foodEg:'Jollibee 炸雞、Adobo、Halo-halo',
 peak:[['12-01','02-28','涼乾季（相對舒適）']],
 pitfalls:[['免簽 14 天排超過','不可延長，逾期罰款列黑名單；超過 14 天出發前辦 ETA 或 9(a)'],['一天跨三區趕場','塞車尖峰 60–90 分鐘，一天只排一區'],['航廈看錯','T1／T3 不相連，先看機票航廈，換航廈預留充裕時間'],['搭路邊攬客車','用 Grab 指定上車點，勿搭攬客車'],['住 Ermita／Malate 帶幼兒','入夜街道品質落差大，寧可住 BGC／Makati 白天 Grab 來回']],
 from:{TPE:{name:'桃園',lcc:5500,fsc:8500,note:'桃園直飛馬尼拉約 2 小時 15–35 分，每日多班，傳統航空與廉航都有；先看航廈：華航長榮菲航多在 T1、星宇宿霧太平洋多在 T3。廉航託運選位餐食另購，比價把行李費加回。'},
  TSA:{name:'松山',...NODIRECT(0,'馬尼拉')},RMQ:{name:'台中',...NODIRECT(0,'馬尼拉')},
  KHH:{name:'高雄',lcc:5000,fsc:8000,note:'高雄直飛馬尼拉約 2 小時，華航、宿霧太平洋、菲律賓亞洲航空（視當季班表）。'}},
 arrive:'NAIA 無直達市區軌道，帶行李幼兒直接 Grab：到 Makati／BGC／Intramuros 約 ₱200–600，離峰 30–60 分、尖峰 60–90 分。離境飯店出發抓起飛前 4.5–5 小時',
 early:'國際線提早 3–4 小時抵達航廈，飯店出發再往前推塞車時間',
 firstFam:['放行李、BGC 散步吃 Jollibee','先到飯店放行李，High Street 散步，Jollibee 炸雞配義大利麵小孩最買單。'],
 firstAdult:['第一餐：Adobo＋Halo-halo','放好行李先吃 Adobo 配飯，甜點 Halo-halo。'],
 lastFam:['最後採買：商場超市一次買齊','芒果乾、Barako 咖啡在商場買；珍珠酒類品質規定落差大不亂買。'],
 lastAdult:['最後採買：芒果製品＋咖啡','pasalubong 伴手禮商場一次買齊。'],
 rec:fam=>fam?'bgc':'makati',stays,
 bases:{bgc:'BGC Taguig Manila',makati:'Makati CBD Manila',bay:'Mall of Asia Pasay'},
 dest:{mind:'The Mind Museum BGC',oceanpark:'Manila Ocean Park',kidzania:'KidZania Manila',dreamplay:'DreamPlay City of Dreams Manila',moa:'SM Mall of Asia',intramuros:'Intramuros Manila',museum:'National Museum of the Philippines',binondo:'Binondo Manila'},
 route:RT18(stays,'一天一區：BGC 一天、老城一天、灣區一天，尖峰不要跨城。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('馬尼拉');CITY_COLOR['馬尼拉']='#8E44AD';
APN.MNL='尼諾伊';
WISH['馬尼拉']=[['mind','Mind Museum','mind','mind'],['oceanpark','Manila Ocean Park','oceanpark','oceanpark'],['kidzania','KidZania','kidzania','kidzania'],['dreamplay','DreamPlay','dreamplay','dreamplay'],['moa','MOA＋海灣夕陽','moa','moa'],['intramuros','Intramuros 王城區','intramuros','intramuros'],['museum','國家博物館','museum','museum'],['binondo','Binondo 中國城','binondo','binondo']];
PRESETS['馬尼拉']=[['first','親子 4 天',['mind','oceanpark','moa','intramuros']],['food','大人 4 天',['intramuros','binondo','museum','moa']]];
EATBUY['馬尼拉']={eat:[['Jollibee Chickenjoy','炸雞配義大利麵，孩子接受度高'],['Adobo','醬油醋燉雞豬配飯'],['Sinigang','羅望子酸湯，幼兒先確認辣度'],['Halo-halo、Leche flan','刨冰聖代與焦糖布丁'],['Binondo 餃子麵食','中國城巡禮']],buy:[['芒果乾與芒果製品','最穩的送禮選擇'],['Barako 咖啡',''],['椰子製品',''],['手工木雕編織小物','商場紀念品區']]};
WX['馬尼拉']='31/24/4/0,32/24/3/0,33/25/4/0,34/26/5/0,34/26/11/0,33/26/17/0,32/25/19/0,32/25/19/0,32/25/17/0,32/25/13/0,32/25/9/0,31/24/6/0';
FEE['馬尼拉']=[[/^Manila Ocean Park/,'Klook 有賣 Manila Ocean Park 通票，價格以 Klook 頁面為準',KL18('馬尼拉','Manila Ocean Park'),'k'],
 [/^The Mind Museum/,'Klook 有賣 Mind Museum 門票，價格以 Klook 頁面為準',KL18('馬尼拉','Mind Museum'),'k']];
})();

/* ---------- 亞庇 ---------- */
(()=>{const stays=[
 ST('city','加雅街／哲斯頓碼頭市區','$$',2000,3000,4500,'美食商場週日市集跳島碼頭步行圈，第一次來吃名店＋跳島最省交通','無真正沙灘；街道熱推車挑陰影騎樓','4–5 天首訪、重視吃與交通'),
 ST('tanjung','丹絨亞路海灘','$$$',3200,4800,7500,'日落最強、近機場約 10–15 分鐘，度假村泳池私人沙灘幼兒放電友善','周邊餐廳商場密度低，進市區吃飯靠 Grab','最後 1–2 晚收尾看夕陽'),
 ST('sutera','絲綢港灣 Sutera Harbour','$$$',3200,4800,7200,'大型度假綜合體多泳池、自有跳島碼頭，進城到機場各約 10 分鐘','園區大步行距離長，外出吃小吃仍要叫車','學齡前家庭兼顧設施與跳島'),
 ST('tuaran','斗亞蘭／卡蘭布奈郊區','$$$',3000,4500,7000,'長沙灘自然保護區純度假氛圍','距市區約 40–50 分鐘，跳島美食接送都拉長','二訪長住泡飯店，首訪不建議')];
const F=[
 D18('island','外島','東姑阿都拉曼海洋公園跳島',9,'snorkel',[['馬努干／沙比／馬穆迪島','市區碼頭快艇約 15 分鐘，沙灘玩水浮潛；外國成人保育費 RM25／日、17 歲以下 RM20，船費另計。幼兒選一島慢玩不要貪三島。','行前查 Sabah Parks 當日公告與下水限制；救生衣防曬暈船藥先備。']]),
 D18('sunset','丹絨亞路','丹絨亞路海灘日落',8,'beach',[['丹絨亞路海灘','公共海灘免費，傍晚玩沙看日落約 18:00–19:00，17:30 前到；蚊蟲多帶防蚊，看完日落叫車要等。','']]),
 D18('zoo','郊區','Lok Kawi 野生動物園',7,'paw',[['Lok Kawi Wildlife Park','婆羅洲侏儒象、長鼻猴、馬來虎，半日剛好適合 4–8 歲；約 09:00–17:00，票價出發前確認。','戶外熱早上到，帶水與備用衣。']]),
 D18('mari','郊區','Mari Mari 文化村',8,'village',[['Mari Mari Cultural Village','五大原住民族傳統屋、吹箭鑽木取火、舞蹈與沙巴自助餐；場次約 10:00 與 14:00 需預約，外國成人 RM130、兒童 RM110、4 歲以下免費。','英文導覽為主，幼兒專注有限；接送是否含票內先確認。']]),
 D18('kundasang','昆達山','神山公園＋Desa 乳牛牧場',8,'mountain',[['京那巴魯公園','外國成人保育費 RM50、17 歲以下 RM25；亞庇出發全日約 10 小時，波令樹冠步道是否重開訂團前確認。',''],['Desa Dairy Farm','小紐西蘭草原乳牛冰淇淋與神山景；車程長幼兒易暈車，山區涼帶薄外套，票價以官方售票頁為準。','']]),
 D18('museum','市區','沙巴博物館＋加雅街市集',7,'museum',[['沙巴博物館','長屋原住民文化自然史，雨天室內備案；每日 09:00–17:00，外國旅客 RM15，行前查開放範圍。',''],['加雅街週日市集','週日約 06:00–13:00 封街市集免費，早到較涼順吃茶室早餐。','']]),
 D18('mosque','市區','水上清真寺＋粉紅清真寺',7,'mosque',[['亞庇市立水上清真寺','參觀時段約 08:00–12:00、14:00–15:30、16:00–17:00，週五不開放；入場約 RM5、罩袍另計，衣著規範嚴格。',''],['沙巴大學粉紅清真寺','外觀拍照校園草坪，入校規定出發前查；校園大包車點到點。','']]),
 D18('mangrove','郊區','紅樹林長鼻猴＋螢火蟲',8,'boat',[['紅樹林螢火蟲之旅','下午出發至晚上約 6.5 小時，傍晚看長鼻猴、夜間螢火蟲船；野生動物不保證看到，蚊蟲多，回程晚幼兒作息先評估。','']])];
const A=[F[0],F[4],F[7],F[6],F[3],F[1],F[5],F[2]];
CT['亞庇']=MY21({code:'BKI',air:'BKI',roma:'KOTA KINABALU',tag:'跳島浮潛・神山・長鼻猴螢火蟲・日落',bk:'亞庇',roomF:.85,dayF:.85,car:0,mode:'transit',
 foodEg:'海鮮、肉骨茶、生肉麵',
 peak:[['02-01','04-30','亞庇相對乾季（跳島較穩）']],
 pitfalls:[['MDAC 填到收費假站','官方免費填，入境前 3 天內；亞庇走人工櫃檯預留排隊時間'],['跳島貪三島','幼兒選一島慢玩，船班最後回程先確認'],['神山登頂硬帶幼兒','2 天 1 夜不適合幼兒，父母分組或改神山公園一日'],['海鮮沒問計價就點','先確認重量與做法再點，避免結帳爭議'],['野生動物製品亂買','象牙海龜珊瑚貝殼嚴禁，不要買來路不明紀念品']],
 from:{TPE:{name:'桃園',lcc:6500,fsc:0,note:'桃園直飛亞庇亞洲航空約 3 小時 25–35 分；廉航託運行李選位餐食多為加購，推車規則查航空公司。高雄台中以轉機為主，帶幼兒通常直飛較省體力。'},
  TSA:{name:'松山',...NODIRECT(0,'亞庇')},RMQ:{name:'台中',...NODIRECT(0,'亞庇')},KHH:{name:'高雄',...NODIRECT(0,'亞庇')}},
 arrive:'機場距市中心約 7–8 公里、15–25 分鐘：Grab 約 RM15–25，機場計程車預付票券到市中心約 RM30–35；一家四口加行李推車直接叫大車或預約接送',
 early:'起飛前 2.5–3 小時到機場；晚班機抵達直接預約接送',
 firstFam:['放行李、加雅街吃肉骨茶','先到飯店放行李，吃肉骨茶配飯，傍晚丹絨亞路看日落。'],
 firstAdult:['第一餐：海鮮＋生肉麵','放好行李先吃海鮮，先問計價再點。'],
 lastFam:['最後採買：沙巴茶＋零食','沙巴茶、丹南咖啡、脆花生、Amplang 一次買齊。'],
 lastAdult:['最後採買：藤編包＋蠟染','加雅街市集、手工藝市場買，珍珠找可信店家。'],
 rec:fam=>fam?'city':'city',stays,
 bases:{city:'Gaya Street Kota Kinabalu',tanjung:'Tanjung Aru Beach',sutera:'Sutera Harbour Kota Kinabalu',tuaran:'Tuaran Sabah'},
 dest:{island:'Manukan Island Kota Kinabalu',sunset:'Tanjung Aru Beach',zoo:'Lok Kawi Wildlife Park',mari:'Mari Mari Cultural Village',kundasang:'Kinabalu Park',museum:'Sabah Museum',mosque:'Kota Kinabalu City Mosque',mangrove:'Kawa Kawa Mangrove Sabah'},
 route:RT18(stays,'首訪市區 2–3 晚＋丹絨亞路或絲綢港灣 1–2 晚；不想換飯店單住市區或絲綢港灣。跳島排天氣最穩的一天。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('亞庇');CITY_COLOR['亞庇']='#2E86AB';
APN.BKI='亞庇';
WISH['亞庇']=[['island','海洋公園跳島','island','island'],['sunset','丹絨亞路日落','sunset','sunset'],['zoo','Lok Kawi 動物園','zoo','zoo'],['mari','Mari Mari 文化村','mari','mari'],['kundasang','神山＋Desa 牧場','kundasang','kundasang'],['museum','沙巴博物館＋市集','museum','museum'],['mosque','水上清真寺','mosque','mosque'],['mangrove','紅樹林螢火蟲','mangrove','mangrove']];
PRESETS['亞庇']=[['first','親子 4 天',['island','sunset','mari','museum']],['food','大人 4 天',['island','kundasang','mangrove','mosque']]];
EATBUY['亞庇']={eat:[['海鮮','奶油老虎蝦、鹹蛋炒花蟹，先確認計價'],['肉骨茶','藥材湯配飯油條，幼兒白飯配湯少量試'],['生肉麵','沙巴特色，內臟幼兒不一定接受'],['茶室早餐','肉包奶油餐包、海南雞飯、沙嗲'],['椰子冰沙布丁','熱天消暑']],buy:[['沙巴茶','輕便好送'],['丹南咖啡',''],['脆花生、Kuih Cincin、Amplang','沙巴零食'],['藤編包、蠟染','週日市集買'],['沙巴巧克力','榴槤等口味']]};
WX['亞庇']='31/24/10/0,32/24/7/0,32/24/9/0,32/25/11/0,32/25/14/0,32/25/15/0,32/24/15/0,32/24/16/0,32/24/17/0,32/24/19/0,32/24/17/0,31/24/14/0';
FEE['亞庇']=[[/^馬努干/,'Klook 有賣沙比＋馬努干跳島浮潛，價格以 Klook 頁面為準',KL18('亞庇','跳島浮潛'),'k'],
 [/^Mari Mari/,'Klook 有賣 Mari Mari 文化村半日遊，價格以 Klook 頁面為準',KL18('亞庇','Mari Mari 文化村'),'k'],
 [/^京那巴魯公園/,'Klook 有賣神山公園＋波令溫泉一日遊，價格以 Klook 頁面為準',KL18('亞庇','神山一日遊'),'k'],
 [/^紅樹林螢火蟲/,'Klook 有賣紅樹林長鼻猴＋螢火蟲行程，價格以 Klook 頁面為準',KL18('亞庇','紅樹林螢火蟲'),'k']];
})();

/* ---------- 檳城 ---------- */
(()=>{const stays=[
 ST('heritage','喬治市古蹟區','$$',2000,3000,4500,'壁畫街姓氏橋藍屋小吃步行可達，Grab 好叫，第一次來最省交通','老宅民宿隔音房間大小參差，街道窄推車不輕鬆，避開酒吧街','3–4 天短天數、孩子能自己走'),
 ST('batu','峇都丁宜海濱區','$$$',3200,4800,7500,'度假村私人沙灘兒童泳池俱樂部，小孩放電爸媽放空','離喬治市約 30 分鐘，進城吃小吃要叫車，度假村餐飲較貴','幼兒同行、玩水為主'),
 ST('gurney','新關仔角／葛尼道','$$$',2800,4000,6000,'現代飯店服務式公寓、百貨與夜市小吃集中，去古蹟海濱都算中間','缺乏古蹟氛圍，海濱長廊非沙灘戲水','要電梯洗衣廚房、推車友善'),
 ST('airitam','亞依淡','$$',1600,2400,3600,'近升旗山纜車站與極樂寺，早起上山不用趕路，住宿較平價','晚上娛樂餐飲少，交通不如市中心','預算優先、重心升旗山極樂寺')];
const F=[
 D18('penanghill','升旗山','升旗山纜車＋生態公園',9,'train',[['升旗山纜車','每日 06:30–23:00；來回成人 RM40、兒童 4–12 歲 RM20、4 歲以下免費，快速通道成人 RM80。假日排隊長，帶幼兒評估快速通道，山上較涼備薄外套。',''],['The Habitat 生態公園','09:00–17:30 入園，標準票線上 RM54 起、3 歲以下免費；1.6 公里步道有階梯，幼兒用背巾。','']]),
 D18('escape','Teluk Bahang','ESCAPE 冒險水上樂園',8,'water',[['ESCAPE Penang','每日 10:00–18:00；票價依日期浮動，適合小學以上，幼兒能玩設施有限，家長陪同票先算。','']]),
 D18('entopia','Teluk Bahang','Entopia 蝴蝶園',8,'butterfly',[['Entopia','每日 09:00–18:00 最後入場 17:00；成人 RM75、兒童 4–12 歲 RM55、3 歲以下免費。室內外結合雨天備案，與 ESCAPE 同區擇一。','']]),
 D18('top','市區','THE TOP 天空步道＋科學館',8,'tower',[['THE TOP Komtar','彩虹天空步道成人 RM78、兒童 RM58、90cm 以下免費；市中心室內避暑夜景，雨天戶外步道暫停。',''],['Tech Dome 科學館','每日 10:00–19:00，成人 RM28、兒童 RM16，互動科學展雨天備案。','']]),
 D18('heritage','喬治市','古蹟區壁畫＋姓氏橋',9,'landmark',[['喬治市壁畫街','本頭公巷一帶最集中，清晨傍晚走避正午高溫，帶小孩注意機車窄巷，免費。',''],['姓氏橋 Chew Jetty','居民住宅區免費，保持安靜勿拍屋內；木板路推車不便幼兒牽好。','']]),
 D18('kekloksi','亞依淡','極樂寺',7,'temple',[['極樂寺 Kek Lok Si','入寺免費，約 08:30–17:30；寶塔斜坡纜車另計以現場為準。階梯多幼兒長輩量力，可與升旗山同日。','']]),
 D18('mansion','喬治市','藍屋＋娘惹博物館',7,'house',[['張弼士故居藍屋','導覽每日 11:00、15:30 英文約 45 分鐘，13 歲以上 RM25、兒童 RM12.50，提前訂票；幼兒耐心有限爸媽輪流。',''],['僑生博物館','每日 09:30–17:30，成人 RM30、兒童 RM18、6 歲以下免費，室內避暑。','']]),
 D18('gurney','新關仔角','新關仔角夜市吃小吃',8,'food',[['Gurney Drive 夜市','傍晚至夜間免門票，一站吃齊檳城小吃，帶小孩早點去避人潮；下雨轉進百貨。',''],['檳城植物園','每日 06:30–19:30 免費，清晨散步看猴子勿餵食，帶推車防蚊。','']])];
const A=[F[4],F[0],F[6],F[5],F[7],F[3],F[1],F[2]];
CT['檳城']=MY21({code:'PEN',air:'PEN',roma:'PENANG',tag:'喬治市壁畫・升旗山・炒粿條・姓氏橋',bk:'檳城',roomF:.85,dayF:.8,car:0,mode:'transit',
 foodEg:'炒粿條、亞參叻沙、咖椰吐司',
 peak:[['12-01','02-28','檳城相對乾季（古蹟戶外最佳）']],
 pitfalls:[['MDAC 填到收費假站','官方免費填，入境前 3 天內含孩童每人一份'],['正午走古蹟區','體感常破 35°C，戶外排上午 11 點前與傍晚，正午回飯店午休'],['升旗山假日排隊','帶幼兒評估快速通道，線上票至少提前 24 小時買'],['榴槤帶回飯店','現開現吃，勿帶回飯店與飛機'],['姓氏橋當景點吵鬧','居民住宅區保持安靜，勿拍屋內']],
 from:{TPE:{name:'桃園',lcc:0,fsc:10500,note:'桃園直飛檳城華航每日 1 班約 4 小時 40 分，上午出發午後抵達；只有一家直飛班次少，連假票價波動大。轉機經吉隆坡約 6.5–9 小時，帶小孩直飛價值最高。'},
  TSA:{name:'松山',...NODIRECT(0,'檳城')},RMQ:{name:'台中',...NODIRECT(0,'檳城')},KHH:{name:'高雄',...NODIRECT(0,'檳城')}},
 arrive:'機場距喬治市約 16 公里：Grab 離峰約 RM20–35、20–35 分鐘，尖峰 RM35–50；機場計價券計程車約 RM40–55；巴士 401 約 RM2.70 但 45–60 分鐘，帶幼兒大行李不推薦',
 early:'起飛前 2.5–3 小時到機場；尖峰塞車飯店出發多抓時間',
 firstFam:['放行李、吃炒粿條不辣','先到飯店放行李，吃炒粿條要求不辣、血蛤可不加，傍晚壁畫街散步。'],
 firstAdult:['第一餐：亞參叻沙＋煎蕊','放好行李先吃亞參叻沙，甜點煎蕊消暑。'],
 lastFam:['最後採買：淡汶餅＋白咖啡','義香馨香萬香餅家買淡汶餅放行李上層防壓，白咖啡超市買。'],
 lastAdult:['最後採買：豆蔻製品＋白咖哩麵','MyKuali 白咖哩麵送愛吃辣的朋友。'],
 rec:fam=>fam?'heritage':'heritage',stays,
 bases:{heritage:'George Town Penang',batu:'Batu Ferringhi Penang',gurney:'Gurney Drive Penang',airitam:'Air Itam Penang'},
 dest:{penanghill:'Penang Hill',escape:'ESCAPE Penang',entopia:'Entopia Penang',top:'THE TOP Penang',heritage:'Armenian Street Penang',kekloksi:'Kek Lok Si Temple',mansion:'Cheong Fatt Tze Mansion Penang',gurney:'Gurney Drive Hawker Centre'},
 route:RT18(stays,'戶外上午與傍晚，正午室內午休；首訪住喬治市，5 天以上再分段峇都丁宜。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('檳城');CITY_COLOR['檳城']='#C0392B';
APN.PEN='檳城';
WISH['檳城']=[['penanghill','升旗山纜車','penanghill','penanghill'],['escape','ESCAPE 樂園','escape','escape'],['entopia','Entopia 蝴蝶園','entopia','entopia'],['top','THE TOP 天空步道','top','top'],['heritage','壁畫街＋姓氏橋','heritage','heritage'],['kekloksi','極樂寺','kekloksi','kekloksi'],['mansion','藍屋＋娘惹博物館','mansion','mansion'],['gurney','新關仔角夜市','gurney','gurney']];
PRESETS['檳城']=[['first','親子 4 天',['heritage','penanghill','entopia','gurney']],['food','大人 4 天',['heritage','mansion','kekloksi','gurney']]];
EATBUY['檳城']={eat:[['炒粿條','鍋氣鴨蛋，可要求不辣、血蛤不加'],['亞參叻沙','酸辣魚湯大人必試，小孩淺嚐'],['福建蝦麵','辣醬分開'],['咖椰吐司＋半生熟蛋','茶室早餐，幼兒先評估半生熟蛋'],['煎蕊 Cendol','椰糖椰漿刨冰分食'],['娘惹菜','正式一點訂娘惹餐廳']],buy:[['淡汶餅／豆沙餅','義香馨香萬香，放行李上層防壓'],['豆蔻製品','蜜餞果汁豆蔻油'],['白咖啡','超市好買'],['咖央醬、椰糖','罐裝托運包裝'],['MyKuali 白咖哩麵','辣度高送愛吃辣朋友'],['Beryl\'s 巧克力、BOH 茶','怕熱勿放車內']]};
WX['檳城']='31/24/7/0,32/24/5/0,32/25/8/0,32/25/11/0,32/25/13/0,32/25/12/0,31/24/11/0,31/24/12/0,31/24/16/0,31/24/19/0,31/24/17/0,31/24/11/0';
FEE['檳城']=[[/^THE TOP Komtar/,'Klook 有賣 THE TOP Penang 門票，價格以 Klook 頁面為準',KL18('檳城','THE TOP Penang'),'k'],
 [/^The Habitat/,'Klook 有賣 The Habitat Penang Hill 門票，價格以 Klook 頁面為準',KL18('檳城','The Habitat'),'k'],
 [/^Tech Dome/,'Klook 有賣 Tech Dome Penang 門票，價格以 Klook 頁面為準',KL18('檳城','Tech Dome Penang'),'k']];
})();

try{CITIES.forEach(g=>g.list.forEach(x=>{if(['普吉島','芽莊','宿霧','馬尼拉','亞庇','檳城'].includes(x[0]))x[1]=1}))}catch(e){}
