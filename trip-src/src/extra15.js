/* ===== 2026-12-08 2.0 第二批 =====
   (8) 機票促銷快訊：雄獅 × 星宇（康寶 12/8 對過 TVBS、neww.tw、雄獅官網；Claude 12/8 02:50 再開雄獅官網核對）。
       兩種機制分開寫：買一送一（2 位成人同筆訂）≠ NT$2,888 含稅一口價。過了當天自動標「已結束」，最後一場過了整張卡不顯示。
   (9) 首頁範例行程（只用已查證的票價與 Google 地圖評論整理；文字框叫「AI 建議」並附免責）＋心得牆空狀態與投稿表單（只複製文字給阿康審，不公開顯示）。 */
const LION_URL='https://event.liontravel.com/zh-tw/starlux-airlines/activity';
/* R2-05：9 場全表（買一送一 5 場＋NT$2,888 一口價 4 場；來源 TVBS 食尚玩家 2026/12、neww.tw；2026/12/8 對過雄獅官網）
   2026-12-09 gate 修復：t_v2b 已同步為 9 場（舊版測試寫死 5 場，9 行時會 crash）；此行只改註解，不改行為。 */
const PROMO={checked:'2026/12/8',sessions:[
 {d:'2026-12-01',city:'熊本',t:'2888'},{d:'2026-12-02',city:'雪梨',t:'bogo'},{d:'2026-12-03',city:'香港',t:'2888'},
 {d:'2026-12-04',city:'曼谷',t:'bogo'},{d:'2026-12-07',city:'東京',t:'bogo'},{d:'2026-12-08',city:'宮古島',t:'2888'},
 {d:'2026-12-09',city:'釜山',t:'bogo'},{d:'2026-12-10',city:'吉隆坡',t:'2888'},{d:'2026-12-11',city:'洛杉磯',t:'bogo'}]};
const PROMO_T={bogo:{name:'買一送一',rule:'2 位成人同一筆訂單、只付 1 人的含稅票價；不適用「1 大＋1 小孩」或「1 大＋1 嬰兒」'},
 '2888':{name:'NT$2,888 含稅一口價',rule:'每人來回含稅 NT$2,888，沒有限 2 人同訂'}};
function nowTPE(){const d=new Date(Date.now()+8*3600e3);return{iso:d.toISOString().slice(0,10),hm:d.getUTCHours()*60+d.getUTCMinutes()}}
function promoState(s){const n=nowTPE();if(s.d<n.iso)return 'end';if(s.d===n.iso)return n.hm<600?'today':'live';return 'soon'}
function promoICS(s){const ymd=s.d.replace(/-/g,''),nm=PROMO_T[s.t].name;const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//goodskang.tw//trip//ZH','BEGIN:VEVENT',`UID:starlux-${ymd}-${s.t}@goodskang.tw`,`DTSTAMP:${ymd}T000000Z`,`DTSTART;TZID=Asia/Taipei:${ymd}T095000`,`DTEND;TZID=Asia/Taipei:${ymd}T101000`,`SUMMARY:星宇${s.city}${nm} 10:00 開搶（雄獅）`,`DESCRIPTION:雄獅限定，上午 10:00 開搶，數量有限、售完為止。${LION_URL}`,`URL:${LION_URL}`,'BEGIN:VALARM','TRIGGER:-PT10M','ACTION:DISPLAY','DESCRIPTION:星宇搶票快開始了','END:VALARM','END:VEVENT','END:VCALENDAR'];return 'data:text/calendar;charset=utf-8,'+encodeURIComponent(L.join('\r\n'))}
function promoGcal(s){const ymd=s.d.replace(/-/g,''),nm=PROMO_T[s.t].name;return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(`星宇${s.city}${nm} 10:00 開搶（雄獅）`)+`&dates=${ymd}T095000/${ymd}T101000&ctz=Asia/Taipei&details=`+encodeURIComponent('雄獅限定，上午 10:00 開搶，數量有限、售完為止。\n'+LION_URL)}
function promoCard(onlyCity,folded){try{const S2=PROMO.sessions;const last=S2[S2.length-1];if(promoState(last)==='end')return '';if(onlyCity&&!S2.some(s=>s.city===onlyCity&&promoState(s)!=='end'))return '';
 const wd=d=>'日一二三四五六'[new Date(d+'T00:00:00Z').getUTCDay()],md=d=>`${+d.slice(5,7)}/${+d.slice(8)}（${wd(d)}）`;
 const row=s=>{const st=promoState(s),T=PROMO_T[s.t];const tag=st==='end'?'<span class="pst end">已結束</span>':st==='today'?'<span class="pst now">今天 10:00 開搶</span>':st==='live'?'<span class="pst now">今天開搶中・售完為止</span>':'<span class="pst">10:00 開搶</span>';
  return `<li class="prow${st==='end'?' ended':''}${onlyCity&&s.city===onlyCity?' mine':''}"><div class="pmain"><b>${md(s.d)} ${esc(s.city)}</b><span class="pty ${s.t==='bogo'?'bogo':'fix'}">${T.name}</span>${tag}</div>${st==='end'?'':`<div class="pbtn"><a class="maplink" href="${promoGcal(s)}" target="_blank" rel="noopener">Google 日曆</a><a class="maplink" href="${promoICS(s)}" download="starlux-${s.d}.ics">下載提醒 .ics</a></div>`}</li>`};
 const left=S2.filter(x=>promoState(x)!=='end').length;const open=folded?`<details class="card promo pfold" id="promoCard"><summary><span><span class="pk">機票促銷快訊</span><b class="pfs">星宇 × 雄獅還有 ${left} 場，10:00 開搶</b></span><span class="fchev" aria-hidden="true"></span></summary>`:`<div class="card promo" id="promoCard">`;
 return `${open}<div class="phd">${folded?'':'<span class="pk">機票促銷快訊</span>'}<h2 class="sec" style="margin:6px 0 2px">星宇航空 × 雄獅：上午 10:00 開搶</h2><p class="note" style="margin:0">兩種不同的優惠，別搞混：<b>買一送一</b>要 2 位成人同一筆訂；<b>NT$2,888</b> 是每人來回含稅一口價。</p></div>
 <ul class="plist">${S2.filter(x=>onlyCity?x.city===onlyCity:true).map(row).join('')}</ul>
 <details class="fold"><summary><b>條件（一定要看）</b><span class="fchev" aria-hidden="true"></span></summary><ul class="pcond">
  <li><b>買一送一：</b>${PROMO_T.bogo.rule}；來回限星宇 N 艙或 Q 艙。</li>
  <li><b>NT$2,888 含稅一口價：</b>來回限星宇 N 艙或 Q 艙；沒有 2 位成人同筆訂的規定。</li>
  <li>兩種都只限雄獅官網和 App 搶；出發日 2026/12/8～2027/6/30（限淡季）；名額有限、付款完成先後算，售完為止。</li>
  <li>出發機場：桃園（多方來源皆標桃園出發；台中出發是否適用尚未查證）。</li>
  <li>不能用折扣碼，也不能和其他優惠併用；改票、退票要另付手續費。</li></ul></details>
 <a class="opt sm2 pgo" href="${LION_URL}" target="_blank" rel="noopener">到雄獅活動頁 ›</a>
 <p class="note" style="margin:8px 0 0">${PROMO.checked} 對過雄獅官網活動頁；開搶當天以雄獅頁面為準。這不是 Klook 或阿康的聯盟連結。</p>${folded?'</details>':'</div>'}`}catch(e){return ''}}
/* 促銷只在排好行程後的機票區出現（阿康 12/8：首頁第一屏要是選城市）：這趟城市有場次就整張展開放機票前面，其他城市收成一行放機票後面 */
{const _fc=flightCard;flightCard=function(){const h=_fc.apply(this,arguments);try{const mine=promoCard(S.city);return mine?mine+h:h+promoCard(null,true)}catch(e){return h}}}
/* (9) 首頁範例：只給沒排過行程的人看（按了會換成範例行程） */
const AI_NOTE='AI 建議：統計網路評價整理出來的建議，不是阿康親自去過的實測。';
function exampleCard(){try{if(localStorage.getItem('akangPlan'))return ''}catch(e){}
 try{const zoo=(FEE['東京']||[]).find(r=>/上野動物園/.test(String(r[0])));const vz=VOICE['東京|zoo'],va=VOICE['東京|asakusa'];if(!zoo||!vz||!va)return '';
 const v=(V,i)=>esc(V.v[i][1]);
 return `<div class="card exm" id="exampleCard"><span class="pk">10 秒看懂範例</span><h2 class="sec" style="margin:6px 0 2px">東京 5 天親子（2 大 2 小）的其中一天</h2><p class="note" style="margin:0 0 10px">上野動物園＋淺草寺。完整 5 天、總價、機票住宿都是 App 當場排的，按下面就看得到。</p>
 <div class="exs"><div><b>上午｜上野動物園</b><p class="note" style="margin:2px 0 0">門票：${esc(zoo[1])}</p><a class="maplink" href="${esc(zoo[2])}" target="_blank" rel="noopener">上野動物園官網 ›</a></div></div>
 <div class="exs"><div><b>下午｜淺草寺・雷門</b><p class="note" style="margin:2px 0 0">參拜免費；早上 8 點多到，仲見世的店大多還沒開。</p></div></div>
 <div class="aisug"><b class="ait">AI 建議</b><p>熊貓已經在 2026 年 1 月歸還中國，別為了熊貓去。建議平日一開門就進動物園：人少、動物剛好出來活動，逛 2～3 小時就夠；中午帶小孩回飯店午睡，下午再去淺草寺。週末、假日雷門很擠，想拍沒什麼人的雷門要一大早去，也有人說晚上 8 點後人比較少。</p><p class="aid">這是統計網路評價整理出來的建議，不是阿康親自去過的實測。依據：Google 地圖評論（上野動物園 2026/12/7 查看、淺草寺 2026/12/8 查看），評論是旅客個人經驗，以官方為準。</p></div>
 <button type="button" class="goInline" data-act="demo"><span>看完整 5 天範例行程</span></button><p class="note" style="margin:6px 0 0">範例用下個月 10～14 號、桃園出發、2 大人＋0–2 歲和 3–5 歲小孩排。</p></div>`}catch(e){return ''}}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-act="demo"]');if(!b)return;ev.stopImmediatePropagation();
 const d=nextM10();Object.assign(S,{city:'東京',who:'family',adults:2,kids:['baby','small'],kidAge:[],from:'TPE',date:d,ret:addDays(d,4),days:5,must:[],stay:null,fo:null,fb:null,style:null,port:'tbd',air:'auto'});
 try{useCity()}catch(e){}step=3;screen();const bb=document.querySelectorAll('[data-budget]')[1];if(bb)bb.click()},true);
/* (9) 心得牆：還沒有收錄 → 空狀態；投稿只把文字複製給阿康審，不公開 */
function wallCard(){const C2=(typeof CITY_ORDER!=='undefined'&&CITY_ORDER.length)?CITY_ORDER.slice():['東京','大阪','京都','福岡','熊本','沖繩','北海道','名古屋','首爾','釜山'];
 return `<div class="card wall" id="wallCard"><span class="pk">真實旅客心得牆</span><h2 class="sec" style="margin:6px 0 2px">還沒有收錄的心得</h2><p class="note" style="margin:0 0 10px">只收真的去過的人：要附 IG／Threads 帳號或真名、去的月份和城市、你的行程連結。阿康核對過才會放上來，不收匿名、不改寫成好評。</p>
 <details class="fold"><summary><b>我要投稿</b><span class="fchev" aria-hidden="true"></span></summary><form class="wform" data-wall="1" novalidate>
  <label>IG／Threads 帳號或真名<input name="who" maxlength="60" required placeholder="例：@your_ig"></label>
  <div class="w2"><label>去的月份<input name="mon" type="month" required></label><label>城市<select name="city" required>${C2.map(c=>`<option${c===S.city?' selected':''}>${c}</option>`).join('')}</select></label></div>
  <label>行程連結<input name="link" maxlength="400" required placeholder="https://goodskang.tw/trip/#t=…"></label>
  <label>心得（一兩句就好）<textarea name="txt" rows="3" maxlength="300" required placeholder="哪裡好用、哪裡要注意"></textarea></label>
  <p class="werr" role="alert" hidden></p>
  <button type="submit" class="goInline"><span>複製投稿內容</span></button>
  <p class="note" style="margin:6px 0 0">按下去會把內容複製起來，再貼到阿康的 LINE 社群給他審；這裡不會公開，也不會上傳。</p>
  <a class="opt sm2 wline" href="https://line.me/ti/g2/-pss-Qh7VBGsfn6_6CI6BK9xipk3wl8MPifxOQ" target="_blank" rel="noopener" hidden>打開 LINE 社群貼上 ›</a></form></details></div>`}
document.addEventListener('submit',ev=>{const f=ev.target.closest('[data-wall]');if(!f)return;ev.preventDefault();const g=n=>(f.elements[n]&&f.elements[n].value||'').trim(),er=f.querySelector('.werr');
 const miss=[['who','帳號或真名'],['mon','月份'],['city','城市'],['link','行程連結'],['txt','心得']].filter(([n])=>!g(n)).map(x=>x[1]);
 if(!miss.length&&!/^https?:\/\//.test(g('link')))miss.push('行程連結要是網址');
 if(miss.length){er.textContent='還少：'+miss.join('、');er.hidden=false;return}er.hidden=true;
 const txt=`【旅遊 App 心得投稿】\n帳號／名字：${g('who')}\n去的月份：${g('mon')}\n城市：${g('city')}\n行程連結：${g('link')}\n心得：${g('txt')}`;
 const done=()=>{const b=f.querySelector('button[type=submit] span');if(b)b.textContent='已複製，貼到 LINE 社群給阿康';const l=f.querySelector('.wline');if(l)l.hidden=false};
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,done);return}}catch(e){}done()});
