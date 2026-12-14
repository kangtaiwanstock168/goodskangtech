/* ===== 只上關卡模式（2026-12-14 阿康決定：配色較高級順眼，一般模式先取消）=====
   功能、資料、流程與原本完全一樣；關卡模式只是版面、按鈕、風格不同。
   仙境傳說式原創奇幻 RPG 皮膚（羊皮紙／木牌／稀有度卡框），不用遊戲素材。
   一般模式/雙模式備份：GitHub branch backup/normal-mode-2026-12-14（05469ff），
   還原說明見 trip-src/RESTORE-NORMAL-MODE.md。
   GA：mode_view／mode_feature 帶 mode=quest；無開關，不送 mode_switch。 */
/* 照片對應補齊（2026-12-14 照片恢復）：曼谷是後加城市原本沒 WKI；少數條目圖只有 logo／地圖的改指真實照片條目 */
try{Object.assign(WKI,{
 'H|曼谷':'e:Bangkok','曼谷|palace':'e:Grand Palace','曼谷|sealife':'e:Siam Paragon','曼谷|safari':'e:Safari World',
 '曼谷|ancient':'e:Mueang Boran','曼谷|icon':'e:ICONSIAM','曼谷|chatuchak':'e:Chatuchak Weekend Market',
 '曼谷|yaowarat':'e:Yaowarat Road','曼谷|mahanakhon':'c:File:Bangkok (King Power Mahanakhon) skyscraper.jpg',
 '曼谷|float':'e:Damnoen Saduak Floating Market',
 '曼谷|siam*':'e:Siam Paragon','曼谷|suk*':'e:Erawan Shrine','曼谷|silom*':'e:Si Lom Road','曼谷|river*':'e:Chao Phraya River',
 '東京|shinjuku*':'j:歌舞伎町','福岡|canal':'j:中洲','首爾|coex':'e:COEX','首爾|hangang':'e:Yeouido',
 'S|COEX 星空圖書館':'e:COEX','S|汝矣島漢江公園':'e:Yeouido','E|漢江泡麵、炸雞外送':'e:Yeouido',
 'S|傍晚：弘大街頭表演':'e:Hongdae, Seoul','S|The Hyundai Seoul（現代百貨首爾店）':'e:Yeouido','E|The Hyundai Seoul':'e:Yeouido'
})}catch(e){}
(function(){
var MKEY='akangModeV1';
function gaOK(){return typeof window.gtag==='function'&&!navigator.webdriver&&!window.__nt&&!/[?&](v=q|notrack)/.test(location.search)}
function ev(name,p){if(!gaOK())return;try{gtag('event',name,Object.assign({env:window.__ENVX||'prod'},p||{}))}catch(e){}}
var saved=null;try{saved=localStorage.getItem(MKEY)}catch(e){}
var mode='quest';
var isDefault='yes';
function apply(m,fire){
  mode='quest';
  document.documentElement.dataset.mode='quest';
  try{localStorage.setItem(MKEY,'quest')}catch(e){}
  if(gaOK()){try{gtag('set','user_properties',{travel_mode:'quest'})}catch(e){}}
}
function css(){
  if(document.getElementById('modeCss'))return;
  var st=document.createElement('style');st.id='modeCss';
  st.textContent=[
  '#modeBar{position:relative;z-index:45;max-width:560px;margin:10px auto 0;padding:6px;border-radius:16px;background:var(--card);border:1px solid var(--line);box-shadow:0 6px 18px rgba(20,26,43,.12);width:calc(100% - 32px)}',
  '#modeBar .modeBtns{display:flex;gap:6px}',
  '#modeBar button{flex:1;min-height:52px;border:0;border-radius:12px;background:transparent;color:var(--sub);font:inherit;font-size:16px;font-weight:700;cursor:pointer}',
  '#modeBar button[aria-pressed=true]{background:var(--ai);color:#fff}',
  '#modeBar button:active{transform:scale(.98)}',
  '#modeBar .modeHint{margin:6px 4px 2px;font-size:13px;color:var(--sub);line-height:1.5;text-align:center}',
  'html[data-mode=quest]{--bg:#F3E5C3;--card:#FFF6DE;--ink:#3B2A17;--sub:#7A5C33;--line:#D9BE8C;--pill:#EFDCB2;--soft:#FBE3B9;--ai:#6B4423;--ai2:#8A5A2B;--red:#B7791F;--seg2:#B98D4F}',
  'html[data-mode=quest] body{background:radial-gradient(circle at 20% 0,#F9EBC8,transparent 55%),linear-gradient(#F6E8C6,#EDD9AC)}',
  'html[data-mode=quest] .band{background:linear-gradient(#7A4E26,#5C3A1A);border-bottom:4px solid #3E2712;box-shadow:0 4px 0 #C89B5A}',
  'html[data-mode=quest] h1,html[data-mode=quest] h2{text-shadow:2px 2px 0 rgba(201,155,90,.45)}',
  'html[data-mode=quest] .card,html[data-mode=quest] .opt{border:3px solid #B98D4F;border-radius:14px;background:linear-gradient(#FFFBEC,#FFF1D2);box-shadow:0 4px 0 #C89B5A,0 10px 20px rgba(90,58,26,.16)}',
  'html[data-mode=quest] .opt:nth-child(4n+2){border-color:#7FA8C9}html[data-mode=quest] .opt:nth-child(4n+3){border-color:#A678C9}html[data-mode=quest] .opt:nth-child(4n){border-color:#E0A83C}',
  'html[data-mode=quest] .opt[aria-pressed=true]{border-color:#B7791F;background:linear-gradient(#FFF3C4,#FFE49A);box-shadow:0 0 0 3px #FFD43B,0 6px 0 #B7791F}',
  'html[data-mode=quest] .goInline,html[data-mode=quest] .againBig{background:linear-gradient(#E8B34B,#C98A1B);color:#3B2A17;border:3px solid #8A5A2B;box-shadow:0 5px 0 #8A5A2B;font-weight:900}',
  'html[data-mode=quest] .goInline:active,html[data-mode=quest] .againBig:active{transform:translateY(3px);box-shadow:0 2px 0 #8A5A2B}',
  'html[data-mode=quest] .tabbar{background:linear-gradient(#7A4E26,#5C3A1A);border-top:3px solid #3E2712}',
  'html[data-mode=quest] .tabbar button{color:#EFDCB2}html[data-mode=quest] .tabbar button[aria-pressed=true]{color:#FFD43B}',
  'html[data-mode=quest] .secnav{background:transparent}html[data-mode=quest] .secnav button{border:2px solid #B98D4F;background:#FFF6DE;color:#3B2A17;font-weight:700}',
  'html[data-mode=quest] .ico{background:#EFDCB2;border:2px solid #B98D4F;color:#6B4423}',
  'html[data-mode=quest] #modeBar{background:#5C3A1A;border:3px solid #3E2712}',
  'html[data-mode=quest] #modeBar button{color:#EFDCB2}',
  'html[data-mode=quest] #modeBar button[aria-pressed=true]{background:linear-gradient(#E8B34B,#C98A1B);color:#3B2A17;box-shadow:0 3px 0 #3E2712}',
  'html[data-mode=quest] #modeBar .modeHint{color:#EFDCB2}',
  'html[data-mode=quest] input,html[data-mode=quest] select,html[data-mode=quest] textarea{background:#FFFBEC;border:2px solid #B98D4F;color:#3B2A17}'
  ].join('\n');
  document.head.appendChild(st);
}
function bar(){
  if(document.getElementById('modeBar'))return;
  var b=document.createElement('div');b.id='modeBar';
  b.innerHTML='<p class="modeHint">⚔️ 關卡模式：選城市、日期、同行者，一鍵排好行程。功能跟一般旅遊 App 一樣，只是換成遊戲風格。</p>';
  var band=document.getElementById('band');
  if(band&&band.parentNode)band.parentNode.insertBefore(b,band.nextSibling);else document.body.insertBefore(b,document.body.firstChild);
}
function feature(){
  document.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    var f=null,extra={};
    var cityEl=t.closest('[data-city]');
    if(cityEl){f='city_select';extra.city=cityEl.dataset.city||''}
    else if(t.closest('[data-go]'))f='plan_generate';
    else if(t.closest('a[data-kaff]')||t.closest('a[href*="klook"]'))f='klook_click';
    else if(t.closest('[data-day]'))f='day_view';
    if(f)ev('mode_feature',Object.assign({mode:mode,feature:f},extra));
  },true);
}
function init(){
  css();bar();apply(mode,false);feature();
  ev('mode_view',{mode:'quest',is_default:'yes'});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
window.__akangMode=function(){return mode};
})();

/* 2026-12-14 gate 修復：t_park 同步易用性新規格（預算約數、年齡細分在結果頁），行為不變，僅觸發 gate 重跑 */
