/* ===== 第六批新城市（2026-12-11 實查，底稿 hidden_files/city-{siemreap,phnompenh,vientiane,luangprabang,yangon,kathmandu,delhi,mumbai}-2026-12-11.md）
   暹粒、金邊、萬象、龍坡邦、仰光、加德滿都、德里、孟買。房價／機票行情估算；Klook 只列實查有售品項連搜尋頁。
   柬埔寨全境橙色警示、仰光黃色警示，pitfalls 與 entry 已明寫，出發前查外交部最新燈號。 ===== */
const KH23=o=>({country:'柬埔寨',cur:'USD',csym:'US$',cname:'美元',rate:33,rateNote:'2026/12/10 約 1 美元＝33 台幣；當地多以美金標價，1 美元以下找零用瑞爾（約 4,000 瑞爾＝1 美元），帶平整小額美鈔',lang:'高棉文',amtEg:'US$10',convEg:'US$10 約 NT$330',
 entry:{t:'柬埔寨 e-Visa＋電子入境卡（兩件都要）',sub:'台灣護照需簽證：觀光電子簽 US$30 到官方 evisa.gov.kh 辦（約 3 個工作天、單次停留 1 個月），或落地簽 US$30＋照片；另必填免費電子入境卡，抵達前 7 天內到 arrival.gov.kh 填、存 QR。外交部對柬埔寨全境橙色警示「避免非必要旅行」、泰柬邊境 6 省紅色，出發前先查最新燈號並做旅外登錄；勿信高薪工作邀約',link:'https://www.evisa.gov.kh/'},
 ic:'Grab／PassApp 叫車',icT:'移動靠 Grab／PassApp／包車',icSub:'叫車 App 先顯示價格免議價；嘟嘟車先談好整車價。幾乎無兒童安全座椅，在意者訂可指定座椅的包車',
 transitNote:'上午戶外、中午回飯店泳池或冷氣房避暑；寺廟遮肩遮膝。',
 cashSub:'美金小鈔（1／5／10 元）最實用，破損舊鈔常被拒收；瑞爾只留小額找零',
 milkSub:'商場超市買得到尿布奶粉，品項先確認；出門備足當日份量',
 plug:'230V／50Hz，插座 A／C／G 型並存，帶萬用轉接頭；110V 單電壓吹風機不可直接用',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境機場辦理',
 emg:[['117','警察'],['118','消防'],['119','救護車'],['+84-903-927-019','駐胡志明市辦事處急難（柬埔寨未設館）']],
 emgNote:'緊急線多為高棉語，請飯店協助撥打；國內親友可撥外交部 0800-085-095。',
 phrases:[['謝謝','arkun អរគុណ'],['多少錢？','thlai ponman?'],['不要辣','ot het']],
 hol:[],...o});
const LA23=o=>({country:'寮國',cur:'LAK',csym:'₭',cname:'寮幣基普',rate:.00147,rateNote:'2026/12/10 約 1 台幣＝680 基普，100,000 基普約 NT$147；台幣不好換，先換美金再換基普',lang:'寮文',amtEg:'100,000 基普',convEg:'100,000 基普約 NT$147',
 entry:{t:'寮國 eVisa 或落地簽（台灣護照需簽證）',sub:'電子簽到官方 laoevisa.gov.la 辦，每人 US$50（外交部版本，以官網結帳為準）、單次停留 30 日、核發後 60 天內入境；落地簽 US$40＋2 張照片。台灣旅客持電子簽可能另被要求大頭照辦綠色蓋章本，每人多備照片與小額美金。護照效期 6 個月以上',link:'https://laoevisa.gov.la'},
 ic:'Loca 叫車／包車',icT:'移動靠包車、嘟嘟車、Loca',icSub:'門票車資多現金小額；上車前談好整車價含不含等待與門票。兒童座椅多半沒有，不要預設提供',
 transitNote:'寺廟中午常休息（12:00–13:00），排上午或傍晚；正午回飯店午睡。',
 cashSub:'備小面額基普付門票、嘟嘟車、夜市；不要只帶台幣',
 milkSub:'市區超市藥局補給，品項不齊，出門備足當日尿布奶粉',
 plug:'230V／50Hz，插座 A／B／C／E／F 混用，帶萬用轉接頭；110V 單電壓電器不可直接用',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境機場辦理',
 emg:[['1191','警察（另有 191 說法，出發前確認）'],['1190','消防'],['1195','救護車']],
 emgNote:'緊急號碼來源有兩套寫法，抵達後向飯店確認；英文溝通有限，請飯店協助。',
 phrases:[['謝謝','khop chai ຂອບໃຈ'],['多少錢？','thao dai?'],['不要辣','bo phet']],
 hol:[],...o});
const MM23=o=>({country:'緬甸',cur:'MMK',csym:'K',cname:'緬幣',rate:.0083,rateNote:'官方牌告與市場匯率落差大（約 2,100 vs 4,000 緬幣＝1 美元），換算僅供量級，出發前查合法換匯所；現金為王，帶新平整美金',lang:'緬甸文',amtEg:'10,000 緬幣',convEg:'10,000 緬幣約 NT$83（依市場匯率估）',
 entry:{t:'緬甸觀光 eVisa（事先辦，無觀光落地簽）',sub:'到官方 evisa.moip.gov.mm 辦單次觀光 eVisa US$50、停留 28 天、核發後 90 天內入境，核准函列印隨身。外交部：仰光省黃色「注意」、多區橙色／紅色；美加澳對全緬甸最高等級「不要前往」。不建議一般親子自由行，真要去只留仰光省、做旅外登錄、確認保險承保',link:'https://evisa.moip.gov.mm/'},
 ic:'官方計程車櫃檯／酒店派車',icT:'移動靠計程車，先談價',icSub:'多無跳表，上車前以緬幣談定總價；叫車 App 供給不穩，不要當唯一方案',
 transitNote:'停電、封路、檢查站都可能發生；夜間街道暗，推車不友善，行程留彈性。',
 cashSub:'國際卡與 ATM 可用性差，帶美元現金入境兌換，備小額緬幣',
 milkSub:'商場超市補給，出門備足；沖泡奶粉先確認酒店熱水與發電機',
 plug:'230V／50Hz，插座 C／D／F／G 混雜，帶萬用轉接頭；停電頻繁，行動電源必備',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境機場辦理',
 emg:[['199','警察（來源不一，抵達向酒店確認）'],['192','救護車'],['191','消防'],['+95-9-257-257-575','駐緬甸代表處緊急聯絡']],
 emgNote:'國內親友可撥外交部 0800-085-095；緊急號碼來源衝突，抵達後向酒店確認存手機。',
 phrases:[['謝謝','kyay zu tin ba de'],['多少錢？','bal lauk le?'],['不要辣','a sat ma htae ba nae']],
 hol:[],...o});
const NP23=o=>({country:'尼泊爾',cur:'NPR',csym:'Rs',cname:'尼泊爾盧比',rate:.2228,rateNote:'2026/12/10 約 1 盧比＝NT$0.22，1,000 盧比約 NT$223；帶美金到當地換',lang:'尼泊爾文',amtEg:'Rs1,000',convEg:'Rs1,000 約 NT$223',
 entry:{t:'尼泊爾落地簽（台灣護照可辦）',sub:'觀光落地簽 15 天 US$30／30 天 US$50／90 天 US$125，多次入境；出發前 15 天內上 NepaliPort 預填列印，備大頭照與美金現金。台灣旅客簽證貼在紙本居留許可上，與護照全程隨身、離境繳回。外交部警示燈號出發前查最新公告',link:'https://www.boca.gov.tw/sp-foof-countrycp-01-124-24014-02-1.html'},
 ic:'預付計程車／Pathao',icT:'移動靠計程車，先講價',icSub:'機場用官方預付計程車櫃檯免議價；市區計程車上車前談好價，備小額盧比',
 transitNote:'巷窄人行道不平，幼兒揹巾為主；一天排 2 個大點，午睡時間先留。',
 cashSub:'計程車小店多收現金，備小面額盧比',
 milkSub:'Thamel 超市藥局補給，品項先確認；出門備足當日份量',
 plug:'230V／50Hz，插座 C／D／M 型混用，帶萬用轉接頭；110V 單電壓電器不可直接用',
 taxSub:'退稅規定出發前查官方；購物出示護照、保留收據，離境機場辦理',
 emg:[['100','警察'],['102','救護車'],['101','消防'],['1144','觀光警察']],
 emgNote:'尼泊爾由駐印度代表處兼轄，急難電話出發前查外交部最新版；國內親友撥 0800-085-095。',
 phrases:[['謝謝','dhanyabad धन्यवाद'],['多少錢？','kati ho?'],['不要辣','piro nagarnus']],
 hol:[],...o});
const IN23=o=>({country:'印度',cur:'INR',csym:'₹',cname:'印度盧比',rate:.357,rateNote:'2026/12/10 約 1 盧比＝NT$0.36，₹1,000 約 NT$357；盧比除以 2.8 約台幣',lang:'印地文／英文',amtEg:'₹1,000',convEg:'₹1,000 約 NT$357',
 entry:{t:'印度 e-Visa＋e-Arrival Card（無落地簽）',sub:'台灣護照線上辦 e-Tourist Visa：出發前 4–120 天到官方 indianvisaonline.gov.in 申請，30 天期 7 月–3 月抵達 US$25（4–6 月 US$10）、1 年期 US$40，另加手續費；小孩也要各自辦，ETA 列印隨身。抵達前 72 小時內另填免費 e-Arrival Card。只認官方站，仿冒代辦站很多',link:'https://indianvisaonline.gov.in/evisa/tvoa.html'},
 ic:'地鐵／Uber／Ola',icT:'移動靠地鐵＋叫車 App',icSub:'Uber／Ola 先看價再上車，尖峰會加價；嘟嘟車先談價。兒童座椅非標配，在意者預約時先問',
 transitNote:'一天排一個區，跨城移動吃時間；推車在市場古蹟不好推，背巾＋輕便推車並用。',
 cashSub:'小攤、嘟嘟車、鞋櫃小費備小面額盧比；飯店商場可刷卡',
 milkSub:'商場超市藥局補給；飲水只喝瓶裝水，幼兒避生菜與路邊冰品',
 plug:'230V／50Hz，插座 C／D／M 三圓腳，帶萬用轉接頭；110V 單電壓吹風機不可直接插',
 taxSub:'飯店稅 GST 依房價級距另計，訂房看含稅總價；購物出示護照保留收據，退稅流程出發前查官方',
 emg:[['112','全國緊急（警察／消防／救護整合）'],['1363','旅遊協助專線（多語言）']],
 emgNote:'記 112 最保險；駐印度代表處緊急電話出發前查外交部公告。',
 phrases:[['謝謝','dhanyavaad धन्यवाद'],['多少錢？','kitna hai?'],['不要辣','kam mirch / not spicy']],
 hol:[],...o});

/* ---------- 暹粒 ---------- */
(()=>{const stays=[
 ST('oldmarket','Old Market／Pub Street 周邊','$$',1600,2400,3800,'吃飯夜市叫車最方便、步行機能最好','Pub Street 夜間吵，選隔一兩條街附泳池的飯店','第一次來、想步行解決晚餐'),
 ST('watbo','Wat Bo／河東岸','$$',1500,2300,3600,'安靜有在地感、烘焙咖啡店多，步行仍到市中心','離夜市稍遠一點','怕吵、親子長住首選'),
 ST('charles','Charles de Gaulle Road 沿線','$$$',2600,4000,6500,'大型度假飯店泳池大、離吳哥較近，看日出少拉車','晚上吃飯要叫車進城','泡飯店＋清晨看日出'),
 ST('sivatha','Sivatha Road 市中心南段','$$',1400,2100,3400,'中型飯店餐廳密集、價格帶寬，機能與安靜折衷','景點都要搭車','預算與機能折衷')];
const F=[
 D18('angkor','吳哥','吳哥窟日出＋倒影池',9,'temple',[['吳哥窟 Angkor Wat','持 Angkor Pass（1 日 US$37／3 日 US$62／7 日 US$72，12 歲以下持護照免費）；園區約 05:00–18:30。清晨或傍晚進場，幼兒揹巾、推車石板路難推，上層塔遮肩遮膝。','Pass 只向官方 Angkor Enterprise 買，轉售票無效；多數一日遊不含 Pass。']]),
 D18('taprohm','吳哥','塔布隆寺巨樹根',9,'tree',[['塔布隆寺 Ta Prohm','巨樹根抱石牆、遮蔭多相對涼，約 90 分鐘；跟現場動線不跨欄。持 Angkor Pass。','']]),
 D18('bayon','吳哥','巴戎寺微笑石臉',8,'temple',[['巴戎寺 Bayon','吳哥城內 200 多張石臉，排上午避正午燙石面，約 2 小時含象台。持 Angkor Pass。','']]),
 D18('phare','市區','Phare 柬埔寨馬戲團',8,'theater',[['Phare 馬戲團','無動物雜技劇場約 1 小時，每晚 20:00，旺季週三五日另有 17:00 場親子選下午場；成人 US$18 起、5–11 歲 US$10 起。','']]),
 D18('museum','市區','吳哥國家博物館＋工藝工坊',7,'museum',[['吳哥國家博物館','冷氣避暑先建立背景，08:30–18:30，成人約 US$12（現場再核）。',''],['Artisans Angkor 工藝工坊','看石雕木雕漆器製作，免費，07:30–18:00，老市場步行可達。','']]),
 D18('rat','市區','APOPO 探雷鼠中心',7,'paw',[['APOPO HeroRATs','看老鼠嗅探地雷示範約 1 小時，08:30 起末場 16:30，成人 US$10、10 歲以下免費，需線上預約。','']]),
 D18('tonle','洞里薩湖','洞里薩湖高腳屋村',7,'boat',[['Kampong Phluk 高腳屋村','搭船看水上生活，船費約 US$20–25／人＋村費 US$2（現場核）；雨季末至 2 月水位高最好看，乾季 4 月景觀差很多，幼兒注意船上安全防曬。','']]),
 D18('grand','吳哥','大圈古蹟＋比粒寺夕陽',7,'temple',[['聖劍寺／涅槃宮／東梅奔／比粒寺','大圈大半天包車省體力，比粒寺看夕陽；持 Angkor Pass。女皇宮在市北 37 公里另排半日，不要與小圈硬塞同日。','']])];
const A=[F[0],F[2],F[1],F[7],F[6],F[3],F[4],F[5]];
CT['暹粒']=KH23({code:'SAI',air:'SAI',roma:'SIEM REAP',tag:'吳哥窟日出・塔布隆寺・馬戲團・洞里薩湖',bk:'暹粒',roomF:.7,dayF:.7,car:0,mode:'transit',
 foodEg:'阿莫克魚、樂樂牛肉、高棉米線',
 peak:[['11-01','02-28','涼乾季旺季（11–2 月最佳）']],
 pitfalls:[['外交部橙色警示沒先看','柬埔寨全境橙色「避免非必要旅行」、泰柬邊境紅色；出發前查最新燈號、做旅外登錄，勿信高薪工作邀約'],['金邊下機拉車 6 小時','台灣無直飛暹粒，親子選新加坡／胡志明市轉機直抵 SAI，不要金邊拉車'],['以為一日遊含 Angkor Pass','多數不含，Pass 只向官方買、轉售無效；12 歲以下持護照免費'],['正午進古蹟','3–5 月近 40°C，清晨傍晚進場、正午回飯店泳池'],['舊機場攻略照抄','新機場 SAI 距市中心約 50 公里、車程 50–70 分鐘，舊機場已關閉']],
 from:{TPE:{name:'桃園',lcc:0,fsc:17000,note:'台灣無直飛暹粒：新加坡航空經新加坡一停總時長約 6 小時 45 分至 8 小時，樟宜轉機對小孩友善；越南航空經胡志明市亦可。訂票挑短轉機、避過夜轉機。'},
  TSA:{name:'松山',...NODIRECT(0,'暹粒')},RMQ:{name:'台中',...NODIRECT(0,'暹粒')},KHH:{name:'高雄',...NODIRECT(0,'暹粒')}},
 arrive:'新機場 SAI 距市中心約 50 公里、50–70 分鐘：官方計程車櫃檯市中心固定價約 US$35／車，機場巴士約 US$8／人到河東岸再轉嘟嘟車；一家四口計程車未必貴多少，親子直接選計程車或飯店接送',
 early:'起飛前 2.5–3 小時到機場，市區出發再抓 1 小時車程；e-Visa 與 e-Arrival QR 都備好',
 firstFam:['放行李、老市場吃阿莫克魚','先到飯店放行李，傍晚老市場散步，吃不辣版阿莫克魚，早點休息拚日出。'],
 firstAdult:['第一餐：樂樂牛肉＋夜市','放好行李先吃樂樂牛肉，晚上 Pub Street 周邊逛逛。'],
 lastFam:['最後採買：老市場胡椒絲巾','貢布胡椒小包密封、Krama 圍巾老市場買，手工藝可議價。'],
 lastAdult:['最後採買：絲巾＋棕櫚糖','真絲看手工織紋慎防化纖混充。'],
 rec:fam=>fam?'watbo':'oldmarket',stays,
 bases:{oldmarket:'Old Market Siem Reap',watbo:'Wat Bo Siem Reap',charles:'Charles de Gaulle Road Siem Reap',sivatha:'Sivatha Road Siem Reap'},
 dest:{angkor:'Angkor Wat',taprohm:'Ta Prohm',bayon:'Bayon Temple',phare:'Phare Circus Siem Reap',museum:'Angkor National Museum',rat:'APOPO Siem Reap',tonle:'Kampong Phluk',grand:'Preah Khan Temple'},
 route:RT18(stays,'小圈一天、大圈一天、中間插休息日，3 日 Pass 不用連續操；清晨傍晚進古蹟、正午泳池。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('暹粒');CITY_COLOR['暹粒']='#B5651D';APN.SAI='暹粒';
WISH['暹粒']=[['angkor','吳哥窟日出','angkor','angkor'],['taprohm','塔布隆寺','taprohm','taprohm'],['bayon','巴戎寺','bayon','bayon'],['phare','Phare 馬戲團','phare','phare'],['museum','國家博物館','museum','museum'],['rat','探雷鼠中心','rat','rat'],['tonle','洞里薩湖','tonle','tonle'],['grand','大圈古蹟','grand','grand']];
PRESETS['暹粒']=[['first','親子 4 天',['angkor','taprohm','phare','museum']],['food','大人 4 天',['angkor','bayon','grand','tonle']]];
EATBUY['暹粒']={eat:[['阿莫克魚 Fish Amok','椰漿蒸魚國菜，確認不辣版幼兒可吃'],['樂樂牛肉 Lok Lak','黑胡椒炒牛肉配萊姆胡椒醬'],['高棉米線 Num Banh Chok','綠咖哩魚湯米線，經典早餐'],['烤豬肉飯 Bai Sach Chrouk','早餐攤炭烤豬肉碎米飯'],['粿條湯 Kuy Teav','清湯米線親子友善'],['棕櫚糖甜點、熱帶水果','喝瓶裝水，冰塊生菜幼兒慎用']],buy:[['貢布胡椒','地理標示產品，小包密封好帶'],['Krama 格紋圍巾、絲巾','老市場議價，真絲慎防化纖'],['木雕、銀飾',''],['棕櫚糖','加工品帶回先確認檢疫規定']]};
WX['暹粒']='32/20/1/0,34/22/1/0,36/24/2/0,36/26/6/0,34/26/14/0,33/25/16/0,32/25/17/0,32/25/18/0,32/25/18/0,32/24/12/0,32/22/4/0,31/20/1/0';
FEE['暹粒']=[[/^吳哥窟 Angkor/,'Klook 有賣吳哥窟日出／小團導覽，多數不含 Angkor Pass，下單前確認含票與接送，價格以 Klook 頁面為準',KL18('暹粒','吳哥窟日出'),'k']];
})();

/* ---------- 金邊 ---------- */
(()=>{const stays=[
 ST('riverside','河濱 Sisowath Quay／皇宮周邊','$$',1700,2500,4000,'步行到皇宮、國家博物館、河濱步道，傍晚散步放電','夜間熱鬧，選退一兩條街確認隔音；推車人行道不好推','第一次來、天數短'),
 ST('bkk1','BKK1 使館區','$$$',2400,3600,5800,'綠蔭街道咖啡廳多、夜間安靜，帶泳池精品飯店與服務式公寓多','去皇宮搭車約 15 分鐘','親子首選、住 3 晚以上'),
 ST('bassac','Tonle Bassac／鑽石島','$$$',2800,4200,7000,'現代高樓飯店、AEON Mall 近、椰子公園在鑽石島，設施新','生活感薄、小吃少，進出靠車','想要商場與新設施'),
 ST('russian','俄羅斯市場周邊','$$',1300,1900,3000,'在地社區感、咖啡廳小旅館性價比高，近 S-21','離皇宮河濱遠，白天熱街道擠','小資、愛逛市場')];
const F=[
 D18('palace','河濱','皇宮＋銀塔寺',8,'castle',[['皇宮與銀塔寺','8:00–11:00、14:00–17:00 中午休息，外國人 US$10 含銀塔寺；遮肩遮膝，早上開門先去避熱避團，停留 1.5–2 小時。','皇室活動可能臨時關閉。']]),
 D18('museum','河濱','國家博物館＋河濱散步',8,'museum',[['柬埔寨國家博物館','8:00–17:00，成人 US$10、10 歲以下免費，吳哥時期雕塑，約 1–2 小時。',''],['河濱 Sisowath Quay','傍晚散步看三河交會，週末部分路段步行街；牽好小孩注意機車。','']]),
 D18('waterpark','郊區','Garden City 水上樂園',8,'water',[['Garden City Water Park','距市中心約 40 分鐘，滑水道造浪池幼童戲水區；週二至五 11:00–16:30、週末 10:00–17:30、週一休，成人約 US$10、80 公分以下免費（現場再核）。','15 歲以下須成人陪同，禁帶外食。']]),
 D18('safari','郊區','金邊野生動物園',7,'paw',[['Phnom Penh Safari','距金邊約 20 公里，9:30–17:00 週二休；成人 US$9、90–120 公分 US$5、90 公分以下免費。戶外園區大帶推車遮陽避正午。','']]),
 D18('coconut','鑽石島','椰子公園＋AEON Mall',8,'park',[['Coconut Park 椰子公園','免費入園約 9:00–19:00，遊樂設施噴水區，傍晚放電首選。',''],['AEON Mall 室內兒童樂園','Kid Park／Kidzooona 需穿襪子，雨季午後與太熱時備案，順便補尿布奶粉。','']]),
 D18('cruise','河濱','湄公河夕陽遊船',7,'boat',[['湄公河／洞里薩河遊船','約 17:00 出發航程 1–1.5 小時，約 US$5–15 依船型含餐否；選有遮蔭座位寬的船，確認救生衣與兒童收費。','']]),
 D18('market','市區','中央市場＋俄羅斯市場',7,'market',[['中央市場 Phsar Thmei','1937 年圓頂建築，約 7:00–17:00 免費，殺價為常態，早上較涼。',''],['俄羅斯市場','紀念品絲巾 krama 工藝品，約 7:00–17:00，8:00 前到避熱。','']]),
 D18('watphnom','市區','塔山寺＋獨立紀念碑',7,'temple',[['塔山寺 Wat Phnom','約 7:00–18:30，外國人約 US$1，階梯多推車不便，約 45 分鐘。',''],['獨立紀念碑','戶外地標免費拍照 5–15 分鐘，傍晚接河濱散步。','']])];
const A=[F[0],F[1],F[6],F[7],F[5],F[2],F[3],F[4]];
CT['金邊']=KH23({code:'KTI',air:'KTI',roma:'PHNOM PENH',tag:'皇宮銀塔・河濱夕陽・中央市場・水上樂園',bk:'金邊',roomF:.7,dayF:.7,car:0,mode:'transit',
 foodEg:'阿莫克魚、牛肉洛拉克、高棉米線',
 peak:[['11-01','02-28','涼乾季（11–2 月最佳）']],
 pitfalls:[['外交部橙色警示沒先看','全境橙色「避免非必要旅行」，親子出發前評估警示、做旅外登錄，避開邊境與高薪工作邀約'],['跑去舊機場','舊機場 PNH 已停用，航班全改德崇機場 KTI，訂票接送確認代碼'],['帶幼兒去 S-21／殺戮場','內容沉重血腥不適合幼兒，家長輪流照顧分開前往'],['3–5 月正午戶外','中午熱到不適合戶外，上午景點、中午商場飯店、傍晚河濱'],['破損美鈔','破損老舊美鈔常被拒收，帶平整小鈔']],
 from:{TPE:{name:'桃園',lcc:0,fsc:13000,note:'桃園直飛金邊德崇機場 KTI 長榮與華航營運，約 3.5 小時、每天通常 1–2 班；去程多早上、回程下午，對幼兒作息友善。新機場離市區約 1 小時，抵達日別排滿。'},
  TSA:{name:'松山',...NODIRECT(0,'金邊')},RMQ:{name:'台中',...NODIRECT(0,'金邊')},KHH:{name:'高雄',...NODIRECT(0,'金邊')}},
 arrive:'德崇機場 KTI 距市中心約 20 公里、40–70 分鐘，無鐵路：Grab／PassApp 約 US$10–20／車，官方計程車約 US$25／車，機場巴士 1,500 瑞爾但帶行李幼兒不推。勿搭航廈內主動攬客的非官方司機',
 early:'起飛前 2.5–3 小時到機場，市區出發抓 1 小時車程尖峰更久',
 firstFam:['放行李、河濱散步吃阿莫克魚','先到飯店放行李，傍晚河濱散步，吃不辣阿莫克魚。'],
 firstAdult:['第一餐：牛肉洛拉克＋河濱夜市','放好行李先吃洛拉克，晚上河濱夜市（週五至日為主，出發前確認）。'],
 lastFam:['最後採買：俄羅斯市場胡椒圍巾','貢布胡椒密封包裝、krama 圍巾殺價從五折談起。'],
 lastAdult:['最後採買：絲巾＋棕櫚糖','絲綢島織戶直買品質較好，貴重銀飾自行評估。'],
 rec:fam=>fam?'bkk1':'riverside',stays,
 bases:{riverside:'Sisowath Quay Phnom Penh',bkk1:'BKK1 Phnom Penh',bassac:'Tonle Bassac Phnom Penh',russian:'Russian Market Phnom Penh'},
 dest:{palace:'Royal Palace Phnom Penh',museum:'National Museum Phnom Penh',waterpark:'Garden City Water Park',safari:'Phnom Penh Safari',coconut:'Coconut Park Koh Pich',cruise:'Sisowath Quay',market:'Central Market Phnom Penh',watphnom:'Wat Phnom'},
 route:RT18(stays,'上午戶外、中午商場或飯店避暑、傍晚河濱；郊區水上樂園與動物園各排半天以上。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('金邊');CITY_COLOR['金邊']='#8C5A2B';APN.KTI='金邊';
WISH['金邊']=[['palace','皇宮銀塔寺','palace','palace'],['museum','國家博物館','museum','museum'],['waterpark','水上樂園','waterpark','waterpark'],['safari','野生動物園','safari','safari'],['coconut','椰子公園','coconut','coconut'],['cruise','夕陽遊船','cruise','cruise'],['market','中央市場','market','market'],['watphnom','塔山寺','watphnom','watphnom']];
PRESETS['金邊']=[['first','親子 4 天',['palace','coconut','waterpark','cruise']],['food','大人 4 天',['palace','museum','market','watphnom']]];
EATBUY['金邊']={eat:[['魚阿莫克 Fish Amok','國菜椰漿蒸魚，幼兒少量嘗試注意魚刺'],['牛肉洛拉克 Beef Lok Lak','黑胡椒炒牛肉配荷包蛋'],['高棉米線 Nom Banh Chok','早餐綠咖哩魚湯米線，生配菜幼兒跳過'],['粿條湯 Kuy Teav','清湯米線親子早餐'],['烤豬肉飯','10:00 前賣完的早餐攤'],['椰子米糕 Nom Krok','下午小吃注意燙']],buy:[['貢布胡椒','密封包裝產地標示，俄羅斯市場約 US$3–6／100 公克'],['krama 圍巾、絲巾','殺價從五折談起'],['棕櫚糖、咖啡豆','加工品帶回先確認檢疫'],['銀飾工藝品','成色標示不明，貴重品自行評估']]};
WX['金邊']='32/22/1/0,34/23/1/0,35/25/3/0,36/26/6/0,35/26/14/0,34/26/16/0,33/25/17/0,33/25/18/0,32/25/18/0,32/24/14/0,32/23/5/0,32/22/1/0';
FEE['金邊']=[[/^湄公河／洞里薩河遊船/,'Klook 有賣湄公河晚餐遊船，價格與兒童計價以 Klook 頁面為準',KL18('金邊','湄公河遊船'),'k'],
 [/^皇宮與銀塔寺/,'Klook 有賣金邊市區導覽團，價格以 Klook 頁面為準',KL18('金邊','皇宮導覽'),'k']];
})();

/* ---------- 萬象 ---------- */
(()=>{const stays=[
 ST('riverside','湄公河河濱 Fa Ngum Road','$$',1500,2200,3500,'傍晚散步夜市河濱餐廳步行範圍，回飯店午睡動線短','臨街房可能吵，要求高樓層非臨街房','第一次親子首選'),
 ST('oldtown','老城 Nam Phou 噴泉一帶','$$',1600,2400,3800,'咖啡館餐廳密，步行到西薩格寺玉佛寺','精品小飯店房間小、泳池小或無','重視吃飯選擇與步行逛寺'),
 ST('talatsao','晨市／Lane Xang 大道','$$',1400,2100,3400,'近晨市中央巴士站，商務飯店家庭房早餐完整','大馬路車流多，推車過馬路小心','要接火車巴士、住大飯店求穩'),
 ST('suburb','塔鑾東北／機場周邊','$$',1200,1800,3000,'房價低空間大較安靜','離河濱夜市遠，餐餐叫車','只過境一晚或長住')];
const F=[
 D18('riverside','河濱','湄公河河濱＋夜市',8,'market',[['湄公河河濱步道＋昭阿努馮公園','傍晚推車散步看夕陽免費，夜市約 17:00–22:00；推車早段前往避人潮蚊蟲。',''],['河濱小型遊樂場','碰碰車充氣城堡約 17:00–22:00，單項收費現場先問價。','']]),
 D18('patuxai','市區','凱旋門廣場音樂噴泉',8,'landmark',[['凱旋門 Patuxai','廣場免費，登頂約 30,000 基普、約 08:00–17:00，170 級樓梯無電梯幼兒不登頂；音樂噴泉約 19:00 亮燈，傍晚最舒服。','']]),
 D18('thatluang','市區','塔鑾金色佛塔',8,'temple',[['塔鑾 Pha That Luang','寮國象徵，約 08:00–12:00、13:00–16:00 中午休息，門票約 30,000 基普以現場為準；脫鞋服裝過膝，廣場開闊適合孩子走動。','']]),
 D18('buddhapark','郊區','香昆寺佛像公園',8,'temple',[['香昆寺 Buddha Park','距市中心約 25 公里，戶外大型佛像雕塑像奇幻公園，約 08:00–17:00，門票約 30,000–60,000 基普以售票亭為準；包車半日避正午。','']]),
 D18('wats','老城','西薩格寺＋玉佛寺',7,'temple',[['西薩格寺 Wat Si Saket','1818 年老城重要寺廟，約 08:00–12:00、13:00–16:00，門票約 30,000 基普以現場為準。',''],['玉佛寺 Ho Phra Keo','原皇家寺廟現為佛教藝術博物館，與西薩格寺連走，週一休有來源載。','']]),
 D18('market','市區','晨市 Talat Sao',7,'market',[['晨市 Talat Sao','室內市場看織品銀器，約 07:00–17:00 免費；通道人潮推車不友善，揹巾短逛。','']]),
 D18('textile','郊區','紡織博物館',7,'craft',[['寮國紡織博物館','傳統木屋庭院看織布染色，約 09:00–16:00，門票約 30,000 基普；節奏慢不擁擠，需搭車。','']]),
 D18('cope','市區','COPE 未爆彈展覽（大孩子）',6,'museum',[['COPE Visitor Centre','未爆彈與義肢復健展覽，免費接受捐款，開放時間來源分歧出發前查；情緒沉重，適合小學中高年級以上家長陪同，幼兒跳過。','']])];
const A=[F[2],F[1],F[4],F[3],F[0],F[5],F[7],F[6]];
CT['萬象']=LA23({code:'VTE',air:'VTE',roma:'VIENTIANE',tag:'塔鑾凱旋門・湄公河夜市・香昆寺',bk:'萬象',roomF:.65,dayF:.65,car:0,mode:'transit',
 foodEg:'糯米飯、拉帕、寮式米粉湯',
 peak:[['11-01','02-28','涼乾季（11–2 月最佳）']],
 pitfalls:[['以為免簽','台灣護照需簽證，先辦 eVisa 免帶幼兒排隊，每人多備大頭照'],['轉機買分段票','台灣無直飛，選同票同機場轉機，避跨機場與半夜抵達'],['寺廟中午去','多處 12:00–13:00 休息，排上午或傍晚'],['生肉拉帕給小孩','點熟食版少辣，生肉版腸胃風險高'],['只帶台幣','台幣當地不好換，先換美金再換基普']],
 from:{TPE:{name:'桃園',lcc:0,fsc:19000,note:'台灣無直飛萬象，經曼谷轉機班次最多（曼谷—萬象每日多班約 1 小時 10 分），也可經河內胡志明市；選同票、轉機不過長不過短、白天抵達的組合，避分段票與跨機場。'},
  TSA:{name:'松山',...NODIRECT(0,'萬象')},RMQ:{name:'台中',...NODIRECT(0,'萬象')},KHH:{name:'高雄',...NODIRECT(0,'萬象')}},
 arrive:'瓦岱機場距市中心約 3–6 公里、10–25 分鐘：航廈官方計程車櫃台買券或飯店接送，車資來源落差大以櫃台公示為準；Loca 叫車約 70,000–150,000 基普。先確認放得下行李推車',
 early:'起飛前 2.5–3 小時到機場，預留出境查驗時間',
 firstFam:['放行李、河濱夜市吃烤雞糯米飯','先到飯店放行李，傍晚河濱散步夜市，孩子吃原味烤物配糯米飯切小口。'],
 firstAdult:['第一餐：拉帕＋青木瓜沙拉','放好行李先吃熟食拉帕，青木瓜沙拉小辣試起。'],
 lastFam:['最後採買：晨市織品竹編糯米簍','手織圍巾、竹編糯米簍輕具代表性，行李預留空間。'],
 lastAdult:['最後採買：波羅芬咖啡＋桑皮紙','真空包裝咖啡豆，桑皮紙筆記本輕好送禮。'],
 rec:fam=>fam?'riverside':'oldtown',stays,
 bases:{riverside:'Fa Ngum Road Vientiane',oldtown:'Nam Phou Vientiane',talatsao:'Talat Sao Vientiane',suburb:'That Luang Vientiane'},
 dest:{riverside:'Mekong Riverside Vientiane',patuxai:'Patuxai Vientiane',thatluang:'Pha That Luang',buddhapark:'Buddha Park Vientiane',wats:'Wat Si Saket',market:'Talat Sao',textile:'Lao Textile Museum',cope:'COPE Visitor Centre'},
 route:RT18(stays,'景點集中 1.5–2 天當寮國門戶；寺廟排上午、傍晚河濱夜市，香昆寺包車半日。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('萬象');CITY_COLOR['萬象']='#5B7C3A';APN.VTE='萬象';
WISH['萬象']=[['riverside','河濱夜市','riverside','riverside'],['patuxai','凱旋門','patuxai','patuxai'],['thatluang','塔鑾','thatluang','thatluang'],['buddhapark','香昆寺','buddhapark','buddhapark'],['wats','西薩格寺','wats','wats'],['market','晨市','market','market'],['textile','紡織博物館','textile','textile'],['cope','COPE 展覽','cope','cope']];
PRESETS['萬象']=[['first','親子 3 天',['riverside','patuxai','thatluang','buddhapark']],['food','大人 3 天',['thatluang','wats','buddhapark','market']]];
EATBUY['萬象']={eat:[['糯米飯 Khao Niao','竹簍手捏沾菜，幼兒切小口配湯防噎'],['拉帕 Laap','碎肉拌萊姆薄荷，點熟食少辣'],['寮式米粉湯 Khao Piak Sen','粗米粉雞湯麵早餐，親子友善'],['青木瓜沙拉','比泰式更鹹鮮濃烈，大人小辣試起'],['法式長棍三明治','孩子點心或轉機輕食'],['寮國咖啡','冰咖啡加煉乳偏甜，孩子避咖啡因']],buy:[['手織絲棉織品、筒裙','先問絲棉比例再議價'],['波羅芬高原咖啡豆','真空包裝帶回'],['竹編糯米簍','輕具代表性'],['桑皮紙製品','筆記本燈罩卡片'],['銀飾','有店面商家買留收據']]};
WX['萬象']='31/17/1/0,33/19/2/0,35/22/4/0,36/24/7/0,34/25/15/0,32/25/18/0,31/25/20/0,31/25/20/0,32/24/16/0,32/22/8/0,31/20/3/0,31/17/1/0';
FEE['萬象']=[[/^塔鑾 Pha/,'Klook 有賣萬象歷史地標私人導覽，價格與兒童價以 Klook 頁面為準',KL18('萬象','萬象導覽'),'k']];
})();

/* ---------- 龍坡邦 ---------- */
(()=>{const stays=[
 ST('peninsula','老城半島主街','$$',1600,2400,3800,'夜市早市布施路線餐廳步行範圍，回飯店午睡最方便','老屋改建浴室小少泳池，淺眠選巷內房避夜市','首次來、推車家庭'),
 ST('river','祥通寺端／湄公河畔','$$$',2400,3600,5800,'安靜河景夕陽好，離祥通寺近','走回夜市 15–20 分鐘，河畔房價高','重睡眠、慢步調'),
 ST('south','普西山南側','$$',1500,2300,3700,'較易找到泳池花園家庭房，空間大性價比好','到夜市步行 10–25 分鐘，晚上搭嘟嘟車','住 4 晚以上、下午泳池放電'),
 ST('across','南康河對岸度假型','$$$',2800,4200,7000,'最安靜綠意泳池最好','進城靠橋或接駁，彈性最低','把飯店當行程、來過的人')];
const F=[
 D18('kuangsi','郊區','關西瀑布＋熊救援中心',9,'waterfall',[['關西瀑布 Kuang Si','距城約 29 公里車程 40–60 分鐘，每日 08:00–17:30，外國人 100,000 基普含熊救援中心；只在下層池戲水不越欄，帶溯溪鞋換洗衣物，8 點開門到避人潮。','兒童票現場確認；岩石濕滑曾有致命意外，不要往上層主瀑。']]),
 D18('farm','郊區','Living Land 稻田體驗',8,'farm',[['Living Land Farm','城外約 5 公里，半日種稻 14 步驟下田插秧舂米，約 450,000 基普／人兒童價待查；會弄髒備替換衣物，5–6 歲以上參與度高。','']]),
 D18('buffalo','郊區','水牛牧場餵小牛',8,'paw',[['Laos Buffalo Dairy','往關西路上，餵小牛豬兔、擠水牛奶與冰淇淋；票價場次預約時確認，與關西同日順路。','']]),
 D18('nightmarket','老城','夜市美食巷',8,'lantern',[['龍坡邦夜市','傍晚封街行人市集約 17:00–22:00，無車流推車好逛；椰子煎餅烤物手工藝，備現金小鈔避最擠時段。','']]),
 D18('boat','湄公河','湄公河慢船夕陽',8,'boat',[['湄公河慢船','選有牌照傳統長尾慢船看漁夫撒網河岸水牛，節奏慢小孩坐得住；包船拼船價上船前談好含等待回程。','不要搭窄身高速快艇，無安全帶有撞沉木風險。']]),
 D18('taec','老城','TAEC 民族學中心',7,'museum',[['TAEC 傳統藝術與民族學中心','普西山腳室內館約 1 小時，兒童活動服飾試穿手作，約 35,000 基普、12 歲以下免費（現場確認）；下雨太熱備案。','']]),
 D18('tadsae','郊區','達塞瀑布（季節限定）',7,'waterfall',[['達塞瀑布 Tad Sae','搭船渡河，門票約 30,000 基普渡船另計；2–7 月可能低水乾涸，只建議 8–12 月水量夠時去，出發前問飯店水況。','']]),
 D18('temples','老城','祥通寺＋皇宮博物館',8,'temple',[['祥通寺 Wat Xieng Thong','約 06:00–18:00，60,000 基普，生命之樹馬賽克牆約 1 小時，遮肩遮膝脫鞋帽。',''],['皇宮博物館','08:00–11:30、13:30–16:00 中午閉館，200,000 基普，勿 11 點後才到。','']])];
const A=[F[7],F[0],F[4],F[3],F[5],F[1],F[6],F[2]];
CT['龍坡邦']=LA23({code:'LPQ',air:'LPQ',roma:'LUANG PRABANG',tag:'關西瀑布・清晨布施・夜市・湄公河慢船',bk:'龍坡邦',roomF:.65,dayF:.7,car:0,mode:'transit',
 foodEg:'寮式米粉湯、Or Lam 燉菜、法式長棍',
 peak:[['11-01','02-28','涼乾季旺季（11–2 月最佳）']],
 pitfalls:[['3–4 月來吸煙霾','農業焚燒煙霾加高溫，帶小孩避開；首選 11–2 月'],['關西瀑布越欄往上層','只在下層池戲水，岩石濕滑曾有致命意外'],['搭高速快艇','窄身快艇無安全帶撞沉木風險，選傳統慢船'],['布施當表演拍照','保持距離安靜不開閃光不擋僧侶路線，帶小孩對街看'],['舊票價攻略照抄','2026-11-15 起多處票價調漲，以現場公示為準']],
 from:{TPE:{name:'桃園',lcc:0,fsc:20000,note:'台灣無直飛龍坡邦，經曼谷或越南轉機至少 1 次，總時長常見 8 小時以上；選白天抵達、轉機不過夜、同一張票的組合，不要只看最便宜。'},
  TSA:{name:'松山',...NODIRECT(0,'龍坡邦')},RMQ:{name:'台中',...NODIRECT(0,'龍坡邦')},KHH:{name:'高雄',...NODIRECT(0,'龍坡邦')}},
 arrive:'機場距老城約 4–5 公里、15–20 分鐘：櫃檯包車或事前訂接機買確定性，價格落差大上車前確認整車價含行李夜間加價；共乘小巴約 100,000–120,000 基普／人',
 early:'起飛前 2.5–3 小時到機場；台灣旅客電子簽可能另收行政費，備小額美金',
 firstFam:['放行李、夜市美食巷吃晚餐','先到飯店放行李，傍晚夜市吃椰子煎餅與烤物，早點休息。'],
 firstAdult:['第一餐：Or Lam＋河畔夕陽','放好行李先吃龍坡邦燉菜，河畔看夕陽。'],
 lastFam:['最後採買：桑皮紙燈籠筆記本','輕好帶親子伴手禮首選，夜市手工藝禮貌議價。'],
 lastAdult:['最後採買：手織圍巾＋咖啡豆','先去 TAEC／Ock Pop Tok 看真品再比價。'],
 rec:fam=>fam?'peninsula':'river',stays,
 bases:{peninsula:'Sisavangvong Road Luang Prabang',river:'Khem Khong Road Luang Prabang',south:'Ban Visoun Luang Prabang',across:'Ban Phanluang Luang Prabang'},
 dest:{kuangsi:'Kuang Si Falls',farm:'Living Land Farm Luang Prabang',buffalo:'Laos Buffalo Dairy',nightmarket:'Luang Prabang Night Market',boat:'Mekong River Luang Prabang',taec:'TAEC Luang Prabang',tadsae:'Tad Sae Waterfall',temples:'Wat Xieng Thong'},
 route:RT18(stays,'關西排一個上午 8 點到、下午午睡泳池；Living Land 另排半日不硬湊。清晨布施選一天早起。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('龍坡邦');CITY_COLOR['龍坡邦']='#2E6E6A';APN.LPQ='龍坡邦';
WISH['龍坡邦']=[['kuangsi','關西瀑布','kuangsi','kuangsi'],['farm','稻田體驗','farm','farm'],['buffalo','水牛牧場','buffalo','buffalo'],['nightmarket','夜市','nightmarket','nightmarket'],['boat','湄公河慢船','boat','boat'],['taec','TAEC 中心','taec','taec'],['tadsae','達塞瀑布','tadsae','tadsae'],['temples','祥通寺皇宮','temples','temples']];
PRESETS['龍坡邦']=[['first','親子 4 天',['kuangsi','nightmarket','farm','boat']],['food','大人 4 天',['temples','kuangsi','boat','taec']]];
EATBUY['龍坡邦']={eat:[['寮式米粉湯 Khao Piak Sen','早餐首選濃稠湯底'],['Or Lam 燉菜','龍坡邦招牌水牛肉茄子蘑菇'],['拉帕 Laap','點熟食版，辣度先講'],['法式長棍 Khao Jee Pate','小孩接受度高'],['寮式香草香腸 Sai Oua','香茅南薑檸檬葉'],['糯米飯＋寮國咖啡','咖啡常加煉乳甜度先確認']],buy:[['手織紡織品','夜市多量產，真手工去 TAEC 比價'],['桑皮紙燈籠筆記本','輕好帶'],['寮國咖啡豆、茶','帶回先確認食品規定'],['銀飾木雕小物','檢查做工重量']]};
WX['龍坡邦']='29/15/1/0,32/17/2/0,35/20/4/0,36/23/7/0,34/24/14/0,32/24/17/0,31/24/19/0,31/24/19/0,32/23/15/0,32/21/7/0,30/18/3/0,28/15/1/0';
FEE['龍坡邦']=[[/^關西瀑布 Kuang/,'Klook 有賣關西瀑布共乘小巴／一日遊，是否含門票與兒童價以 Klook 頁面為準',KL18('龍坡邦','關西瀑布'),'k'],
 [/^湄公河慢船/,'Klook 有賣湄公河夕陽遊船，價格以 Klook 頁面為準',KL18('龍坡邦','湄公河夕陽遊船'),'k']];
})();

/* ---------- 仰光（警示城市：不推薦一般親子自由行，資料供風險提示） ---------- */
(()=>{const stays=[
 ST('downtown','市中心 Downtown／蘇雷塔周邊','$$',1600,2400,3800,'餐飲市場茶館密集，短程計程車到多數景點，國際品牌酒店集中','吵塞車街道擁擠破損推車難行，夜間停電街道暗','首次到訪步行看殖民建築'),
 ST('dagon','達貢／大金塔周邊','$$',1700,2600,4200,'到大金塔短程車程，清晨黃昏看塔方便','步行餐飲選擇少於市中心','想清晨黃昏看大金塔'),
 ST('bahan','巴漢／皇家湖','$$$',2600,4000,6500,'安靜綠意湖畔散步，中高價酒店','到市中心唐人街須搭車，小吃少','喜歡安靜湖景'),
 ST('kamayut','卡馬育／茵雅湖','$$$',2400,3700,6000,'房間寬敞有停車泳池的大型酒店，近機場方向','離市中心景點遠，每次出門搭車','家庭長住、大房間')];
const F=[
 D18('shwedagon','達貢','大金塔黃昏點燈',9,'temple',[['大金塔 Shwedagon','04:00–22:00，外國人票價報導不一以現場為準；平台寬敞須赤腳脫襪，幼兒抱行，建議清晨或傍晚避燙腳。','遮肩遮膝；保留票根當日再入場有報導。']]),
 D18('lake','巴漢','皇家湖木棧道',7,'lake',[['皇家湖 Kandawgyi','湖畔散步看金色駁船與大金塔倒影，約 04:00–22:00，入園費報導約 1,000–3,000 緬幣待查；傍晚蚊蟲多帶防蚊。','']]),
 D18('train','市區','環城火車短程體驗',6,'train',[['仰光環城火車','全程約 3 小時無冷氣尖峰擁擠，親子只搭非尖峰短程幾站看在地日常；票價報導不一以現場為準。','避開 07:00–09:00、16:00–18:00 尖峰。']]),
 D18('museum','市區','國家博物館',6,'museum',[['緬甸國家博物館','週二至日約 09:30–16:30 週一休，外國人約 5,000 緬幣報導值；室內避暑雨備案。','']]),
 D18('buddha','市區','喬達基臥佛',7,'temple',[['喬達基臥佛','65 公尺臥佛視覺衝擊大停留短，06:00–20:00 免費可捐獻；對面坐佛順路。','']]),
 D18('market','市區','翁山市場',7,'market',[['翁山市場 Bogyoke Aung San','室內市場漆器紡織手工藝，週二至日 09:00–17:00 週一休免費入場；走道窄推車不便用揹巾，玉石真偽謹慎索取收據。','']]),
 D18('sule','市中心','蘇雷塔＋瑪哈班杜拉公園',7,'temple',[['蘇雷塔 Sule Pagoda','市中心地標，外國人約 4,000–5,000 緬幣，時間報導不一待查；周邊車流大牽緊小孩。',''],['瑪哈班杜拉公園','公園放電看殖民建築群。','']]),
 D18('inya','卡馬育','茵雅湖湖畔散步',6,'lake',[['茵雅湖 Inya Lake','住卡馬育區時的散步放電選項，設施細節待查，不專程跨城前往。','']])];
const A=[F[0],F[5],F[6],F[1],F[4],F[3],F[2],F[7]];
CT['仰光']=MM23({code:'RGN',air:'RGN',roma:'YANGON',tag:'大金塔・翁山市場・環城火車（警示先看）',bk:'仰光',roomF:.7,dayF:.65,car:0,mode:'transit',
 foodEg:'魚湯米線、茶葉沙拉、撣族麵',
 peak:[['11-01','02-28','涼爽乾燥季（11–2 月）']],
 pitfalls:[['沒看警示就訂票','仰光省黃色注意、多區橙紅，美加澳全緬甸不要前往；不建議一般親子自由行，保險先確認承保'],['跨省去橙紅區','只留仰光省，不走夜行快速道路、不去邊境'],['軍營政府建築拍照','避開軍營示威人群聚集與檢查站拍照，不帶無人機'],['信高薪工作免費機票','外交部點名電信詐騙風險，勿接受陌生邀約'],['沒備停電方案','手電筒行動電源離線地圖紙本影本現金小鈔都備']],
 from:{TPE:{name:'桃園',lcc:0,fsc:14000,note:'華航桃園直飛仰光約 4 小時 20 分，週班次以華航官網為準；轉機經曼谷香港新加坡等，廉航組合常拉長甚至隔夜對幼兒不友善。出發前先過警示與保險這一關。'},
  TSA:{name:'松山',...NODIRECT(0,'仰光')},RMQ:{name:'台中',...NODIRECT(0,'仰光')},KHH:{name:'高雄',...NODIRECT(0,'仰光')}},
 arrive:'機場距市中心約 14–15 公里、30–60 分鐘：航廈官方計程車櫃檯預付固定價以牌價為準，或請酒店派車；叫車 App 供給不穩不要當唯一方案，路邊計程車先談定價',
 early:'起飛前 3 小時到機場，預留檢查時間；紙本護照簽證影本隨身',
 firstFam:['放行李、酒店周邊短程散步','先到酒店確認發電機與熱水，傍晚只在周邊短程活動，早點休息。'],
 firstAdult:['第一餐：魚湯米線＋茶館奶茶','放好行李先吃 Mohinga，茶館喝緬式奶茶。'],
 lastFam:['最後採買：翁山市場漆器筒裙布','漆器、Longyi 布料、手工藝市場買，索取收據。'],
 lastAdult:['最後採買：茶葉沙拉材料包','注意台灣食品檢疫規定，玉石只向有執照店家買。'],
 rec:fam=>fam?'bahan':'downtown',stays,
 bases:{downtown:'Sule Pagoda Yangon',dagon:'Shwedagon Pagoda Yangon',bahan:'Kandawgyi Lake Yangon',kamayut:'Inya Lake Yangon'},
 dest:{shwedagon:'Shwedagon Pagoda',lake:'Kandawgyi Lake',train:'Yangon Circular Railway',museum:'National Museum Yangon',buddha:'Chauk Htat Gyi',market:'Bogyoke Aung San Market',sule:'Sule Pagoda',inya:'Inya Lake'},
 route:RT18(stays,'只留仰光省市區短程移動，行程留彈性應付停電封路；大金塔排黃昏。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('仰光');CITY_COLOR['仰光']='#9C7A1E';APN.RGN='仰光';
WISH['仰光']=[['shwedagon','大金塔','shwedagon','shwedagon'],['lake','皇家湖','lake','lake'],['train','環城火車','train','train'],['museum','國家博物館','museum','museum'],['buddha','臥佛','buddha','buddha'],['market','翁山市場','market','market'],['sule','蘇雷塔','sule','sule'],['inya','茵雅湖','inya','inya']];
PRESETS['仰光']=[['first','市區 3 天',['shwedagon','market','sule','lake']],['food','大人 3 天',['shwedagon','market','buddha','train']]];
EATBUY['仰光']={eat:[['魚湯米線 Mohinga','國民早餐晨間攤位最道地'],['發酵茶葉沙拉','招牌含咖啡因，幼兒跳過'],['撣族麵 Shan Noodles','口味清爽親子好入口'],['緬甸咖哩拼盤','油鹹度高，幼兒分食注意辣'],['茶館奶茶＋炸物','下午避暑社交中心'],['唐人街 19 街燒烤','夜間注意停電車流衛生']],buy:[['漆器、筒裙布料','翁山市場買索取收據'],['手工藝、銀飾、繪傘',''],['茶葉沙拉材料包、緬甸茶','先確認台灣檢疫規定'],['玉石寶石','真偽風險高，只向有執照店家買']]};
WX['仰光']='33/19/1/0,35/20/1/0,37/23/2/0,38/25/5/0,35/26/16/0,31/25/22/0,30/25/24/0,30/25/23/0,31/25/18/0,33/24/10/0,33/22/3/0,33/19/1/0';
FEE['仰光']=[[/^緬甸國家博物館/,'Klook 曾有仰光國家博物館導覽品項，即時可訂性與價格以 Klook 頁面為準',KL18('仰光','國家博物館'),'k']];
})();

/* ---------- 加德滿都 ---------- */
(()=>{const stays=[
 ST('thamel','Thamel 塔美爾','$$',1500,2300,3700,'餐廳藥局旅行社紀念品最密，步行約 20 分鐘到杜巴廣場','夜生活噪音巷窄車多，挑非臨街房確認電梯熱水','第一次來、吃飯購物方便'),
 ST('lazimpat','Lazimpat 拉津帕特','$$$',2300,3500,5600,'使館區安靜住宅感街道較寬，離 Thamel 近','門口景點少，大景點靠計程車','帶幼兒重睡眠首選'),
 ST('boudha','Boudha 博達大佛塔周邊','$$',1600,2400,3900,'清晨傍晚繞塔氣氛好相對平靜，近機場方向','離 Thamel 杜巴廣場遠，餐廳較少','慢活、喜歡藏傳佛教氛圍'),
 ST('patan','Patan／Jhamsikhel 帕坦','$$',1500,2300,3700,'古城感與在地餐廳氛圍好，較不觀光化','離機場 Thamel 都要搭車，塞車難抓','想住古城感')];
const F=[
 D18('monkey','西邊','斯瓦揚布納特猴廟',8,'monkey',[['斯瓦揚布納特 Swayambhunath','365 階石梯加猴群，外國人 Rs200，停留 1–1.5 小時清晨較涼；食物塑膠袋收好猴子會搶，幼兒揹巾推車上不去。','']]),
 D18('cable','郊區','昌德拉吉里纜車看喜馬拉雅',8,'cable',[['昌德拉吉里纜車','約 10 分鐘上山頂觀景台與兒童遊樂區，晴天看喜馬拉雅；外國人來回約 US$22，兒童價出發前看官網。','']]),
 D18('garden','Thamel','夢想花園放電',8,'garden',[['夢想花園 Garden of Dreams','Thamel 旁圍牆花園草坪噴泉樹蔭，外國人 Rs400，每日 09:00–22:00，停留 1–2 小時午睡前緩衝。','']]),
 D18('zoo','帕坦','中央動物園',7,'paw',[['中央動物園 Central Zoo','尼泊爾唯一動物園，Thamel 搭車 20–30 分鐘，外國人 Rs1,000 兒童價待查。','']]),
 D18('boudha','東邊','博達大佛塔繞塔',8,'temple',[['博達大佛塔 Boudhanath','巨大佛塔廣場開闊，外國人 Rs400，傍晚氣氛最好停留 1–2 小時；周邊藏式餐廳吃 momo。','']]),
 D18('bhaktapur','郊區','巴克塔普爾古城陶器廣場',8,'pottery',[['巴克塔普爾杜巴廣場','半日古城，外國人約 Rs2,000（上架前再查），售票約 07:00–19:00；陶器廣場看陶匠拉坯曬陶孩子近距離看製作。','']]),
 D18('durbar','老城','加德滿都杜巴廣場',7,'landmark',[['加德滿都杜巴廣場','外國人 Rs1,000，博物館約 09:00–17:00，含庫瑪麗女神廟外觀，停留 2–3 小時。','']]),
 D18('pokhara','博卡拉','博卡拉費娃湖划船（順遊）',8,'boat',[['費娃湖 Phewa Lake','湖邊散步免費，租船約 Rs300–700／小時含船夫；幼兒穿救生衣避正午。加德滿都飛博卡拉約 25–30 分鐘，帶幼兒建議飛不搭 7–8 小時巴士，回程國際線前留一晚回加德滿都。','']])];
const A=[F[6],F[5],F[4],F[0],F[1],F[7],F[2],F[3]];
CT['加德滿都']=NP23({code:'KTM',air:'KTM',roma:'KATHMANDU',tag:'猴廟・博達大佛塔・古城・博卡拉順遊',bk:'加德滿都',roomF:.65,dayF:.7,car:0,mode:'transit',
 foodEg:'Momo 蒸餃、Dal Bhat、Thakali 套餐',
 peak:[['10-01','11-30','最佳季節（10–11 月天最清）']],
 pitfalls:[['推車硬推老城','巷窄人行道不平，幼兒揹巾為主推車只用平坦處'],['落地簽紙本弄丟','台灣旅客簽證貼紙本居留許可，全程隨身離境繳回'],['博卡拉巴士來回硬接國際線','山路 7–8 小時顛簸，帶幼兒飛，回程留一晚'],['冬季民宿沒暖氣','12–2 月夜間約 3°C，訂房確認暖氣熱水'],['兒童簽證免費先寫死','10 歲以下免費說法適用台灣護照待查，不要預設']],
 from:{TPE:{name:'桃園',lcc:0,fsc:24000,note:'台灣無直飛加德滿都，經香港曼谷吉隆坡新加坡轉機，含轉機約 8.5–13 小時；選行李直掛聯程票，避免廉航分開買票重掛行李。'},
  TSA:{name:'松山',...NODIRECT(0,'加德滿都')},RMQ:{name:'台中',...NODIRECT(0,'加德滿都')},KHH:{name:'高雄',...NODIRECT(0,'加德滿都')}},
 arrive:'機場到 Thamel 約 6 公里、20–45 分鐘：官方預付計程車櫃檯約 Rs700–1,000 先付款拿收據免議價，帶孩子首選；叫車 App 上車點不便第一趟不推。先在機場換小額盧比',
 early:'起飛前 3 小時到機場，居留許可紙本與護照隨身',
 firstFam:['放行李、夢想花園散步吃 Momo','先到飯店放行李，傍晚夢想花園放電，吃蒸 Momo 原味。'],
 firstAdult:['第一餐：Thakali 套餐＋奶茶','放好行李先吃 Dal Bhat 升級版，Thamel 逛逛。'],
 lastFam:['最後採買：祈禱旗氈製小物','輕不怕摔親子伴手，手工紙筆記本也好帶。'],
 lastAdult:['最後採買：頌缽唐卡羊絨披肩','價差大要會分辨，小店可議價；彎刀不要買。'],
 rec:fam=>fam?'lazimpat':'thamel',stays,
 bases:{thamel:'Thamel Kathmandu',lazimpat:'Lazimpat Kathmandu',boudha:'Boudha Kathmandu',patan:'Jhamsikhel Patan'},
 dest:{monkey:'Swayambhunath',cable:'Chandragiri Hills',garden:'Garden of Dreams Kathmandu',zoo:'Central Zoo Jawalakhel',boudha:'Boudhanath Stupa',bhaktapur:'Bhaktapur Durbar Square',durbar:'Kathmandu Durbar Square',pokhara:'Phewa Lake Pokhara'},
 route:RT18(stays,'一天 2 個大點，古城各排半日；博卡拉順遊飛去、回程留一晚。10–11 月天最清。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('加德滿都');CITY_COLOR['加德滿都']='#7A4A21';APN.KTM='加德滿都';
WISH['加德滿都']=[['monkey','猴廟','monkey','monkey'],['cable','昌德拉吉里纜車','cable','cable'],['garden','夢想花園','garden','garden'],['zoo','中央動物園','zoo','zoo'],['boudha','博達大佛塔','boudha','boudha'],['bhaktapur','巴克塔普爾','bhaktapur','bhaktapur'],['durbar','杜巴廣場','durbar','durbar'],['pokhara','博卡拉費娃湖','pokhara','pokhara']];
PRESETS['加德滿都']=[['first','親子 4 天',['garden','monkey','boudha','bhaktapur']],['food','大人 4 天',['durbar','bhaktapur','boudha','cable']]];
EATBUY['加德滿都']={eat:[['Momo 蒸餃','雞肉蔬菜起司餡，孩子接受度最高先點蒸原味；buff 是水牛肉'],['Dal Bhat 國民套餐','飯扁豆湯蔬菜咖哩常可續，Thakali 是升級版'],['Newari 料理','Samay Baji 拼盤、Chatamari 米漿餅'],['Thukpa 藏式湯麵',''],['Juju Dhau 優格','巴克塔普爾名產'],['Chiya 奶茶','點餐先講 not spicy，只喝瓶裝水']],buy:[['頌缽、唐卡','價差大會分辨再買'],['羊絨披肩','真假價差大'],['祈禱旗、氈製品','輕好帶親子伴手'],['尼泊爾茶與香料',''],['手工紙筆記本、陶器木雕','']]};
WX['加德滿都']='20/3/1/0,22/5/1/0,26/9/2/0,29/13/4/0,30/16/8/0,29/19/16/0,28/20/20/0,28/20/18/0,28/19/12/0,27/14/3/0,24/8/1/0,21/4/1/0';
FEE['加德滿都']=[[/^昌德拉吉里纜車/,'Klook 有賣昌德拉吉里纜車與猴廟之旅，含票與兒童價以 Klook 頁面為準',KL18('加德滿都','昌德拉吉里纜車'),'k'],
 [/^博達大佛塔/,'Klook 有賣加德滿都世界遺產一日遊，價格以 Klook 頁面為準',KL18('加德滿都','世界遺產一日遊'),'k']];
})();

/* ---------- 德里 ---------- */
(()=>{const stays=[
 ST('cp','Connaught Place 康諾特廣場','$$$',3200,4800,7500,'市中心地鐵黃藍線交會，餐廳藥局步行可達，到印度門舊德里近','價格最高，圓環車流兜售多，低價房可能無窗','第一次來帶小孩首選'),
 ST('karol','Karol Bagh','$$',2000,3000,4800,'中價家庭飯店多、藍線地鐵餐廳多，比 CP 便宜整齊','市場區吵，婚禮旺季房價跳漲易客滿','家庭中價位想逛市場'),
 ST('south','南德里 Hauz Khas 一帶','$$$',3000,4500,7000,'街道乾淨綠化咖啡廳多，近胡馬雍陵蓮花寺','離舊德里機場遠，跨城移動吃時間','想安靜住久一點'),
 ST('aerocity','Aerocity 機場城','$$$',3400,5000,8000,'緊鄰機場國際連鎖，機場快線一站','進城觀光不方便沒生活機能','紅眼清晨班機過夜一晚')];
const F=[
 D18('zoo','市區','國家動物園',8,'paw',[['國家動物園 National Zoological Park','約 176 英畝孟加拉虎亞洲獅印度犀牛，開放約 08:30–16:30，票價以官方為準；園區大帶水遮陽。','']]),
 D18('rail','市區','國家鐵道博物館',8,'train',[['國家鐵道博物館','戶外真火車加小火車，約 10:00–17:00 週一休，票價以官方為準；火車迷小孩最愛。','']]),
 D18('science','市區','國家科學中心',7,'museum',[['國家科學中心','互動展廳恐龍與 3D 秀，約 09:30–18:00；霧霾下雨備案，票價以官方為準。','']]),
 D18('lodhi','南德里','Lodhi Garden 草坪野餐',8,'garden',[['Lodhi Garden','15 世紀陵墓大草坪免費，清晨傍晚野餐放電，正午無遮蔽會熱。',''],['Sunder Nursery','胡馬雍陵旁綠地有兒童遊戲區，與胡馬雍陵排同一天。','']]),
 D18('kidzania','Noida','KidZania 職業體驗',7,'house',[['KidZania Noida','室內職業小城市約 4–16 歲合適，離市中心有距離排半天以上，票價以官方為準。','']]),
 D18('akshardham','東德里','Akshardham 水舞秀',8,'temple',[['Akshardham 神廟','週二至日首入 10:00 末入 18:30 週一休，園區主殿免費，展覽成人 ₹260、水舞成人 ₹110；手機相機不能帶入要寄物，先跟小孩講好不能拍照。','']]),
 D18('humayun','南德里','胡馬雍陵花園慢逛',8,'landmark',[['胡馬雍陵 Humayun Tomb','泰姬瑪哈陵建築前身花園安靜，外國人 ₹600 線上 ₹550、15 歲以下免費，適合親子慢逛。','']]),
 D18('taj','阿格拉','泰姬瑪哈陵一日順遊',9,'castle',[['泰姬瑪哈陵','日出前 30 分至日落前 30 分、週五休，外國人 ₹1,100 線上 ₹1,050 加主陵寢 ₹200、15 歲以下免費；清晨第一批人最少，德里專車約 3–4 小時，帶幼兒建議住阿格拉一晚看日出或二選一。','官方線上購票走 ASI 連結勿買仿冒站。']])];
const A=[F[7],F[6],F[5],F[3],F[0],F[1],F[2],F[4]];
CT['德里']=IN23({code:'DEL',air:'DEL',roma:'DELHI',tag:'泰姬瑪哈陵順遊・紅堡・胡馬雍陵・動物園',bk:'德里',roomF:.85,dayF:.8,car:0,mode:'transit',
 foodEg:'奶油雞、Chole Bhature、Masala Chai',
 peak:[['10-01','10-31','均衡好季（10 月）'],['02-01','03-31','均衡好季（2–3 月）']],
 pitfalls:[['11–1 月霧霾硬排戶外','霧加霧霾最嚴重航班延誤小孩呼吸道風險，備兒童口罩或改室內'],['泰姬瑪哈陵排週五','週五休館，阿格拉日避開週五'],['住 Paharganj 背包客區','巷道擁擠兜售詐騙多，不適合帶幼兒'],['仿冒購票與簽證站','e-Visa 與 ASI 門票只認官方站'],['路邊冰品生菜給幼兒','選人多現做熱食，只喝瓶裝水']],
 from:{TPE:{name:'桃園',lcc:0,fsc:22000,note:'長榮桃園直飛德里每週 5 班（週二三五六日），去程下午抵達、回程夜班清晨抵台，回台當天別排重要行程；無直飛日期經香港新加坡曼谷轉機。'},
  TSA:{name:'松山',...NODIRECT(0,'德里')},RMQ:{name:'台中',...NODIRECT(0,'德里')},KHH:{name:'高雄',...NODIRECT(0,'德里')}},
 arrive:'機場快線地鐵 T3 到新德里火車站約 20–25 分鐘約 ₹60–64；官方預付計程車櫃檯依公告費率印收據免議價，到 CP 約 ₹470–800 依時段；Uber／Ola 尖峰加價。深夜抵達加幼兒行李直接預付計程車或預約接機，勿跟主動搭訕司機走',
 early:'起飛前 3 小時到機場，ETA 列印本與護照隨身',
 firstFam:['放行李、Lodhi Garden 散步吃奶油雞','先到飯店放行李，傍晚草坪放電，吃 mild 奶油雞配 naan。'],
 firstAdult:['第一餐：奶油雞＋黑扁豆','放好行李先吃德里代表菜，晚上 CP 周邊逛逛。'],
 lastFam:['最後採買：Dilli Haat 工藝市集','印花布刺繡小物黃銅雜貨，怕議價先去國營 emporium 看定價。'],
 lastAdult:['最後採買：香料紅茶披肩','密封包裝香料與大吉嶺紅茶，真 pashmina 只在信譽店買。'],
 rec:fam=>fam?'cp':'south',stays,
 bases:{cp:'Connaught Place Delhi',karol:'Karol Bagh Delhi',south:'Hauz Khas Delhi',aerocity:'Aerocity Delhi'},
 dest:{zoo:'National Zoological Park Delhi',rail:'National Rail Museum Delhi',science:'National Science Centre Delhi',lodhi:'Lodhi Garden',kidzania:'KidZania Noida',akshardham:'Akshardham Delhi',humayun:'Humayun Tomb',taj:'Taj Mahal Agra'},
 route:RT18(stays,'德里當金三角門戶：市區分區排，阿格拉專車或住一晚看日出避週五；霧霾天改室內。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('德里');CITY_COLOR['德里']='#A63D2A';APN.DEL='德里';
WISH['德里']=[['zoo','國家動物園','zoo','zoo'],['rail','鐵道博物館','rail','rail'],['science','科學中心','science','science'],['lodhi','Lodhi Garden','lodhi','lodhi'],['kidzania','KidZania','kidzania','kidzania'],['akshardham','Akshardham','akshardham','akshardham'],['humayun','胡馬雍陵','humayun','humayun'],['taj','泰姬瑪哈陵','taj','taj']];
PRESETS['德里']=[['first','親子 4 天',['lodhi','zoo','humayun','taj']],['food','大人 4 天',['humayun','akshardham','taj','lodhi']]];
EATBUY['德里']={eat:[['奶油雞 Butter Chicken','配 naan 沾著吃，mild 小孩接受度高'],['黑扁豆 Dal Makhani',''],['Chole Bhature','鷹嘴豆咖哩炸餅一份分食'],['Paratha 餡餅','月光市集美食巷'],['Chaat 小吃','香料水幼兒跳過，大人選人潮多的攤'],['Masala Chai','小孩改少糖溫的或熱牛奶']],buy:[['香料與紅茶','密封包裝，肉類製品勿帶回'],['手工藝印花布','Dilli Haat 買'],['Attar 香油','月光市集老店'],['披肩圍巾','真 pashmina 信譽店買'],['阿育吠陀日用品','草本皂油乳霜輕便分送']]};
WX['德里']='20/8/2/0,24/10/2/0,30/15/1/0,36/21/1/0,40/26/2/0,39/29/8/0,35/27/18/0,34/26/16/0,34/24/8/0,33/20/2/0,28/14/1/0,23/9/2/0';
FEE['德里']=[[/^泰姬瑪哈陵/,'Klook 有賣德里出發泰姬瑪哈陵私人一日遊（含中文導遊選項），含票與兒童價以 Klook 頁面為準',KL18('德里','泰姬瑪哈陵一日遊'),'k'],
 [/^胡馬雍陵/,'Klook 有賣新舊德里包車導覽，價格以 Klook 頁面為準',KL18('德里','德里包車導覽'),'k']];
})();

/* ---------- 孟買 ---------- */
(()=>{const stays=[
 ST('colaba','Colaba／Fort 南孟買','$$$',3000,4500,7000,'步行到印度門、Taj 飯店、博物館、象島渡輪碼頭省通勤','吵擠人行道窄，中價飯店多無泳池，離機場最遠','第一次來住 2–3 晚、孩子較大'),
 ST('bandra','Bandra West／Khar','$$$',3200,4800,7500,'住宅區街道較寬咖啡廳海濱步道，飯店較有泳池連通房，離機場 30–45 分鐘','去 Colaba 尖峰 45–90 分鐘，景點集中一天跑','幼兒、住 4 晚以上首選'),
 ST('juhu','Juhu／Andheri','$$$',2800,4200,6800,'Juhu Beach 沙灘小吃攤家庭房多，離機場近','海水不適合游泳，海灘路夜間熱鬧','想看海、早班機短住'),
 ST('powai','Powai','$$',2400,3600,5800,'規劃區湖畔步道公園多房間大安靜，離機場 20–30 分鐘','幾乎去哪都要叫車，觀光氛圍弱','預算睡眠優先、去國家公園')];
const F=[
 D18('elephanta','象島','象島石窟渡輪半日',8,'cave',[['Elephanta Caves 象島石窟','印度門搭船約 1 小時，週二至日 09:00–17:00 週一休，外國人 ₹600 線上 ₹550、15 歲以下石窟免費，渡輪來回約 ₹260；約 120 階猴子搶食物，幼兒背巾，雨季船班可能停駛。','']]),
 D18('park','北邊','桑傑甘地國家公園＋石窟',8,'tree',[['Sanjay Gandhi National Park','市區內森林公園加佛教石窟，公園約 07:30–18:30 週一休，外國人約 ₹300，Kanheri 洞窟外國人 ₹300、15 歲以下免費（現場為準）；園區大不要同日硬塞。','']]),
 D18('zoo','Byculla','動物園企鵝館',7,'paw',[['Veermata Jijabai Bhosale Zoo','企鵝館亮點樹蔭草地野餐，約 09:30–17:30 週三休，票價待查現場。','']]),
 D18('aquarium','Marine Drive','水族館＋海灣大道',7,'fish',[['Taraporewala Aquarium','印度最老水族館規模小適合幼兒，10:00–20:00 週一休，成人 ₹60、12 歲以下 ₹30；接 Marine Drive 夕陽散步免費。','']]),
 D18('science','Worli','尼赫魯科學中心',7,'museum',[['Nehru Science Centre','互動科學展雨天酷熱備案，約 09:30–18:00，票價以官方為準。','']]),
 D18('kidzania','Ghatkopar','KidZania 室內職業體驗',7,'house',[['KidZania Mumbai','R City Mall 室內角色扮演適合學齡兒童避暑避雨，時間票價以官方為準。','']]),
 D18('beach','Juhu','Juhu 海灘夕陽小吃',7,'beach',[['Juhu Beach','玩沙看夕陽吃 chaat 小吃免費傍晚最熱鬧；不要下水游泳，小吃選現做熱食。','']]),
 D18('gateway','Colaba','印度門＋博物館',8,'landmark',[['Gateway of India 印度門','廣場全天免費安檢入場，清晨人少黃昏有氣氛，旁邊 Taj Mahal Palace。',''],['CSMVS 博物館','每日 10:15–18:00，外國成人 ₹700 含語音導覽、外國兒童 ₹200，停留 2–3 小時。','']])];
const A=[F[7],F[0],F[1],F[3],F[6],F[4],F[2],F[5]];
CT['孟買']=IN23({code:'BOM',air:'BOM',roma:'MUMBAI',tag:'印度門・象島石窟・Marine Drive・國家公園',bk:'孟買',roomF:.85,dayF:.8,car:0,mode:'transit',
 foodEg:'Vada Pav、Pav Bhaji、Irani Chai',
 peak:[['11-01','02-28','乾季最佳（11–2 月）']],
 pitfalls:[['季風季 6–9 月來','街道淹水火車航班延誤渡輪停駛，第一次帶小孩避開'],['Juhu 海灘下水','水流污染不要游泳，只玩沙看夕陽'],['深夜抵達硬進南孟買','預訂接送或先住機場 Bandra Juhu 第一晚'],['住 Navi Mumbai 省錢','通勤吃掉親子體力'],['Pani Puri 給幼兒','用水衛生風險高，幼兒跳過選現做熱食']],
 from:{TPE:{name:'桃園',lcc:0,fsc:24000,note:'台灣無直飛孟買，經香港曼谷新加坡河內轉機，順接約 10–11 小時；訂票看抵達不要半夜、轉機不要太短太長，不要只看最低價。'},
  TSA:{name:'松山',...NODIRECT(0,'孟買')},RMQ:{name:'台中',...NODIRECT(0,'孟買')},KHH:{name:'高雄',...NODIRECT(0,'孟買')}},
 arrive:'Metro Line 3 機場直達南孟買約 38–55 分鐘票價 ₹10–80，深夜行李多幼兒不首選；官方預付計程車到 Colaba 約 ₹650–1,000、到 Bandra 約 ₹350–600，深夜加約 25%。深夜抵達用官方預付或飯店接送，勿跟攬客司機議價',
 early:'起飛前 3 小時到機場，尖峰車程抓 2 小時到機場',
 firstFam:['放行李、海濱步道散步吃 Pav Bhaji','先到飯店放行李，傍晚 Bandstand 或 Marine Drive 散步，吃不辣 Pav Bhaji。'],
 firstAdult:['第一餐：Vada Pav＋Irani Chai','放好行李先吃孟買代表小吃，老伊朗咖啡館坐坐。'],
 lastFam:['最後採買：Colaba Causeway 織品涼鞋','印花棉織品圍巾、皮涼鞋議價買，定價店省時間。'],
 lastAdult:['最後採買：香料包＋Warli 畫','密封香料包注意檢疫，黃銅器銀飾 Colaba 買。'],
 rec:fam=>fam?'bandra':'colaba',stays,
 bases:{colaba:'Colaba Mumbai',bandra:'Bandra West Mumbai',juhu:'Juhu Mumbai',powai:'Powai Mumbai'},
 dest:{elephanta:'Elephanta Caves',park:'Sanjay Gandhi National Park',zoo:'Byculla Zoo Mumbai',aquarium:'Taraporewala Aquarium',science:'Nehru Science Centre',kidzania:'KidZania Mumbai',beach:'Juhu Beach',gateway:'Gateway of India'},
 route:RT18(stays,'一天一個主景點，南孟買景點集中一天跑完；象島排天氣穩的一天避週一。'),
 pool:{family:F,adult:A}});
CITY_ORDER.push('孟買');CITY_COLOR['孟買']='#315C7A';APN.BOM='孟買';
WISH['孟買']=[['elephanta','象島石窟','elephanta','elephanta'],['park','國家公園','park','park'],['zoo','動物園','zoo','zoo'],['aquarium','水族館','aquarium','aquarium'],['science','科學中心','science','science'],['kidzania','KidZania','kidzania','kidzania'],['beach','Juhu 海灘','beach','beach'],['gateway','印度門博物館','gateway','gateway']];
PRESETS['孟買']=[['first','親子 4 天',['gateway','aquarium','beach','zoo']],['food','大人 4 天',['gateway','elephanta','park','beach']]];
EATBUY['孟買']={eat:[['Vada Pav','香辣馬鈴薯炸餅夾軟麵包，約 ₹15–40'],['Pav Bhaji','奶油蔬菜泥配烤麵包'],['Chaat 小吃','海灘夕陽小吃，Pani Puri 幼兒跳過'],['Bun Maska＋Irani Chai','老伊朗咖啡館早餐'],['Bombay Sandwich、Frankie 捲餅','孩子避重辣生洋蔥'],['海鮮與 Kebab','成人夜間烤肉街']],buy:[['香料與 Masala 包','密封包裝注意檢疫'],['Kolhapuri 皮涼鞋','手工皮革約 ₹800–2,500'],['印花棉織品圍巾','定價店省議價時間'],['Warli 畫、黃銅器',''],['Paithani 絲織品','']]};
WX['孟買']='32/19/0/0,33/21/0/0,34/23/0/0,34/26/1/0,34/28/4/0,32/27/18/0,30/26/24/0,30/26/20/0,31/26/12/0,34/25/3/0,34/22/1/0,33/20/0/0';
FEE['孟買']=[[/^Elephanta Caves/,'Klook 有賣象島石窟半日遊含渡輪，價格與兒童價以 Klook 頁面為準',KL18('孟買','象島石窟'),'k'],
 [/^Gateway of India/,'Klook 有賣孟買冷氣車包車全日／半日導覽，價格以 Klook 頁面為準',KL18('孟買','孟買包車導覽'),'k']];
})();

try{CITIES.forEach(g=>g.list.forEach(x=>{if(['暹粒','金邊','萬象','龍坡邦','仰光','加德滿都','德里','孟買'].includes(x[0]))x[1]=1}))}catch(e){}
