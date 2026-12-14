/* ===== 旅遊關卡模式（2026-12-14 阿康點頭正式上線）=====
   仙境傳說式奇幻 RPG 點卡片：原創羊皮紙／木牌／稀有度卡框，不用遊戲 logo、角色或卡圖。
   資料接既有 CT[城市].pool（family 優先），狀態存 localStorage，不影響原排行程流程。 */
(function(){
const QKEY='akangQuestV1';
const qesc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const qid=()=> 'q'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
let Q=null, qTab='start', qOpen=null, qWeather=null;
function qSave(){try{localStorage.setItem(QKEY,JSON.stringify(Q))}catch(e){}}
function qLoad(){try{Q=JSON.parse(localStorage.getItem(QKEY)||'null')}catch(e){Q=null} if(!Q||!Array.isArray(Q.quests)||!Q.quests.length)Q=qGen((typeof S!=='undefined'&&S.city)||'福岡',5); return Q}
function qGen(city,days){
  const c=(typeof CT!=='undefined'&&CT[city])||{};
  const pool=((c.pool&&(c.pool.family&&c.pool.family.length?c.pool.family:c.pool.adult))||[]).slice();
  const quests=[];const rare=['普通','稀有','史詩','傳說'];
  for(let d=1;d<=days;d++){
    const p=pool[(d-1)%Math.max(1,pool.length)];
    let spots=p&&p.spots?p.spots.slice(0,4):[];
    if(d===1&&c.firstFam)spots=[[c.firstFam[0],c.firstFam[1],''],...spots].slice(0,4);
    if(d===days&&c.lastFam)spots=[...spots.slice(0,3),[c.lastFam[0],c.lastFam[1],'']];
    if(!spots.length){const dest=Object.values(c.dest||{});spots=dest.slice((d-1)*3,(d-1)*3+3).map(n=>[n,'',''])}
    if(!spots.length)spots=[['自由探索'+city+'（示範卡，可編輯）','這一城還沒有整理好的景點資料，先用示範卡，點編輯換成你想去的地方。','示範資料']];
    spots.forEach((sp,i)=>quests.push({id:qid()+d+i,day:d,title:sp[0],desc:sp[1]||'',note:sp[2]||'',time:['09:00','11:00','14:00','傍晚'][i]||'',area:(p&&p.area)||city,rare:rare[Math.min(3,i+(d===days?1:0))],done:false,
      stroller:'推車：出發前先查入口與電梯，熱門時段建議收車抱小孩。',nap:'午睡：排在移動或回飯店的空檔，不要硬撐。',diaper:'尿布站：先在地圖存好附近百貨／車站的哺乳室。'}));
  }
  return {city,days,date:(typeof S!=='undefined'&&S.date)||'',budget:(typeof S!=='undefined'&&S.budget)||60000,quests,
    bag:['護照','推車','尿布與濕紙巾','小孩換洗衣物','行動電源','常備藥','零食與水壺','購物願望清單'].map(t=>({id:qid(),t,done:false})),
    ready:['機票訂位確認','住宿訂房確認','票券預約（樂園先買票）','旅遊保險','網卡／eSIM','信用卡開通國外交易','行李秤重'].map(t=>({id:qid(),t,done:false})),
    expenses:[]};
}
const qDone=()=>Q.quests.filter(x=>x.done).length;
const qExp=()=>qDone()*100, qCoins=()=>qDone()*50;
const qSpent=()=>Q.expenses.reduce((a,e)=>a+(+e.amt||0),0);
function qCss(){
  if(document.getElementById('qCss'))return;
  const st=document.createElement('style');st.id='qCss';st.textContent=`
  .qEntry{display:flex;align-items:center;gap:12px;width:100%;margin:14px 0 4px;padding:16px;border:3px solid #8a5a2b;border-radius:18px;background:linear-gradient(160deg,#fdf3d8,#f3dfae);color:#4a2f14;text-align:left;cursor:pointer;box-shadow:0 8px 22px rgba(122,84,32,.25);font:inherit}
  .qEntry:active{transform:scale(.985)} .qEntry b{font-size:20px;font-weight:900;display:block} .qEntry small{display:block;color:#7a5a33;font-size:14px;margin-top:2px}
  .qEntry .qBadge{flex:none;width:52px;height:52px;border-radius:14px;background:#7a4a21;color:#ffe9a8;display:grid;place-items:center;font-size:26px}
  .qEntry .qGo{margin-left:auto;flex:none;background:#b7791f;color:#fff;font-weight:800;border-radius:999px;padding:9px 14px}
  #questMode{position:fixed;inset:0;z-index:90;background:#e9d9b4;color:#3d2812;overflow-y:auto;font-family:"Noto Sans TC",-apple-system,sans-serif}
  #questMode[hidden]{display:none}
  .qWrap{max-width:560px;margin:0 auto;padding:14px 14px 104px}
  .qHead{display:flex;align-items:center;gap:10px;background:linear-gradient(180deg,#8a5a2b,#6e451e);color:#ffeec2;border:3px solid #54340f;border-radius:16px;padding:12px 14px;box-shadow:0 6px 16px rgba(84,52,15,.35)}
  .qHead b{font-size:19px;font-weight:900} .qHead small{display:block;opacity:.85;font-size:12.5px}
  .qClose{margin-left:auto;flex:none;border:2px solid #ffeec2;background:none;color:#ffeec2;border-radius:999px;min-height:44px;padding:0 14px;font-weight:800;cursor:pointer}
  .qCard{background:linear-gradient(170deg,#fff8e6,#f7e8c3);border:3px solid #a97c3f;border-radius:18px;padding:16px;margin-top:14px;box-shadow:0 6px 16px rgba(122,84,32,.18)}
  .qCard h2{margin:0 0 8px;font-size:20px;font-weight:900} .qCard p{margin:6px 0;line-height:1.65}
  .qStats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:10px}
  .qStat{background:#fffdf4;border:2px solid #c9a45c;border-radius:14px;padding:10px 6px;text-align:center} .qStat b{display:block;font-size:20px;font-weight:900} .qStat small{color:#7a5a33}
  .qBar{height:16px;background:#d9c48f;border:2px solid #8a5a2b;border-radius:999px;overflow:hidden;margin-top:8px} .qBar i{display:block;height:100%;background:linear-gradient(90deg,#e0a526,#f5c84c);transition:width .4s}
  .qMap{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px;margin-top:10px}
  .qLv{border:3px solid #8a5a2b;border-radius:14px;background:#fff8e6;padding:10px 6px;text-align:center;cursor:pointer;font:inherit;color:#3d2812} .qLv b{display:block;font-size:16px} .qLv small{color:#7a5a33}
  .qLv.clear{background:linear-gradient(160deg,#ffe9a8,#f5c84c)}
  .qDay{margin:20px 0 8px;font-size:18px;font-weight:900;color:#54340f}
  .qQuest{position:relative;width:100%;text-align:left;border:3px solid #9aa3ad;border-radius:16px;background:linear-gradient(170deg,#fffdf4,#f7e8c3);padding:14px;margin-top:10px;cursor:pointer;font:inherit;color:#3d2812;box-shadow:0 4px 12px rgba(122,84,32,.15)}
  .qQuest.r-稀有{border-color:#3e7cb1}.qQuest.r-史詩{border-color:#8e5bb5}.qQuest.r-傳說{border-color:#e0a526;background:linear-gradient(170deg,#fff6d8,#ffe9a8)}
  .qQuest.done{border-color:#e0a526;box-shadow:0 0 0 2px #f5c84c,0 6px 16px rgba(224,165,38,.35)}
  .qQuest .qt{font-size:17px;font-weight:900;padding-right:64px} .qQuest .qm{color:#7a5a33;font-size:13.5px;margin-top:2px}
  .qRare{position:absolute;top:12px;right:12px;font-size:12px;font-weight:900;border-radius:999px;padding:3px 9px;background:#eceff3;color:#4a5568}
  .r-稀有 .qRare{background:#dcecf7;color:#205a86}.r-史詩 .qRare{background:#eee2f7;color:#5e3385}.r-傳說 .qRare{background:#ffe9a8;color:#7a5200}
  .qStamp{position:absolute;right:12px;bottom:12px;border:3px solid #c0392b;color:#c0392b;border-radius:50%;width:54px;height:54px;display:grid;place-items:center;font-weight:900;transform:rotate(-12deg);background:rgba(255,255,255,.55)}
  .qDetail{margin-top:12px;border-top:2px dashed #c9a45c;padding-top:10px;line-height:1.65} .qDetail p{margin:6px 0}
  .qBtns{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .qBtn{min-height:44px;border:2px solid #8a5a2b;border-radius:999px;background:#fff8e6;color:#54340f;font-weight:800;padding:0 16px;cursor:pointer;font:inherit}
  .qBtn.main{background:#b7791f;border-color:#8a5a2b;color:#fff} .qBtn.danger{border-color:#c0392b;color:#c0392b}
  .qNav{position:fixed;left:0;right:0;bottom:0;z-index:91;display:grid;grid-template-columns:repeat(5,1fr);background:linear-gradient(180deg,#8a5a2b,#6e451e);border-top:3px solid #54340f;padding:6px max(6px,env(safe-area-inset-left)) max(8px,env(safe-area-inset-bottom))}
  .qNav button{border:0;background:none;color:#ffeec2;font:inherit;font-size:12px;font-weight:800;min-height:52px;cursor:pointer;border-radius:12px}
  .qNav button[aria-pressed=true]{background:#ffe9a8;color:#54340f} .qNav span{display:block;font-size:19px}
  .qRow{display:flex;align-items:center;gap:10px;background:#fffdf4;border:2px solid #c9a45c;border-radius:14px;padding:10px 12px;margin-top:8px}
  .qRow input[type=checkbox]{width:24px;height:24px;flex:none;accent-color:#b7791f} .qRow .grow{flex:1} .qRow.done .grow{text-decoration:line-through;opacity:.6}
  .qForm{display:grid;gap:8px;margin-top:12px} .qForm input,.qForm select,.qForm textarea{width:100%;box-sizing:border-box;min-height:46px;border:2px solid #c9a45c;border-radius:12px;background:#fffdf4;padding:9px 12px;font:inherit;color:#3d2812}
  .qForm .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .qNote{color:#7a5a33;font-size:13.5px;line-height:1.6}
  @media(min-width:760px){.qNav{left:50%;right:auto;transform:translateX(-50%);width:560px;border-radius:18px 18px 0 0}}
  `;document.head.appendChild(st);
}
function qEntry(){
  qCss();
  const app=document.getElementById('app');if(!app||document.getElementById('qEntryBtn'))return;
  const post=app.querySelector('.post');if(!post)return;
  const b=document.createElement('button');b.type='button';b.id='qEntryBtn';b.className='qEntry';
  b.innerHTML='<span class="qBadge" aria-hidden="true">⚔</span><span><b>旅遊關卡模式</b><small>把行程變成可以點的卡片：蓋章拿經驗值，推車午睡尿布站都寫好</small></span><span class="qGo">開始冒險 ›</span>';
  b.addEventListener('click',qOpenMode);
  post.insertAdjacentElement('afterend',b);
}
function qOpenMode(){qLoad();qCss();let el=document.getElementById('questMode');
  if(!el){el=document.createElement('div');el.id='questMode';document.body.appendChild(el)}
  el.hidden=false;document.body.style.overflow='hidden';qRender();el.scrollTop=0;qFetchWeather();
}
function qCloseMode(){const el=document.getElementById('questMode');if(el)el.hidden=true;document.body.style.overflow=''}
async function qFetchWeather(){
  if(qWeather&&qWeather.city===Q.city)return;
  try{
    const c=CT[Q.city]||{};const name=c.bk||Q.city;
    const g=await (await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(name)+'&count=1&language=zh')).json();
    const p=g.results&&g.results[0];if(!p)throw 0;
    const w=await (await fetch('https://api.open-meteo.com/v1/forecast?latitude='+p.latitude+'&longitude='+p.longitude+'&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1')).json();
    qWeather={city:Q.city,temp:Math.round(w.current.temperature_2m),hi:Math.round(w.daily.temperature_2m_max[0]),lo:Math.round(w.daily.temperature_2m_min[0])};
    if(qTab==='start')qRender();
  }catch(e){qWeather={city:Q.city,err:true};if(qTab==='start')qRender()}
}
function qCountdown(){
  if(!Q.date)return '選好出發日，倒數會出現在這裡';
  const d=Math.round((new Date(Q.date+'T00:00:00')-new Date(new Date().toDateString()))/864e5);
  return d>0?('距離出發還有 '+d+' 天'):d===0?'今天出發，冒險開始！':'旅程進行中／已完成';
}
function qRender(){
  const el=document.getElementById('questMode');if(!el)return;
  const total=Q.quests.length,done=qDone(),pct=total?Math.round(done/total*100):0;
  let h='<div class="qWrap"><div class="qHead"><div><b>⚔ '+qesc(Q.city)+' 旅遊關卡</b><small>'+Q.days+' 天冒險・任務 '+done+'／'+total+'・AI 建議，實際以現場為準</small></div><button type="button" class="qClose" data-q="close">回 App</button></div>';
  if(qTab==='start'){
    h+='<div class="qCard"><h2>START・冒險開始</h2><p><b>'+qCountdown()+'</b>'+(Q.date?'（'+qesc(Q.date)+' 出發）':'')+'</p>'
      +(qWeather&&!qWeather.err?'<p>'+qesc(Q.city)+' 現在約 '+qWeather.temp+'°C，今天 '+qWeather.lo+'～'+qWeather.hi+'°C（Open-Meteo 即時資料）。穿搭照溫差抓洋蔥式，小孩多帶一件外套。</p>':qWeather&&qWeather.err?'<p class="qNote">天氣暫時抓不到，出發前再看一次。</p>':'<p class="qNote">天氣載入中…</p>')
      +'<div class="qStats"><div class="qStat"><b>Lv.'+(1+Math.floor(qExp()/300))+'</b><small>冒險等級</small></div><div class="qStat"><b>'+qExp()+' EXP</b><small>經驗值</small></div><div class="qStat"><b>'+qCoins()+' 金幣</b><small>完成任務賺的</small></div></div>'
      +'<p style="margin-top:12px">任務進度 '+pct+'%</p><div class="qBar"><i style="width:'+pct+'%"></i></div>'
      +'<h2 style="margin-top:18px">冒險地圖</h2><div class="qMap">'
      +Array.from({length:Q.days},(_,i)=>{const dq=Q.quests.filter(x=>x.day===i+1),dd=dq.filter(x=>x.done).length;return '<button type="button" class="qLv'+(dq.length&&dd===dq.length?' clear':'')+'" data-q="level" data-day="'+(i+1)+'"><b>第 '+(i+1)+' 關</b><small>'+dd+'／'+dq.length+' 張卡'+(dq.length&&dd===dq.length?'・通關！':'')+'</small></button>'}).join('')
      +'</div></div>'
      +'<div class="qCard"><h2>換城市／天數重新開局</h2><div class="qForm"><div class="two"><select id="qCity" aria-label="選城市">'
      +((typeof CITY_ORDER!=='undefined'?CITY_ORDER:Object.keys(CT)).map(n=>'<option '+(n===Q.city?'selected':'')+'>'+qesc(n)+'</option>').join(''))
      +'</select><select id="qDays" aria-label="選天數">'+[3,4,5,6,7].map(n=>'<option value="'+n+'" '+(n===Q.days?'selected':'')+'>'+n+' 天</option>').join('')+'</select></div>'
      +'<button type="button" class="qBtn main" data-q="regen">用這個城市生成關卡</button><p class="qNote">卡片來自 App 既有的城市景點資料；重新生成會清掉目前關卡進度，背包與記帳保留。</p></div></div>';
  }
  if(qTab==='level'){
    for(let d=1;d<=Q.days;d++){
      h+='<div class="qDay">第 '+d+' 關</div>';
      Q.quests.filter(x=>x.day===d).forEach(x=>{
        const open=qOpen===x.id;
        h+='<div class="qQuest r-'+qesc(x.rare)+(x.done?' done':'')+'" data-q="card" data-id="'+x.id+'" role="button" tabindex="0" aria-expanded="'+open+'">'
          +'<span class="qRare">'+qesc(x.rare)+'</span><div class="qt">'+qesc(x.title)+'</div><div class="qm">'+qesc(x.time||'')+'・'+qesc(x.area||Q.city)+(x.done?'・已完成':'・點卡片展開')+'</div>'
          +(x.done?'<span class="qStamp">完成</span>':'')
          +(open?'<div class="qDetail">'+(x.desc?'<p>'+qesc(x.desc)+'</p>':'')+(x.note?'<p>提醒：'+qesc(x.note)+'</p>':'')
            +'<p>🛒 '+qesc(x.stroller||'')+'</p><p>😴 '+qesc(x.nap||'')+'</p><p>🧷 '+qesc(x.diaper||'')+'</p>'
            +'<div class="qBtns"><button type="button" class="qBtn main" data-q="toggle" data-id="'+x.id+'">'+(x.done?'取消完成':'完成任務 +100 EXP')+'</button>'
            +'<a class="qBtn" style="display:inline-flex;align-items:center;text-decoration:none" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(x.title.replace(/^午餐：/,'')+' '+Q.city)+'">地圖導航 ›</a>'
            +'<button type="button" class="qBtn" data-q="edit" data-id="'+x.id+'">編輯</button><button type="button" class="qBtn danger" data-q="del" data-id="'+x.id+'">刪除</button></div></div>':'')
          +'</div>';
      });
    }
    h+='<div class="qCard"><h2>新增任務卡</h2><div class="qForm"><input id="qNewTitle" placeholder="想去的地方或想吃的那家店" aria-label="新卡片標題"><div class="two"><select id="qNewDay" aria-label="第幾天">'+Array.from({length:Q.days},(_,i)=>'<option value="'+(i+1)+'">第 '+(i+1)+' 關</option>').join('')+'</select><input id="qNewTime" placeholder="時間，例如 15:00" aria-label="時間"></div><textarea id="qNewDesc" rows="2" placeholder="備註：推車、午睡、尿布站提醒寫這裡" aria-label="備註"></textarea><button type="button" class="qBtn main" data-q="add">加入卡片</button></div></div>';
  }
  if(qTab==='bag'||qTab==='ready'){
    const key=qTab,items=Q[key];
    h+='<div class="qCard"><h2>'+(key==='bag'?'BAG・背包清單':'READY・票券與行前準備')+'</h2><p class="qNote">'+(key==='bag'?'行李、願望清單都在這，勾完再出門。':'票券先買好、預約先確認，到了現場不用排隊買票。')+'</p>'
      +items.map(x=>'<label class="qRow'+(x.done?' done':'')+'"><input type="checkbox" data-q="check" data-key="'+key+'" data-id="'+x.id+'" '+(x.done?'checked':'')+'><span class="grow">'+qesc(x.t)+'</span><button type="button" class="qBtn danger" data-q="delitem" data-key="'+key+'" data-id="'+x.id+'">刪</button></label>').join('')
      +'<div class="qForm"><input id="qNewItem" placeholder="新增一項" aria-label="新增項目"><button type="button" class="qBtn main" data-q="additem" data-key="'+key+'">加入</button></div>'
      +(key==='ready'?'<p style="margin-top:12px"><a class="qBtn main" style="display:inline-flex;align-items:center;text-decoration:none" target="_blank" rel="noopener" href="https://www.klook.com/zh-TW/search/result/?query='+encodeURIComponent(Q.city)+'&aid=146273">去 Klook 找'+qesc(Q.city)+'票券 ›</a></p><p class="qNote">票規提醒：迪士尼全票 18+、學生 12–17、兒童 4–11、3 歲以下免費；環球影城兒童 4–11、12+ 成人票。</p>':'')
      +'</div>';
  }
  if(qTab==='coin'){
    const left=Q.budget-qSpent();
    h+='<div class="qCard"><h2>COIN・旅遊錢包</h2><div class="qStats"><div class="qStat"><b>'+(+Q.budget).toLocaleString()+'</b><small>預算（元）</small></div><div class="qStat"><b>'+qSpent().toLocaleString()+'</b><small>已花（元）</small></div><div class="qStat"><b>'+left.toLocaleString()+'</b><small>還剩（元）</small></div></div>'
      +'<div class="qBar"><i style="width:'+(Q.budget?Math.min(100,Math.round(qSpent()/Q.budget*100)):0)+'%"></i></div>'
      +'<div class="qForm"><label>總預算（元）<input id="qBudget" type="number" inputmode="numeric" value="'+(+Q.budget)+'"></label><button type="button" class="qBtn" data-q="budget">更新預算</button></div></div>'
      +'<div class="qCard"><h2>記一筆</h2><div class="qForm"><input id="qExpName" placeholder="花在哪，例如 拉麵午餐" aria-label="支出名稱"><input id="qExpAmt" type="number" inputmode="numeric" placeholder="金額（元）" aria-label="支出金額"><button type="button" class="qBtn main" data-q="addexp">記帳扣金幣</button></div>'
      +Q.expenses.map(e=>'<div class="qRow"><span class="grow">'+qesc(e.name)+'</span><b>'+(+e.amt).toLocaleString()+' 元</b><button type="button" class="qBtn danger" data-q="delexp" data-id="'+e.id+'">刪</button></div>').join('')
      +'</div>';
  }
  const tabs=[['start','▶','START 首頁'],['level','⚔','LEVEL 關卡'],['bag','🎒','BAG 背包'],['coin','🪙','COIN 金幣'],['ready','🎫','READY 準備']];
  h+='</div><nav class="qNav" aria-label="旅遊關卡選單">'+tabs.map(t=>'<button type="button" data-q="tab" data-tab="'+t[0]+'" aria-pressed="'+(qTab===t[0])+'"><span>'+t[1]+'</span>'+t[2]+'</button>').join('')+'</nav>';
  el.innerHTML=h;
}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-q]');if(!t)return;
  const act=t.dataset.q;
  if(act==='close'){qCloseMode();return}
  if(act==='tab'){qTab=t.dataset.tab;qRender();document.getElementById('questMode').scrollTop=0;return}
  if(act==='level'){qTab='level';qRender();return}
  if(act==='card'){if(e.target.closest('button,a'))return;qOpen=qOpen===t.dataset.id?null:t.dataset.id;qRender();return}
  if(act==='toggle'){const x=Q.quests.find(v=>v.id===t.dataset.id);if(x){x.done=!x.done;qSave();qRender()}return}
  if(act==='del'){Q.quests=Q.quests.filter(v=>v.id!==t.dataset.id);qSave();qRender();return}
  if(act==='edit'){const x=Q.quests.find(v=>v.id===t.dataset.id);if(!x)return;const nt=prompt('卡片標題',x.title);if(nt===null)return;x.title=nt.trim()||x.title;const nd=prompt('備註（推車／午睡／尿布站提醒）',x.desc||'');if(nd!==null)x.desc=nd;qSave();qRender();return}
  if(act==='add'){const title=document.getElementById('qNewTitle').value.trim();if(!title){alert('先填想去的地方');return}
    Q.quests.push({id:qid(),day:+document.getElementById('qNewDay').value,title,desc:document.getElementById('qNewDesc').value.trim(),note:'',time:document.getElementById('qNewTime').value.trim(),area:Q.city,rare:'稀有',done:false,stroller:'推車：出發前先查入口與電梯。',nap:'午睡：排在移動的空檔。',diaper:'尿布站：先存好附近百貨／車站哺乳室。'});
    qSave();qRender();return}
  if(act==='regen'){const city=document.getElementById('qCity').value,days=+document.getElementById('qDays').value;
    if(!confirm('用'+city+' '+days+' 天重新生成關卡？目前關卡進度會清掉，背包與記帳保留。'))return;
    const keep={bag:Q.bag,ready:Q.ready,expenses:Q.expenses,budget:Q.budget,date:Q.date};Q=qGen(city,days);Object.assign(Q,keep);qWeather=null;qSave();qTab='level';qRender();qFetchWeather();return}
  if(act==='additem'){const v=document.getElementById('qNewItem').value.trim();if(!v)return;Q[t.dataset.key].push({id:qid(),t:v,done:false});qSave();qRender();return}
  if(act==='delitem'){Q[t.dataset.key]=Q[t.dataset.key].filter(v=>v.id!==t.dataset.id);qSave();qRender();return}
  if(act==='budget'){const v=+document.getElementById('qBudget').value;if(v>0){Q.budget=v;qSave();qRender()}return}
  if(act==='addexp'){const name=document.getElementById('qExpName').value.trim(),amt=+document.getElementById('qExpAmt').value;if(!name||!(amt>0)){alert('名稱跟金額都要填');return}Q.expenses.unshift({id:qid(),name,amt});qSave();qRender();return}
  if(act==='delexp'){Q.expenses=Q.expenses.filter(v=>v.id!==t.dataset.id);qSave();qRender();return}
});
document.addEventListener('change',e=>{
  const t=e.target.closest('[data-q="check"]');if(!t)return;
  const x=Q[t.dataset.key].find(v=>v.id===t.dataset.id);if(x){x.done=t.checked;qSave();qRender()}
});
new MutationObserver(()=>qEntry()).observe(document.documentElement,{childList:true,subtree:true});
qEntry();
})();
