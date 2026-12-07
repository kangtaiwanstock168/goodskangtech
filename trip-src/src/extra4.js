/* ===== 福岡＋熊本一起玩（2026-12）：熊本城、阿蘇、黑川溫泉、熊本市區；熊本機場 KMJ 也能選；熊本那幾天改住熊本 ===== */
const KS=['kumamoto','aso','kumamon'];   /* 黑川溫泉從福岡有直達巴士，不算熊本那一側 */
(()=>{const F=CT['福岡'];if(!F)return;
 F.tag='太宰府・屋台・由布院＋熊本城・阿蘇';
 F.ports={KMJ:{arrive:'熊本機場搭機場利木津巴士到通町筋（熊本城旁）約 50 分鐘、到熊本站約 60 分鐘',early:'熊本機場只有巴士（市區過去 50～60 分鐘），起飛前 3 小時從熊本市區出發',min:50}};
 F.stays.push(ST('kumamoto','熊本市區','$',1400,1800,2000,'熊本城、下通商店街走路就到；去阿蘇、黑川溫泉從這裡出發最近，機場巴士直達','離福岡市區要搭新幹線 35 分鐘，福岡的景點不適合從這裡每天來回','熊本・阿蘇那幾天'));
 F.bases.kumamoto='熊本 通町筋';
 for(const [id,r] of Object.entries(F.route))if(!KS.includes(id)&&r.hakata&&!r.kumamoto)r.kumamoto='先搭九州新幹線到博多（約 35 分鐘），再接：'+r.hakata;
 Object.assign(F.route,{
  kumamoto:{...(F.route.kumamoto||{}),kumamoto:'路面電車到「熊本城・市役所前」，約 10 分鐘；住通町筋走路就到'},
  kumamon:{hakata:'九州新幹線到熊本約 35 分鐘，轉路面電車到通町筋約 15 分鐘',tenjin:'地鐵到博多轉九州新幹線到熊本，再轉路面電車，約 70 分鐘',nakasu:'地鐵到博多轉九州新幹線到熊本，再轉路面電車，約 65 分鐘',kumamoto:'走路或搭路面電車，約 10 分鐘'},
  aso:{hakata:'九州新幹線到熊本約 35 分鐘，轉 JR 豐肥本線特急到阿蘇站約 75 分鐘，再轉巴士上山約 35 分鐘',tenjin:'地鐵到博多，之後同上，全程約 160 分鐘',nakasu:'地鐵到博多，之後同上，全程約 155 分鐘',kumamoto:'JR 豐肥本線特急到阿蘇站約 75 分鐘，轉產交巴士「阿蘇火口線」上山約 35 分鐘',tip:'火車和上山的巴士班次都不多，出發前先查好接得上的那一班；人多的話租車或參加一日團比較省時間。'},
  kurokawa:{hakata:'博多巴士總站搭高速巴士直達黑川溫泉，約 160 分鐘',tenjin:'西鐵天神高速巴士總站搭高速巴士直達黑川溫泉，約 180 分鐘',nakasu:'走到天神或博多搭高速巴士直達黑川溫泉，約 175 分鐘',kumamoto:'熊本站或櫻町巴士總站搭九州橫斷巴士，約 180 分鐘',tip:'巴士全部是預約制的指定席，一天只有幾班，去回程都要先訂。'}});
 Object.assign(F.dest,{aso:'草千里ヶ浜',kurokawa:'黒川温泉',kumamon:'くまモンスクエア'});
 const ASO={id:'aso',area:'阿蘇',name:'阿蘇火山一日（草千里＋中岳火口）',sc:'fuji',ic:'tree',t:['08:00','10:30','12:30','14:00','傍晚'],spots:[
   ['搭 JR 特急到阿蘇站','從熊本搭豐肥本線的特急列車，沿途會經過一段倒著開上山的「之字形」鐵道。到阿蘇站後在站前轉往火山的巴士。','火車一天只有幾班，錯過要等很久，訂好去回程的班次再出門。'],
   ['草千里ヶ浜','火山口旁邊一大片草原，中間有雨水積成的池塘，天氣好會有馬在吃草，可以付費騎馬繞一小圈。','山上風大、比市區冷很多，夏天也帶一件外套。'],
   ['午餐：赤牛丼','阿蘇放牧的褐色和牛，瘦肉多、烤到半熟切片鋪在飯上，是這裡的招牌。山上的餐廳和阿蘇站周邊都吃得到。',''],
   ['阿蘇中岳火口','世界少數可以走到邊上往下看的活火山口，看得到冒著白煙的翡翠色火口湖。從草千里再搭巴士或走路上去。','火山氣體濃度高或火山活動升級時會臨時封閉，當天早上先看「阿蘇火山火口規制情報」官網；有氣喘、心臟病的人不能上去。'],
   ['阿蘇神社＋門前町','回程到宮地站下車，神社前的商店街每家店門口都有湧泉水可以喝，邊走邊吃馬肉可樂餅、泡芙。','末班回熊本的火車很早，逛之前先看時刻表。']]};
 const KUR={id:'kurokawa',area:'黑川溫泉',name:'黑川溫泉泡湯一日',sc:'onsen',ic:'tree',t:['09:30','12:30','13:30','15:00'],spots:[
   ['搭高速巴士上山','福岡的博多、天神、福岡機場國際線都能上車，直達黑川溫泉。全車指定席，沒訂位不能搭。','當天來回的話，照巴士時間在溫泉街只能待 2～4 小時；時間夠的話住一晚最舒服。'],
   ['溫泉街散步＋午餐','山谷裡一條小溪兩旁二十幾間旅館，全部是黑色木造建築，沒有霓虹招牌。中午在溫泉街吃蕎麥麵、地雞料理或馬肉。',''],
   ['買入湯手形泡露天溫泉','在溫泉街的「風之舍」旅館公會買一塊木牌，可以從參加的旅館裡挑三間泡露天溫泉；每間風格不同，有洞窟、有溪邊、有混浴。','毛巾要自己帶或現場買；有刺青的人先問旅館能不能進。'],
   ['搭巴士下山','回程巴士班次很少，錯過就回不去，泡最後一間前先確認時間。','']]};
 const KMN={id:'kumamon',area:'熊本市區',name:'熊本市區：水前寺成趣園＋熊本熊廣場',sc:'asakusa',ic:'bag',t:['09:30','11:30','13:00','15:00','晚上'],spots:[
   ['水前寺成趣園','江戶時代熊本藩主蓋的庭園，用假山和水池把東海道的風景縮小重現，中間那座小山是富士山。搭路面電車到「水前寺公園」站。','湧泉水很清，冬天早上水面會起霧。'],
   ['熊本熊廣場','在鶴屋百貨東館，是熊本熊「部長」的辦公室，賣周邊商品；部長本人只在公告的時段出現。','部長的上班時間每個月不一樣，去之前看熊本熊廣場官網的行程表。'],
   ['午餐：熊本拉麵','豚骨湯頭加焦蒜油，味道比博多拉麵濃、麵條比較粗。市區有好幾家老店。',''],
   ['上通、下通商店街','熊本最熱鬧的兩條有屋頂商店街，藥妝、百貨、伴手禮都在這；走到底就是熊本城。',''],
   ['晚餐：馬肉料理','熊本的名物是生馬肉片（馬刺し），沾甜醬油配薑泥吃；不敢吃生的可以點馬肉燒烤或馬肉可樂餅。','']]};
 for(const g of ['family','adult'])for(const d of [ASO,KUR,KMN])if(!F.pool[g].some(p=>p.id===d.id))F.pool[g].push(d);
 const W=WISH['福岡'];for(const w of [['aso','阿蘇火山・草千里','aso','aso'],['kurokawa','黑川溫泉','kurokawa','kurokawa'],['kumamon','熊本市區・熊本熊廣場','kumamon','kumamon']])if(!W.some(x=>x[0]===w[0]))W.splice(W.findIndex(x=>x[0]==='kumamoto')+1,0,w);
 const pr=PRESETS['福岡'];if(pr&&!pr.some(x=>x[0]==='kuma'))pr.push(['kuma','福岡＋熊本',['dazaifu','canal','kumamoto','aso','kumamon','kurokawa']]);
 const E=EATBUY['福岡'];if(E){E.eat.push(['黑亭拉麵','kumamon','熊本拉麵老店，焦蒜油很香'],['桂花拉麵 本店','kumamon','熊本拉麵代表，東京也有分店'],['菅乃屋 馬肉料理','kumamon','馬刺し、馬肉燒烤'],['蜂樂饅頭','kumamon','上通商店街的紅豆餅，冬天排隊'],['赤牛丼','aso','阿蘇的招牌，名店中午要排很久'],['阿蘇門前町 馬肉可樂餅','aso','阿蘇神社前邊走邊吃']);E.buy.push(['熊本熊周邊','kumamon','熊本熊廣場、鶴屋百貨'],['譽之陣太鼓','kumamon','熊本代表伴手禮，紅豆麻糬'],['辛子蓮根','kumamon','蓮藕塞黃芥末，下酒']);}
 Object.assign(WKI,{'福岡|aso':'j:草千里ヶ浜','福岡|kurokawa':'j:黒川温泉','福岡|kumamon':'j:水前寺成趣園','福岡|kumamoto*':'j:熊本市','S|搭 JR 特急到阿蘇站':'j:阿蘇駅','S|草千里ヶ浜':'j:草千里ヶ浜','S|午餐：赤牛丼':'j:あか牛','S|阿蘇中岳火口':'j:阿蘇山','S|阿蘇神社＋門前町':'j:阿蘇神社','S|溫泉街散步＋午餐':'j:黒川温泉','S|水前寺成趣園':'j:水前寺成趣園','S|午餐：熊本拉麵':'j:熊本ラーメン','S|上通、下通商店街':'j:下通','S|晚餐：馬肉料理':'j:馬刺し'});
 APN.KMJ='熊本';
 HP['福岡'].kumamoto=[[1010,1262,1443],[1082,1262,1607]];   /* Booking 2027/1/13 實查 */
})();
/* 熊本那一側的天數 ≥2，就把那幾天改住熊本 */
function ksDays(){return S.city==='福岡'&&plan&&plan.days?plan.days.map((d,i)=>d.p&&KS.includes(d.p.id)?i:-1).filter(i=>i>=0):[]}
function mainBase(){return S.stay&&STAYS.some(x=>x.id===S.stay)?S.stay:recStay()}
function splitOn(){try{return ksDays().length>=2&&mainBase()!=='kumamoto'}catch(e){return false}}
function dayBase(i){const b=baseOf();if(S.city!=='福岡'||!plan)return b;const d=plan.days[i];if(splitOn()){if(d&&d.p)return KS.includes(d.p.id)?'kumamoto':b;const k=ksDays(),n=plan.days.length;if(i===n-1&&k.includes(n-2)&&S.fb&&S.fb[2]==='KMJ')return 'kumamoto'}return b}
function arrOf(c){const p=S.fo&&c.ports&&c.ports[S.fo[4]],b=S.city==='福岡'?dayBase(1)==='kumamoto'&&ksDays()[0]===1?'kumamoto':baseOf():'';if(p)return p.arrive+(b&&b!=='kumamoto'?'；住福岡的話，再從熊本站搭九州新幹線約 35 分鐘到博多':'');return c.arrive+(b==='kumamoto'?'；要直接去熊本的話，到博多站轉九州新幹線約 35 分鐘':'')}
function earlyOf(c){const p=S.fb&&c.ports&&c.ports[S.fb[2]];if(p)return p.early+(S.city==='福岡'&&plan&&dayBase(plan.days.length-1)!=='kumamoto'?'；人在福岡的話還要先搭新幹線到熊本，回程建議改選福岡機場起飛':'');return c.early}
function splitNote(){if(!splitOn())return'';const k=ksDays(),m=STAYS.find(x=>x.id===mainBase()),ku=STAYS.find(x=>x.id==='kumamoto'),p=stayP(ku),n=k.length,first=k[0],cont=k.every((v,i)=>i===0||v===k[i-1]+1);
  const out=S.fb&&S.fb[2]==='KMJ';
  return `<div class="why" style="margin:0 0 12px"><b>這趟有 ${n} 天在熊本那一側（${k.map(i=>'Day '+(i+1)).join('、')}）</b><ul><li>福岡到熊本搭九州新幹線約 35 分鐘，但阿蘇要從熊本出發才順，每天從福岡來回太累。</li><li>建議分兩段住：前面住<b>${esc(m.name)}</b>，Day ${first} 玩完${cont?'':'（熊本那幾天排在一起）'}搭新幹線到<b>熊本市區住 ${Math.min(S.days-1,out?n+1:n)} 晚</b>（前一晚就先過去，隔天一早直接開始玩）；行程裡這幾天的「怎麼去」已經改成從熊本出發。</li><li>熊本市區${p.lab}一晚大約 NT$ ${p.lo.toLocaleString()}～${p.hi.toLocaleString()}，通常比博多便宜。</li><li>${out?'你的回程是熊本機場起飛，最後一天從熊本市區搭機場巴士就好，不用折回福岡。':'回程想省掉折回福岡，可以到下面「機票時間」把回程換成<b>熊本起飛</b>的班機（有飛的日子才會列出來）。'}</li></ul></div>`}
