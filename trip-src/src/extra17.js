/* ===== 2026-12-11 亞洲城市批次（阿康定：非中國先做；中國最後 香港→北上深廣雲南，只做這些）
   第一批曼谷/濟州島/峴港/富國島/新加坡 逐城實查完成才翻 ok=1；其餘先列「即將開航」不假裝能排。 */
(()=>{const BATCH=[
 ['泰國',[['曼谷',0],['清邁',0],['普吉島',0]]],
 ['韓國',[['濟州島',0],['大邱',0],['清州',0]]],
 ['越南',[['峴港',0],['富國島',0],['胡志明市',0],['河內',0],['芽莊',0]]],
 ['新加坡',[['新加坡',0]]],
 ['馬來西亞',[['吉隆坡',0],['檳城',0],['亞庇',0]]],
 ['印尼',[['峇里島',0]]],
 ['日本',[['仙台',0],['函館',0],['高松',0],['岡山',0],['鹿兒島',0],['青森',0],['廣島',0],['松山（愛媛）',0],['富山',0],['小松',0],['秋田',0],['花卷',0],['神戶',0],['石垣島',0],['宮古島',0],['佐賀',0],['大分',0],['宮崎',0],['高知',0],['福島',0]]],
 ['菲律賓',[['宿霧',0],['馬尼拉',0],['長灘島',0]]],
 ['柬埔寨',[['暹粒',0],['金邊',0]]],
 ['寮國',[['萬象',0],['龍坡邦',0]]],
 ['其他亞洲',[['仰光',0],['加德滿都',0],['德里',0],['孟買',0],['馬爾地夫',0],['可倫坡',0],['烏蘭巴托',0],['阿拉木圖',0],['杜拜',0],['阿布達比',0],['伊斯坦堡',0],['關島',0],['帛琉',0]]],
 ['香港・中國（最後）',[['香港',0],['北京',0],['上海',0],['深圳',0],['廣州',0],['雲南',0]]]];
 for(const [c,list] of BATCH){let g=CITIES.find(x=>x.c===c);if(!g){g={c,list:[]};CITIES.push(g)}
  for(const [n,ok] of list)if(!g.list.some(x=>x[0]===n))g.list.push([n,ok]);}
 Object.assign(ROMA,{曼谷:'BANGKOK',清邁:'CHIANG MAI',普吉島:'PHUKET',濟州島:'JEJU',大邱:'DAEGU',清州:'CHEONGJU',峴港:'DA NANG',富國島:'PHU QUOC',胡志明市:'HO CHI MINH',河內:'HANOI',芽莊:'NHA TRANG',新加坡:'SINGAPORE',吉隆坡:'KUALA LUMPUR',檳城:'PENANG',亞庇:'KOTA KINABALU',峇里島:'BALI',仙台:'SENDAI',函館:'HAKODATE',高松:'TAKAMATSU',岡山:'OKAYAMA',鹿兒島:'KAGOSHIMA',青森:'AOMORI',廣島:'HIROSHIMA','松山（愛媛）':'MATSUYAMA',富山:'TOYAMA',小松:'KOMATSU',秋田:'AKITA',花卷:'HANAMAKI',宿霧:'CEBU',馬尼拉:'MANILA',暹粒:'SIEM REAP',金邊:'PHNOM PENH',萬象:'VIENTIANE',龍坡邦:'LUANG PRABANG',仰光:'YANGON',加德滿都:'KATHMANDU',德里:'DELHI',孟買:'MUMBAI',馬爾地夫:'MALDIVES',可倫坡:'COLOMBO',烏蘭巴托:'ULAANBAATAR',阿拉木圖:'ALMATY',杜拜:'DUBAI',阿布達比:'ABU DHABI',伊斯坦堡:'ISTANBUL',關島:'GUAM',帛琉:'PALAU',香港:'HONG KONG',北京:'BEIJING',上海:'SHANGHAI',深圳:'SHENZHEN',廣州:'GUANGZHOU',雲南:'YUNNAN',神戶:'KOBE',石垣島:'ISHIGAKI',宮古島:'MIYAKO',佐賀:'SAGA',大分:'OITA',宮崎:'MIYAZAKI',高知:'KOCHI',福島:'FUKUSHIMA',長灘島:'BORACAY'});
})();
