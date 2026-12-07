/* 交通：從住宿據點到各區（大約時間，實際以 Google 地圖為準） */
let BASES={ueno:'上野站',nippori:'日暮里站',asakusa:'淺草站',kinshicho:'錦糸町站',tokyo:'東京站',shinjuku:'新宿站',ikebukuro:'池袋站',hama:'濱松町站',maihama:'舞濱站'};
/* 住宿區域：優點、注意、房價（相對）、適合誰 */
let STAYS=[
 {id:'ueno',name:'上野',price:'$$',lo:5100,hi:8300,med:6900,good:'成田搭 Skyliner 直達；動物園、公園、博物館走路就到；阿美橫町吃買方便',bad:'車站周邊人多、晚上比較吵',fit:'親子、成田進出'},
 {id:'nippori',name:'日暮里',price:'$',lo:4700,hi:6500,med:5700,good:'Skyliner 從成田過來的第一站、約 40 分鐘；房價比上野便宜一點，旁邊有谷中銀座老街',bad:'晚上店比較少',fit:'省預算、成田進出'},
 {id:'asakusa',name:'淺草',price:'$',lo:4700,hi:7100,med:5100,good:'下町氣氛、晚上安靜；都營淺草線有部分班次直通成田、羽田',bad:'去新宿、澀谷比較遠',fit:'第一次來、喜歡老街'},
 {id:'kinshicho',name:'錦糸町',price:'$',lo:2900,hi:7900,med:4300,good:'阿卡將、西松屋、大型商場都在站邊，奶粉尿布好補；晴空塔就在旁邊，房價親民',bad:'離西邊的新宿、澀谷遠',fit:'帶嬰幼兒、省預算'},
 {id:'tokyo',name:'東京車站・銀座',price:'$$$',lo:8700,hi:0,med:9900,good:'京葉線直達迪士尼大約 15 分鐘；新幹線、機場巴士都在這裡',bad:'房價最高；東京站很大，轉京葉線要走很久',fit:'要去迪士尼、要搭新幹線'},
 {id:'shinjuku',name:'新宿',price:'$$',lo:4700,hi:11300,med:7400,good:'交通樞紐，往箱根、河口湖也從這裡出發；吃逛最多、夜生活熱鬧',bad:'車站像迷宮；歌舞伎町一帶晚上不適合帶小孩',fit:'獨旅、朋友出遊'},
 {id:'ikebukuro',name:'池袋',price:'$',lo:2500,hi:7300,med:4700,good:'很多路線交會；陽光城水族館、寶可夢中心都在；房價比新宿、澀谷親民',bad:'東口西口容易搞混',fit:'第一次來、親子'},
 {id:'hama',name:'濱松町・品川',price:'$$',lo:6300,hi:9500,med:7500,good:'羽田最近：單軌電車或京急十幾分鐘；品川有新幹線',bad:'晚上比較商業區、安靜',fit:'羽田進出'},
 {id:'maihama',name:'舞濱（迪士尼周邊）',price:'$$',lo:5500,hi:7600,med:5800,good:'迪士尼玩兩天最省力，回飯店午休超方便',bad:'去市區要 30 分鐘以上；迪士尼官方飯店不在訂房網站上，要到官網訂、價格更高',fit:'樂園排兩天以上'}
];
let RKEY={ueno:'ueno',nippori:'ueno',asakusa:'asakusa',kinshicho:'kinshicho',maihama:'maihama',shinjuku:'shinjuku',hama:'hama',tokyo:'tokyo',ikebukuro:'ikebukuro'};
let DEST={disney:'舞濱站',disneysea:'東京迪士尼海洋站',ueno:'上野動物園',asakusa:'淺草寺',odaiba:'teamLab Planets TOKYO',ikebukuro:'池袋 陽光城',kichijoji:'吉祥寺站',shinjuku:'新宿御苑',puroland:'三麗鷗彩虹樂園',railway:'鐵道博物館 大宮',shibuya:'明治神宮',akiba:'秋葉原站',ginza:'築地場外市場',kamakura:'大船站'};
let ROUTE={
 disney:{asakusa:'都營淺草線到日本橋，轉地鐵東西線到茅場町、走到八丁堀轉 JR 京葉線到舞濱，約 45 分鐘',kinshicho:'JR 總武線快速到東京站，轉 JR 京葉線到舞濱，約 40 分鐘（也可以搭總武線到西船橋轉武藏野線，不用走東京站的長通道）',maihama:'從飯店走路，或搭迪士尼度假區線到東京迪士尼樂園站',tokyo:'JR 京葉線直達舞濱，約 15 分鐘',ikebukuro:'地鐵丸之內線到東京站，轉 JR 京葉線到舞濱，約 45 分鐘',ueno:'JR 山手線或京濱東北線到東京站，轉 JR 京葉線到舞濱，約 35 分鐘',shinjuku:'JR 中央線快速到東京站，轉 JR 京葉線到舞濱，約 40 分鐘',hama:'JR 山手線到東京站，轉 JR 京葉線到舞濱，約 30 分鐘',tip:'東京站轉京葉線要在站內走 10 分鐘以上，帶小孩再多抓一點時間。'},
 disneysea:{asakusa:'都營淺草線到日本橋，轉東西線到茅場町、走到八丁堀轉京葉線到舞濱，再轉迪士尼度假區線，約 55 分鐘',kinshicho:'JR 總武線快速到東京站轉京葉線到舞濱，再轉迪士尼度假區線到海洋站，約 50 分鐘',maihama:'迪士尼度假區線兩站，或沿著園區外走約 20 分鐘',tokyo:'JR 京葉線到舞濱，轉迪士尼度假區線到海洋站，約 25 分鐘',ikebukuro:'丸之內線到東京站轉京葉線到舞濱，再轉迪士尼度假區線，約 55 分鐘',ueno:'JR 到東京站轉京葉線到舞濱，再轉迪士尼度假區線到海洋站，約 45 分鐘',shinjuku:'JR 中央線快速到東京站轉京葉線到舞濱，再轉迪士尼度假區線，約 50 分鐘',hama:'JR 到東京站轉京葉線到舞濱，再轉迪士尼度假區線，約 40 分鐘',tip:'東京站轉京葉線的通道很長；度假區線要另外買票，交通卡可以刷。'},
 ueno:{asakusa:'地鐵銀座線到上野，約 5 分鐘',kinshicho:'JR 總武線到秋葉原，轉山手線或京濱東北線到上野，約 20 分鐘',maihama:'JR 京葉線到東京站，轉山手線或京濱東北線到上野，約 35 分鐘',tokyo:'JR 山手線或京濱東北線到上野，約 8 分鐘',ikebukuro:'JR 山手線到上野，約 20 分鐘',ueno:'住上野就走路過去',shinjuku:'JR 山手線到上野，約 25 分鐘',hama:'JR 山手線或京濱東北線到上野，約 15 分鐘'},
 asakusa:{asakusa:'住淺草就走路過去',kinshicho:'地鐵半藏門線到押上，轉都營淺草線到淺草，約 15 分鐘',maihama:'JR 京葉線到八丁堀，轉日比谷線到人形町，再轉都營淺草線到淺草，約 45 分鐘',tokyo:'JR 到神田，轉地鐵銀座線到淺草，約 20 分鐘',ikebukuro:'JR 山手線到上野，轉地鐵銀座線到淺草，約 30 分鐘',ueno:'地鐵銀座線上野到淺草，約 5 分鐘',shinjuku:'JR 中央線到神田，轉地鐵銀座線到淺草，約 30 分鐘',hama:'走到大門站，搭都營淺草線直達淺草，約 20 分鐘'},
 odaiba:{asakusa:'都營淺草線到新橋，轉百合海鷗號到新豐洲（沿途經過台場），約 40 分鐘',kinshicho:'地鐵半藏門線到永田町，轉有樂町線到豐洲，約 40 分鐘',maihama:'JR 京葉線到新木場，轉地鐵有樂町線到豐洲，約 20 分鐘',tokyo:'JR 到有樂町，轉地鐵有樂町線到豐洲，約 20 分鐘',ikebukuro:'地鐵有樂町線直達豐洲，約 30 分鐘',ueno:'JR 山手線到有樂町，轉地鐵有樂町線到豐洲，約 30 分鐘',shinjuku:'JR 中央・總武線到市谷，轉地鐵有樂町線到豐洲，約 35 分鐘',hama:'JR 到新橋，轉百合海鷗號到豐洲（沿途經過台場），約 35 分鐘'},
 ikebukuro:{asakusa:'地鐵銀座線到上野，轉 JR 山手線到池袋，約 30 分鐘',kinshicho:'JR 總武線到御茶之水，轉地鐵丸之內線直達池袋，約 35 分鐘',maihama:'JR 京葉線到東京站，轉地鐵丸之內線到池袋，約 50 分鐘',tokyo:'地鐵丸之內線直達池袋，約 20 分鐘',ikebukuro:'住池袋就走路過去',ueno:'JR 山手線到池袋，約 20 分鐘',shinjuku:'JR 山手線或埼京線到池袋，約 7 分鐘',hama:'JR 山手線到池袋，約 35 分鐘'},
 kichijoji:{asakusa:'地鐵銀座線到神田，轉 JR 中央線快速到吉祥寺，約 45 分鐘',kinshicho:'JR 中央・總武線（各站停車）直達吉祥寺，不用轉車，約 50 分鐘',maihama:'JR 京葉線到東京站，轉中央線快速到吉祥寺，約 55 分鐘',tokyo:'JR 中央線快速直達吉祥寺，約 30 分鐘',ikebukuro:'JR 山手線到新宿，轉 JR 中央線快速到吉祥寺，約 30 分鐘',ueno:'JR 到神田，轉 JR 中央線快速到吉祥寺，約 40 分鐘',shinjuku:'JR 中央線快速到吉祥寺，約 15 分鐘',hama:'JR 到東京站，轉 JR 中央線快速到吉祥寺，約 40 分鐘'},
 shinjuku:{asakusa:'地鐵銀座線到赤坂見附，轉丸之內線到新宿御苑前，約 35 分鐘',kinshicho:'JR 中央・總武線（各站停車）直達千駄谷，出站就是新宿御苑千駄谷門，約 30 分鐘',maihama:'JR 京葉線到東京站，轉中央線快速到新宿，再走到御苑，約 45 分鐘',tokyo:'JR 中央線快速到新宿，約 15 分鐘',ikebukuro:'JR 山手線或埼京線到新宿，約 7 分鐘',ueno:'JR 山手線到新宿，約 25 分鐘',shinjuku:'住新宿就走路過去',hama:'JR 山手線到新宿，約 25 分鐘'},
 puroland:{asakusa:'銀座線到神田，轉 JR 中央線快速到新宿，再轉京王線到京王多摩中心，約 75 分鐘',kinshicho:'地鐵半藏門線到住吉，轉都營新宿線（部分班次直通京王線）到京王多摩中心，約 70 分鐘',maihama:'JR 京葉線到東京站，轉中央線快速到新宿，再轉京王線到京王多摩中心，約 90 分鐘',tokyo:'JR 中央線到新宿，轉京王線到京王多摩中心，約 60 分鐘',ikebukuro:'JR 到新宿，轉京王線到京王多摩中心，約 55 分鐘',ueno:'JR 山手線到新宿，轉京王線到京王多摩中心，約 70 分鐘',shinjuku:'京王線到京王多摩中心，約 40 分鐘',hama:'JR 山手線到新宿，轉京王線到京王多摩中心，約 65 分鐘'},
 railway:{asakusa:'地鐵銀座線到上野，轉 JR 京濱東北線或宇都宮線到大宮，再轉 New Shuttle 一站，約 50 分鐘',kinshicho:'JR 總武線到秋葉原，轉京濱東北線到大宮，再轉 New Shuttle 一站，約 65 分鐘',maihama:'JR 京葉線到東京站，轉上野東京線到大宮，再轉 New Shuttle 一站，約 70 分鐘',tokyo:'JR 上野東京線或京濱東北線到大宮，轉 New Shuttle 一站，約 45 分鐘',ikebukuro:'JR 埼京線或湘南新宿線到大宮，轉 New Shuttle 一站，約 35 分鐘',ueno:'JR 京濱東北線或宇都宮線到大宮，轉 New Shuttle 一站到鐵道博物館，約 40 分鐘',shinjuku:'JR 埼京線或湘南新宿線到大宮，轉 New Shuttle 一站，約 40 分鐘',hama:'JR 京濱東北線直達大宮，轉 New Shuttle 一站，約 60 分鐘'},
 shibuya:{asakusa:'地鐵銀座線到表參道，轉千代田線一站到明治神宮前（原宿），約 35 分鐘',kinshicho:'地鐵半藏門線直達表參道，轉千代田線一站到明治神宮前（原宿），約 35 分鐘',maihama:'JR 京葉線到東京站，轉山手線到原宿，約 50 分鐘',tokyo:'JR 山手線到原宿，約 30 分鐘',ikebukuro:'JR 山手線到原宿，約 13 分鐘',ueno:'地鐵銀座線直達澀谷（去明治神宮在原宿站下），約 30 分鐘',shinjuku:'JR 山手線到原宿，約 5 分鐘',hama:'JR 山手線到原宿，約 25 分鐘'},
 akiba:{asakusa:'地鐵銀座線到末廣町，走 5 分鐘到秋葉原電器街，約 15 分鐘',kinshicho:'JR 總武線直達秋葉原，約 7 分鐘',maihama:'JR 京葉線到東京站，轉山手線或京濱東北線到秋葉原，約 30 分鐘',tokyo:'JR 山手線或京濱東北線到秋葉原，約 5 分鐘',ikebukuro:'JR 山手線到秋葉原，約 22 分鐘',ueno:'JR 山手線一站就到秋葉原，約 3 分鐘',shinjuku:'JR 中央・總武線到秋葉原，約 20 分鐘',hama:'JR 山手線或京濱東北線到秋葉原，約 10 分鐘'},
 ginza:{asakusa:'都營淺草線到東銀座，轉日比谷線一站到築地，約 20 分鐘',kinshicho:'JR 總武線到秋葉原，轉日比谷線直達築地，約 25 分鐘',maihama:'JR 京葉線到八丁堀，轉日比谷線到築地，約 25 分鐘',tokyo:'地鐵丸之內線到銀座，轉日比谷線到築地，約 15 分鐘',ikebukuro:'地鐵有樂町線到銀座一丁目，再走到築地，約 30 分鐘',ueno:'地鐵日比谷線直達築地，約 15 分鐘',shinjuku:'都營大江戶線到築地市場站，約 20 分鐘',hama:'走到大門站，都營大江戶線到築地市場站，約 5 分鐘'},
 kamakura:{asakusa:'都營淺草線到新橋，轉 JR 橫須賀線到大船，約 65 分鐘',kinshicho:'JR 總武線快速直通橫須賀線，直達大船不用轉車，約 65 分鐘',maihama:'JR 京葉線到東京站，轉橫須賀線到大船，約 80 分鐘',tokyo:'JR 東海道線到大船，約 45 分鐘',ikebukuro:'JR 湘南新宿線直達大船，約 55 分鐘',ueno:'JR 上野東京線（東海道線）到大船，約 60 分鐘',shinjuku:'JR 湘南新宿線到大船，約 50 分鐘',hama:'JR 到新橋，轉東海道線到大船，約 45 分鐘'}
};
/* 東京簡圖座標（示意，不是實際比例） */
let MAPPOS={ueno:[205,92],asakusa:[252,78],akiba:[244,116],ginza:[232,150],shinjuku:[118,120],shibuya:[124,160],ikebukuro:[140,74],odaiba:[222,190],disney:[290,168],disneysea:[300,186],kichijoji:[44,124],puroland:[26,200],railway:[150,22],kamakura:[92,232]};
let BASEPOS={ueno:[205,92],nippori:[196,76],asakusa:[252,78],kinshicho:[268,110],tokyo:[212,134],shinjuku:[118,120],ikebukuro:[140,74],hama:[182,170],maihama:[290,168]};
