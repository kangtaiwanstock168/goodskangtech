function airAlias(n){n=String(n);const A={'中華航空':'華航','台灣虎航':'虎航','日本航空':'日航'};return A[n]||n.replace(/航空$/,'')}
function estimate(tier){
  useCity();const cc=C();
  const adults=S.who==='solo'?1:S.adults;
  const kids=S.who==='family'?S.kids:[];
  const seats=adults+kids.filter(k=>k!=='baby').length;
  const laps=kids.filter(k=>k==='baby').length;
  const beds=adults+kids.filter(k=>k==='big').length;
  const fam=S.who==='family';
  const rooms=fam?Math.max(1,Math.ceil(beds/4)):Math.max(1,Math.ceil(beds/2));
  const roomFactor=fam&&beds>=3?1.4:beds===1?0.75:1;
  const nights=S.days-1;
  const air=S.air==='lcc'||S.air==='fsc'?S.air:(tier==='save'?'lcc':'fsc');
  const F=COST.from[S.from]||COST.from.TPE;
  const air2=air==='lcc'&&!F.lcc?'fsc':air==='fsc'&&!F.fsc?'lcc':air;
  const LMx=lastMin(),picked=S.fo?(S.fo[6]&&F.lcc?'lcc':F.fsc?'fsc':'lcc'):'';const air3=picked||air2;let seatP=LMx?(air3==='lcc'||!LMx.fsc?LMx.cheap[1]:LMx.fsc[1]):F[air3],seatBy='';try{if(!LMx&&S.fo&&S.fo[5]){const m=new RegExp(airAlias(S.fo[5])+'[^0-9；，。（）]{0,16}?([0-9]{1,2},[0-9]{3})').exec(String(F.note||''));if(m){const v=+m[1].replace(',','');if(v>0&&Math.abs(v-seatP)<=3000){seatP=v;seatBy=S.fo[5]}}}}catch(e){}
  let mix=null;try{if(!LMx&&S.fo&&S.fb&&S.fo[5]&&S.fb[5]&&S.fo[5]!==S.fb[5]){const np=(nm,k)=>{const m=new RegExp(airAlias(nm)+'[^0-9；，。（）]{0,16}?([0-9]{1,2},[0-9]{3})').exec(String(F.note||''));const base=F[k]||F.fsc||F.lcc;const v=m?+m[1].replace(',',''):0;return v>0&&Math.abs(v-base)<=3000?v:base};const leg=x=>{const k=x[6]&&F.lcc?'lcc':'fsc',rt=np(x[5],k),ow=Math.round(rt*(k==='lcc'?0.5:0.65)/100)*100;return {n:x[5],k,rt,ow}};const o=leg(S.fo),b=leg(S.fb);seatP=o.ow+b.ow;seatBy='';const kw=k=>k==='lcc'?'廉航':'傳統航空',one=(w,l)=>`${w}${l.n}（${kw(l.k)}）單程約 NT$ ${l.ow.toLocaleString()}（來回行情 ${l.rt.toLocaleString()} 的${l.k==='lcc'?'一半':'六成五'}）`;mix={o,b,rt:{[o.k]:o.rt,[b.k]:b.rt},short:`去程${o.n}＋回程${b.n}，兩張單程票`,txt:`${one('去程',o)}＋${one('回程',b)}。廉航本來就是單程計價；傳統航空的單程票通常比來回票的一半貴，這裡抓六成五，是估算，實際以訂票頁為準。`}}}catch(e){mix=null}
  const flight=seats*seatP+laps*COST.lap;
  let st=null;try{st=STAYS.find(x=>x.id===baseOf())}catch(e){}st=st||STAYS[0];const sp=stayP(st),rooms2=Math.max(1,Math.ceil(beds/sp.per));
  const roomP=Math.round(tier==='save'?sp.lo:tier==='std'?sp.med:sp.hi*1.6);
  let kn=0,roomPk=0;try{if(splitOn()){const k=ksDays(),ku=STAYS.find(x=>x.id==='kumamoto'),pk=stayP(ku);kn=Math.min(nights,S.fb&&S.fb[2]==='KMJ'?k.length+1:k.length);roomPk=Math.round(tier==='save'?pk.lo:tier==='std'?pk.med:pk.hi*1.6)}}catch(e){kn=0}
  const hotel=rooms2*((nights-kn)*roomP+kn*roomPk);
  const tixW=(typeof wishTickets==='function')?wishTickets():{total:0,list:[]};const local=(adults+kids.length*0.6)*S.days*COST.day[tier]*cc.dayF+cc.car*S.days,tixT=tixW.total||0;
  return {mix,seatBy,tix:tixW,tixT,tier,air:picked||air2,seatP,picked,F,flight,hotel,local,total:flight+hotel+local+tixT,rooms:rooms2,roomP,kn,roomPk,stayName:st.name,fam,people:adults+kids.length,seats,laps,beds,nights,roomFactor,adults,kidsN:kids.length};
}
function build(){build0();try{const k=plan;build0();plan.days=k.days;plan.spare=k.spare;plan.cur=k.cur}catch(e){}try{trimDupNames()}catch(e){}}
function build0(){
  useCity();
  const fam=S.who==='family';
  const real=S.real&&S.real.key===tripKey()?S.real:null;
  const est=['lux','std','save'].map(estimate).map(e=>{if(!real)return e;if(real.f>0){e.flight=real.f;e.realF=1}if(real.h>0){e.hotel=real.h;e.realH=1}e.total=e.flight+e.hotel+e.local+(e.tixT||0);return e});
  if(S.tier&&S.budget0&&!real)S.budget=S.budget0;const tp=S.tier&&!real?est.find(e=>e.tier===S.tier):null;const fit=tp?(tp.total<=S.budget?tp:null):est.find(e=>e.total<=S.budget);
  const pick=fit||tp||est[2];
  let pool=(fam?POOL.family:POOL.adult).slice();
  const pr=(PRESETS[S.city]||[]).find(x=>x[0]===S.style);if(pr){const ids=pr[2];pool=[...ids.map(id=>pool.find(p=>p.id===id)).filter(Boolean),...pool.filter(p=>!ids.includes(p.id))]}
  {const ids=wishIds().filter((v,i,a)=>a.indexOf(v)===i);if(ids.length)pool=[...ids.map(id=>pool.find(p=>p.id===id)).filter(Boolean),...pool.filter(p=>!ids.includes(p.id))]}
  if(isShort()){const late=['kichijoji','ghibli'];pool=[...pool.filter(p=>!late.includes(p.id)),...pool.filter(p=>late.includes(p.id))]}
  try{if(wishIds().length){const pk=wishPack();window.__pkx=pk.ok?{arr:pk.arr,dep:pk.dep}:{};if(pk.ok&&(pk.groups.some(g=>g.length>1)||pk.arr||pk.dep)){const used=new Set(pk.groups.flat().map(x=>x.id));if(pk.arr)used.add(pk.arr.id);if(pk.dep)used.add(pk.dep.id);const ex=[pk.arr,pk.dep].filter(Boolean);pool=[...pk.groups.map(g=>g.length>1?mergeItems(g):g[0]),...pool.filter(p=>!used.has(p.id)),...ex]}}else window.__pkx={}
   if(S.skip&&S.skip.length){const Wd=new Set(wishIds());const sk=p=>!p.ids&&!Wd.has(p.id)&&S.skip.includes(p.id);pool=[...pool.filter(p=>!sk(p)),...pool.filter(sk)]}}catch(e){}
  const mid=Math.max(0,S.days-2);
  plan={est:pick,short:fit?0:pick.total-S.budget,small:fam&&S.kids.some(k=>k!=='big'),fam,days:[{kind:'arrive'}],spare:pool.slice(mid),cur:0};try{const k0=[S.city,S.who,S.days,S.adults,(S.kids||[]).join(''),S.from,S.date,pick.tier,S.stay||''].join('|');window.__b0=window.__b0||{};if(!(S.must||[]).length)window.__b0[k0]={stay:pick.stayName,roomP:pick.roomP,hotel:pick.hotel,flight:pick.flight,total:pick.total};plan.b0=window.__b0[k0]||null}catch(e){}try{const x=window.__pkx||{};plan.arrW=x.arr||null;plan.depW=x.dep||null;plan.spare=plan.spare.filter(p=>p!==plan.arrW&&p!==plan.depW)}catch(e){}
  {/* 同一批景點，挑一個順序：樂園避開週末、休館日避開、遠的一日遊不排在抵達隔天以外的…只調順序不換景點 */
    const pick=pool.slice(0,mid),PARK=['disney','disneysea','disneyland','puroland','usj','hp','legoland','junglia','htb','ghibli'],FAR=['fuji','karuizawa','atami','kamakura','misaki','amanohashidate','shirakawa','biei','asahiyama','kumamoto','yufuin','htb','noboribetsu','kyoto','wakayama'];
    const dowOf=i=>new Date(addDays(S.date,i+1)+'T00:00:00Z').getUTCDay();
    const pen=(p,i)=>{if(p.parts)return p.parts.reduce((x,q)=>x+pen(q,i),0);const w=dowOf(i);let s=0;if((p.park||PARK.includes(p.id))&&(w===0||w===6))s+=10;if(p.cl==='mon'&&w===1||p.cl==='tue'&&w===2||p.cl==='wed'&&w===3)s+=50;if(p.off&&offNote(p,addDays(S.date,i+1)))s+=80;if(p.clx&&p.clx(addDays(S.date,i+1)))s+=50;if(CLDATE(p,addDays(S.date,i+1)))s+=50;if(S.city==='東京'&&p.id==='ueno'&&w===1)s+=50;if(FAR.includes(p.id)&&i===0&&S.arr==='night')s+=6;return s};const ksPen=a=>{if(S.city!=='福岡')return 0;let s=0,seen=0;const n=a.filter(p=>KS.includes(p.id)).length;if(n<2)return 0;a.forEach((p,i)=>{if(KS.includes(p.id)){seen++}else if(seen>0)s+=40});return s};
    const geoPen=a=>{try{const G=(typeof GEO!=='undefined'&&GEO[S.city])||{},r=a.map(p=>G[p.id]||p.area||p.id),seen={};let s=0;r.forEach((x,i)=>{if(i&&r[i-1]===x)return;if(seen[x])s+=30;seen[x]=1});return s}catch(e){return 0}};if(pick.length>1&&pick.length<=6){let best=pick,bs=pick.reduce((a,p,i)=>a+pen(p,i),0)+ksPen(pick)+geoPen(pick);
      if(bs>0){const perm=(a,n=a.length)=>{if(n===1){const sc=a.reduce((x,p,i)=>x+pen(p,i)+(pick.indexOf(p)!==i?0.01:0),0)+ksPen(a)+geoPen(a);if(sc<bs){bs=sc;best=a.slice()}return}for(let i=0;i<n;i++){perm(a,n-1);const j=n%2?0:i;[a[j],a[n-1]]=[a[n-1],a[j]]}};perm(pick.slice());pool=[...best,...pool.slice(mid)]}}}
  pool.slice(0,mid).forEach(p=>plan.days.push({kind:'play',p}));
  while(plan.days.length<mid+1)plan.days.push({kind:'free'});
  plan.days.push({kind:'leave'});
  if(saved&&saved.key===tripKey()){
    const byId=Object.fromEntries(pool.map(p=>[p.id,p]));
    const ids=saved.days||[];
    if(ids.length===mid&&ids.every(i=>byId[i])){
      ids.forEach((id,i)=>plan.days[i+1].p=byId[id]);
      plan.spare=pool.filter(p=>!ids.includes(p.id));
      plan.cur=Math.min(saved.cur||0,plan.days.length-1);
    }
  }
}
function savePlan(){try{localStorage.setItem('akangPlan',JSON.stringify({key:tripKey(),days:plan.days.filter(d=>d.p).map(d=>d.p.id),cur:plan.cur}))}catch(e){}}

