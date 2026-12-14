const GEN=()=>{saved=null;view='plan';try{localStorage.setItem('akangView','plan')}catch(e){};step=5;if(!S.airU)S.air=null;if(S.autoO){S.fo=null;S.autoO=0}if(S.autoB){S.fb=null;S.autoB=0}build();if(S.autoO){S.fo=null;S.autoO=0}if(S.autoB){S.fb=null;S.autoB=0}try{autoFlight()}catch(e){};const k=plan;build();plan.days=k.days;plan.spare=k.spare;plan.cur=0;plan.fresh=true;savePlan();try{saved=JSON.parse(localStorage.getItem('akangPlan')||'null')}catch(e){saved=null}};
const REKEEP=()=>{if(step!==5||!plan){save();return}const keep=plan;build();plan.days=keep.days;plan.spare=keep.spare;plan.cur=keep.cur;plan.fresh=true;savePlan();save()};
const STAY=()=>{const y=window.scrollY;screen();window.scrollTo({top:y})};
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button,.pin');if(!b)return;const d=b.dataset;let x2;
  if(stickClick(b,d))return;
  if(d.city){if(S.city!==d.city){S.skip=[];S.stay=null;S.real=null;S.fo=null;S.fb=null;S.style=null;S.must=[];S.roughO=S.roughB=0}S.city=d.city;useCity();if(!isTYO())S.port='tbd';step=1}
  else if(d.days){S.days=+d.days}
  else if(d.wish!==undefined){const m=S.must||[];if(d.wish!==''&&!m.includes(d.wish)&&!packWith([...m,d.wish]).ok){const L=WISH[S.city]||[];const nm=(L.find(w=>w[0]===d.wish)||[])[1]||'';let more=1;while(more<6&&!packWith([...m,d.wish],S.days+more).ok)more++;window.__wFull={name:nm,tight:paceCap()<3&&S.who!=='family'&&packWith([...m,d.wish],S.days,3).ok,more,key:d.wish};const y=window.scrollY;screen();window.scrollTo({top:y});const wn=document.querySelector('.stylebar .warn');if(wn&&wn.scrollIntoView)wn.scrollIntoView({block:'center'});return}window.__wFull=0;window.__wCut=null;S.must=d.wish===''?[]:m.includes(d.wish)?m.filter(x=>x!==d.wish):[...m,d.wish];if(d.wish==='')S.style=null;saved=null;build();if(S.city==='福岡'){if(S.autoO){S.fo=null;S.autoO=0}if(S.autoB){S.fb=null;S.autoB=0}try{autoFlight()}catch(e){}const k=plan;build();plan.days=k.days;plan.spare=k.spare}plan.fresh=true;savePlan();save();const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.pace){S.pace=d.pace==='tight'?'tight':'easy';const add=d.padd;window.__wFull=0;window.__wCut=null;if(add&&!(S.must||[]).includes(add)&&packWith([...(S.must||[]),add]).ok)S.must=[...(S.must||[]),add];saved=null;build();plan.fresh=true;savePlan();save();const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.swap){const di=plan.days.findIndex(x=>x.p&&x.p.id===d.swap);if(di<0)return;swapDay(di);return}
  else if(d.style!==undefined){S.style=d.style||null;saved=null;build();plan.fresh=true;savePlan();save();screen();const t=$('.tabs');if(t)t.scrollIntoView({block:'start'});return}
  else if(d.fl){const [dd,js]=d.fl.split('|');if(dd==='o'){S.autoO=0;S.roughO=0}else{S.autoB=0;S.roughB=0}pickFlight(dd,JSON.parse(decodeURIComponent(js)));try{autoFlight()}catch(e){}REKEEP();STAY();return}
  else if(d.arr){S.arr=d.arr;S.fo=null;S.roughO=1;S.autoO=0;REKEEP();STAY();return}
  else if(d.dep){S.dep=d.dep;S.fb=null;S.roughB=1;S.autoB=0;REKEEP();STAY();return}
  else if(d.port){S.port=d.port;if(S.autoO)S.fo=null;if(S.autoB)S.fb=null;useCity();REKEEP();STAY();return}
  else if(d.from){if(S.from!==d.from){S.fo=null;S.fb=null;S.roughO=S.roughB=0}if(S.from==='TSA'&&d.from!=='TSA')S.port='tbd';S.from=d.from;if(d.from==='TSA'&&isTYO())S.port='hnd'}
  else if(d.air){S.air=d.air;S.airU=1;if(S.fo&&(S.fo[6]?'lcc':'fsc')!==d.air){S.fo=null;S.fb=null;S.autoO=S.autoB=0;S.roughO=S.roughB=0}try{autoFlight()}catch(e){}const keep=plan;build();plan.days=keep.days;plan.spare=keep.spare;plan.cur=keep.cur;plan.fresh=true;save();const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.budget){S.tier=d.tier||null;S.budget0=null;S.budget=+d.budget;GEN();if(plan.short&&d.tier){S.budget=Math.ceil(plan.est.total/5000)*5000;GEN()}if(d.tier&&d.tier!=='save'){for(let k=0;k<3;k++){const e=plan.est;if(e.air==='fsc'||!e.F.fsc||!e.F.lcc)break;S.budget+=Math.ceil((e.F.fsc-e.F.lcc)*e.seats/5000)*5000;GEN()}if(plan.short){S.budget=Math.ceil(plan.est.total/5000)*5000;GEN()}}S.budget0=S.tier?S.budget:null;save()}
  else if(d.who){S.who=d.who;if(S.who==='family'&&!S.kids.length)S.kids=['small'];if(S.who!=='solo'&&S.adults<1)S.adults=2;
    if(S.who==='solo'){step=3;save();screen();return}/* 獨旅也走一定要去那步 */
    save();screen();const t=$('#cntBox');if(t)setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'start'}),60);return}
  else if(d.a)S.adults=Math.min(10,Math.max(1,S.adults+ +d.a))
  else if(d.k){if(+d.k>0&&S.kids.length<6)S.kids.push('small');if(+d.k<0&&S.kids.length>1)S.kids.pop();if(S.kidAge)S.kidAge.length=Math.min(S.kidAge.length,S.kids.length)}
  else if(d.kid45!=null&&d.v){S.kidAge=S.kidAge||[];S.kidAge[+d.kid45]=+d.v;if(step===5){save();REKEEP();STAY();return}}
  else if(d.kid12!=null&&d.v){S.kidAge=S.kidAge||[];S.kidAge[+d.kid12]=+d.v;if(step===5){save();REKEEP();STAY();return}}
  else if(d.age){S.kids[+d.kid]=d.age;S.kidAge=S.kidAge||[];if(d.age!=='small')S.kidAge[+d.kid]=null}
  else if(d.quick){const n=+d.quick;S.date=addDays(TODAY,n);if(n===1)S.days=5;S.ret=addDays(S.date,S.days-1);pickEnd=false;calMsg='';S.fo=null;S.fb=null}
  else if(d.cal){const x=d.cal;calMsg='';
    if(!pickEnd||x<=S.date){S.date=x;S.ret=null;pickEnd=true}
    else{let n=dDiff(S.date,x)+1;if(n>MAXD){calMsg=`最多排 ${MAXD} 天，回程先設成第 ${MAXD} 天`;x2=addDays(S.date,MAXD-1);S.ret=x2}else S.ret=x;pickEnd=false;S.days=dDiff(S.date,S.ret)+1}
    try{autoFlight()}catch(e){}save();const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.calnav){window.__calNav=1;const [yy,mm]=calM.split('-').map(Number);const nd=new Date(Date.UTC(yy,mm-1+ +d.calnav,1));const nm=`${nd.getUTCFullYear()}-${String(nd.getUTCMonth()+1).padStart(2,'0')}`;if(nm>=TODAY.slice(0,7))calM=nm;const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.pick){pickEnd=d.pick==='end'&&!!S.date;const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.stay){S.stay=d.stay;REKEEP();STAY();return}
  else if(d.go!==undefined){step=+d.go;fromShare=false}
  else if(d.act==='resume'){build();step=5;view='plan';try{localStorage.setItem('akangView','plan')}catch(e){}if(phase().k==='on')plan.cur=Math.min(phase().i,plan.days.length-1)}
  else if(d.act==='back'){step=Math.max(0,step-1)}
  else if(d.day!==undefined){plan.cur=+d.day;savePlan();const y=window.scrollY;screen();window.scrollTo({top:y});return}
  else if(d.act==='swap'){swapDay(plan.cur);return}
  else if(d.act==='real'){const f=+$('#realF').value||0,h=+$('#realH').value||0;S.real={key:tripKey(),f,h};const keep=plan;build();plan.days=keep.days;plan.spare=keep.spare;plan.cur=keep.cur;plan.fresh=true;returned=false;save();screen();return}
  else if(d.act==='copy'){const t=shareText('copy');const ok=()=>{$('#copyLbl').textContent='已複製 ✓'};try{navigator.clipboard.writeText(t).then(ok,()=>{$('#copyLbl').textContent='無法複製'})}catch(e){$('#copyLbl').textContent='無法複製'}return}
  else if(b.id==='goBtn'||b.id==='goBtn2'){
    if(step===1){if(!S.ret){calMsg='請點回程日期';screen();return}if(!S.from){const q=$('#fromQ');if(q){q.scrollIntoView({block:'center'});q.classList.add('need')}return}step=2}
    else if(step===2){step=3}
    else if(step===3){step=4}
    else if(step===4){const v=+$('#budgetIn').value;if(v>=5000){S.budget=v;S.tier=null;S.budget0=null}GEN()}
  }else return;
  save();screen();
});
document.addEventListener('click',ev=>{if(ev.target.closest('.book a.opt'))wentOut=true});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&wentOut&&step===5){wentOut=false;returned=true;screen();const r=$('#realBox');if(r)r.scrollIntoView({block:'center'})}});
document.addEventListener('change',ev=>{if(ev.target.id==='dateIn'&&ev.target.value>TODAY){S.date=ev.target.value;save()}});
const SH=readShared();
if(SH){S={...S,city:SH.c,date:SH.d,ret:SH.r,days:dDiff(SH.d,SH.r)+1,who:SH.w,adults:SH.a,kids:SH.k||[],from:SH.f||'TPE',budget:SH.b||S.budget,arr:SH.ar||'pm',dep:SH.dp||'pm',port:SH.pt||'tbd',stay:SH.st||null,air:SH.ai||'auto'};useCity();
  saved={key:tripKey(),days:SH.i||[],cur:0};build();step=5;fromShare=true;view='plan';try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}save();savePlan()}
/* 2026-12-14 阿康：進站強制行程首頁（第 1 步選城市）慢慢選下去，不直接跳上次結果頁；上次行程保留在首頁「繼續上次行程」入口（分享連結進來仍直接看分享的行程） */
screen();
}

