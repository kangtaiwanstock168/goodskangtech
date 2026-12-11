/* ===== 2026-12-08 2.0 第三批 =====
   ・淺草寺「去過的人怎麼說」改用 12/8 實際打開 Google 地圖評論核對過的內容（舊的那批沒寫查看日期，拿掉）。
   ・(5) 東京的「可以先在 Klook 買的」只留 Klook 現在有優惠（有零售價劃線、比零售價便宜）的票；迪士尼依阿康決定保留。價格是 12/8 開 Klook 頁面看到的。
   ・(10) 預算三檔：每檔列出機票＋住宿＋吃喝交通＋門票的分項（直接用 App 排出來的數字，不用 2.0 的數字）。 */
try{VOICE['東京|asakusa']={q:'淺草寺 雷門',foot:'2026/12/8 看 Google 地圖評論整理的；評論是旅客個人經驗，價格、時間以官方為準。',v:[
 ['g','週末、假日人潮很多，雷門前和仲見世都要用擠的；有人一早 7 點去還是很多人。'],
 ['g','早上 8 點多到，仲見世的店大多還沒開、人比較少，可以先拍照、參拜再逛。'],
 ['g','想拍完整的雷門要早點來；也有人說晚上 8 點後人比較少，但光線要調。'],
 ['g','抽籤投 100 日圓，凶籤不少，抽到可以綁在旁邊的架子上。']]}}catch(e){}
/* (5) 東京 Klook 有優惠的票（2026/12/8 實查） */
const KDEAL_DAY='2026/12/8';
const KDEAL={'東京':{
 '1410':{now:427,orig:475,txt:'Klook 賣 NT$427 起，零售價 NT$475'},
 '25300':{now:718,orig:781,txt:'Klook 賣 NT$718 起，零售價 NT$781'},
 '84374':{now:1245,orig:1357,txt:'Klook 賣 NT$1,245 起，零售價 NT$1,357'},
 '2276':{now:699,orig:1007,txt:'Klook 賣 NT$699 起，零售價 NT$1,007'},
 '695':{now:1816,orig:0,keep:1,txt:'Klook 賣 NT$1,816 起，依日期變動'}}};
try{const T12={'25300':'Klook 賣 NT$718 起（零售價 NT$781，2026/12/8 看到的價格）','20707':'Klook 賣 NT$699 起（2026/12/8 看到的價格）','84374':'Klook 賣 NT$1,245 起（零售價 NT$1,357，2026/12/8 看到的價格）','695':'東京迪士尼門票：Klook 賣 NT$1,816 起（2026/12/8 看到的價格，依日期變動）','70672':'Klook 賣 NT$551 起（2026/12/8 看到的價格）','2276':'三麗鷗彩虹樂園門票：Klook 賣 NT$699 起（零售價 NT$1,007，2026/12/8 看到的價格）','41352':'晴空塔展望台：Klook 賣 NT$370 起（2026/12/8 看到的價格）'};
 KL.forEach(x=>{const id=String(x[1]).split('-')[0];if(T12[id])x[2]=T12[id]});KAIR['東京'][2]='NT$427 起'}catch(e){}
const kidOfU=u=>(String(u).match(/activity\/(\d+)/)||[])[1];
{const _kr=klookRows;klookRows=function(){const r=_kr.apply(this,arguments);try{const D=KDEAL[S.city];if(!D)return r;return r.filter(x=>{const d=D[kidOfU(x.u)];if(!d)return false;x.txt=d.txt+'（'+KDEAL_DAY+' 看到的價格）';return true})}catch(e){return r}}}
{const _kl=klookList;klookList=function(){let h=_kl.apply(this,arguments);try{const D=KDEAL[S.city];if(!D||!h)return h;
 h=h.replace('照你排好的行程列的；先買通常比現場便宜、不用排售票口，價格以 Klook 當天顯示的為準。','照你排好的行程列的，只列 Klook 現在有優惠的票（'+KDEAL_DAY+' 查，有零售價劃線、比零售價便宜）；迪士尼不打折但要先買指定日期票，所以也列。價格以 Klook 當天顯示的為準。');
 const air=KAIR[S.city];if(air){const d=D[kidOfU(KACT(air[1]))];h=h.replace(`Klook 賣 ${air[2]}（2026/12/3 看到的價格）`,d?`${d.txt}（${KDEAL_DAY} 看到的價格）`:`Klook 賣 ${air[2]}`)}}catch(e){}return h}}
/* (10) 預算三檔分項 */
function tierBreak(t){try{const E=(window.__TE||{})[t];if(!E)return'';const m=v=>'NT$'+Math.round(v).toLocaleString();
 return `<small class="tbk">機票 ${m(E.f)}＋住宿 ${m(E.h)}＋吃喝交通 ${m(E.l)}${E.x?`＋門票 ${m(E.x)}`:''}＝${m(E.tot)}${E.p>1?`；${E.p} 人平均每人約 ${m(E.tot/E.p)}`:''}</small>`}catch(e){return''}}
/* Klook 雙12卡（2026-12-11 搬入 src，修正未證實21:00時段；12/13後自動下架） */
function klook1212Card(){try{if(TODAY>'2026-12-13')return '';const u=KAFF('https://www.klook.com/zh-TW/tetris/promo/tw_doubleday/?aid=146273','l');return `<div class="card promo" id="klook1212Card"><span class="pk">Klook 雙12</span><h2 class="sec" style="margin:6px 0 2px">12/11–12/13 限時搶購</h2><p class="note" style="margin:0">每天 11:00、12:00、20:00、22:00 在 Klook APP 釋出限量折扣，先把想去的行程加進購物車，時間到馬上結帳。數量有限，以 Klook 活動頁為準。</p><a class="opt sm2 pgo" href="${u}" target="_blank" rel="noopener sponsored" data-kaff="l">到 Klook 雙12活動頁 ›</a>${kcode()?`<p class="note" style="margin:8px 0 0">${kcode()}</p>`:''}<p class="note" style="margin:8px 0 0">Klook 是聯盟連結，從這裡買阿康會拿到分潤，價格一樣。</p></div>`}catch(e){return ''}}
/* promo 已由 extra15 的 flightCard wrap 加過，這裡只加 Klook 雙12卡，不再重複加 promo */
{const _fc=flightCard;flightCard=function(){const h=_fc.apply(this,arguments);try{return klook1212Card()+h}catch(e){return h}}}
