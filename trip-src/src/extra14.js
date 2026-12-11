/* ===== 2026-12-08 2.0 第一批搬運（康寶／阿康 12/8 指定）=====
   (7) 長文收進折疊面板：Klook 優惠碼（一鍵複製）＋分潤揭露、退稅（stick.js）、常見問題 FAQ。R2-03：分潤揭露改常駐顯示，不收合、不刪。
   (16) 深色模式手動切換：系統預設 → 淺色 → 深色，記在 akangTheme。 */
function themeIcon(){const t=document.documentElement.dataset.theme||'';
 const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>',
       moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
       auto='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" stroke="none"/></svg>';
 const lab=t==='light'?'淺色':t==='dark'?'深色':'跟系統';
 return `${t==='light'?sun:t==='dark'?moon:auto}<span>${lab}</span>`}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-theme-set]');if(!b)return;
 const r=document.documentElement,cur=r.dataset.theme||'',nx=cur===''?'light':cur==='light'?'dark':'';
 if(nx)r.dataset.theme=nx;else delete r.dataset.theme;
 try{if(nx)localStorage.setItem('akangTheme',nx);else localStorage.removeItem('akangTheme')}catch(e){}
 document.querySelectorAll('[data-theme-set]').forEach(x=>{x.innerHTML=themeIcon()});
 try{if(typeof gtag==='function'&&!(/[?&]v=q|[?&]notrack/.test(location.search)||window.__nt||navigator.webdriver))gtag('event','trip_click',{env:window.__ENVX||'prod',kind:'theme',click_value:nx||'system'})}catch(e){}});
/* 一鍵複製折扣碼 */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-copy]');if(!b)return;ev.preventDefault();const v=b.dataset.copy;
 const done=()=>{const o=b.textContent;b.textContent='已複製 '+v;b.classList.add('ok');setTimeout(()=>{b.textContent=o;b.classList.remove('ok')},1800)};
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,()=>{fallback()});return}}catch(e){}
 fallback();function fallback(){try{const t=document.createElement('textarea');t.value=v;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();done()}catch(e){}}});
/* R2-03：門票格子下的「優惠碼＋分潤揭露」常駐顯示，不收進折疊面板 */
function kFold(h){try{const i=h.indexOf('<span class="feek">');if(i<0||!/<\/div>$/.test(h))return h;const tail=h.slice(i,-6);
 const x=(CTRY0()==='日本'||CTRY0()==='韓國')?KCODES.find(x=>!!x.kr===KR()&&TODAY<=x.u):null;const cp=x?`<button type="button" class="cpy" data-copy="${esc(x.c)}">複製優惠碼 ${esc(x.c)}</button>`:'';
 return h.slice(0,i)+`<div class="kfold-open">${cp}${tail}</div></div>`}catch(e){return h}}
{const _f14=feeOf;feeOf=function(){return kFold(_f14.apply(this,arguments))}}
/* 常見問題（只寫這個 App 實際的做法） */
function faqCard(){const Q=[
 ['要註冊或登入嗎？','不用。打開就能排，不用帳號、也不用下載 App。'],
 ['排好的行程存在哪裡？','存在你這支手機的瀏覽器裡，下次打開會直接回到上次的行程。換手機、用無痕模式或清除瀏覽資料就不會留著，要帶走請用上面「分享這趟行程」的連結。'],
 ['把連結傳給家人，對方看到的是什麼？','對方打開會看到同一份行程（城市、日期、人數、預算和每天排的景點），不用登入。但清單勾選、記帳、筆記和飯店欄位只存在原本那支手機的瀏覽器，換手機會消失，不會跟著連結走。'],
 ['價格準嗎？','機票、門票、房價都有寫查的日期，是參考價；實際以官網或結帳頁為準，出發前請再確認一次。'],
 ['Klook 連結是什麼？','是聯盟連結：從這裡買，阿康會拿到分潤，你付的價格一樣。不想用也可以直接到官網買。']];
 return `<div class="card faq" id="faqCard"><h2 class="sec">常見問題</h2>${Q.map(([q,a])=>`<details class="fold"><summary><b>${q}</b><span class="fchev" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')}</div>`}
