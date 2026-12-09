function qlinks(){
  const back=addDays(S.date,S.days-1);
  const adults=S.who==='solo'?1:S.adults,kids=S.who==='family'?S.kids:[];
  const AGE={baby:1,small:4,big:8};
  const area=STAYS.find(x=>x.id===baseOf()).name.replace(/（.*）/,'').split('・')[0];
  const fq=encodeURIComponent(`Flights to ${!isTYO()?C().air:S.port==='nrt'?'NRT':S.port==='hnd'?'HND':'TYO'} from ${S.from||'TPE'} on ${S.date} through ${back}`);
  const hp=new URLSearchParams({ss:`${area}, ${C().bk}`,checkin:S.date,checkout:back,group_adults:adults,group_children:kids.length,no_rooms:1,selected_currency:'TWD'});
  return {flight:`https://www.google.com/travel/flights?q=${fq}&hl=zh-TW&curr=TWD`,hotel:`https://www.booking.com/searchresults.zh-tw.html?${hp}`+kids.map((k,i)=>`&age=${(S.kidAge||[])[i]!=null?(S.kidAge||[])[i]:AGE[k]}`).join(''),area};
}
function flightCard(){
  const L=qlinks(),seg=(attr,cur,arr)=>`<div class="pick">${arr.map(([v,l,sub])=>`<button type="button" class="opt sm" data-${attr}="${v}" aria-pressed="${v===cur}"><span>${l}${sub?`<small>${sub}</small>`:''}</span></button>`).join('')}</div>`;
  const same=S.fo&&S.fb&&S.fo[5]===S.fb[5];
  return `<div class="card flc" id="flc"><h2 class="sec">機票時間</h2>
  <p class="note" style="margin:0 0 10px">${S.autoO||S.autoB?`先幫你帶入${same?`同一家航空（${esc(S.fo[5])}）`:''}的去回程直飛${!same&&S.fo&&S.fb?`（你選的日期沒有同一家航空去回都有飛，所以去程${esc(S.fo[5])}、回程${esc(S.fb[5])}，要分開買兩張單程票，通常會貴一點）`:''}，`:''}想換就點別班，第一天、最後一天的行程會跟著改。<a class="mini" href="${esc(L.flight)}" target="_blank" rel="noopener">看今天票價 ›</a></p>
  ${!isTYO()?'':S.from==='TSA'?'<p class="note">松山只飛羽田。</p>':`<h3 class="qh" style="margin-top:0">降落哪個機場？</h3>${seg('port',S.port,[['nrt','成田',''],['hnd','羽田',''],['tbd','都可以','']])}`}
  <h3 class="qh">去程</h3>${flBox('o')}<details class="rough"><summary>還沒決定班機？選大概幾點到</summary>${seg('arr',S.arr,[['am','早上到','12 點前'],['pm','下午到','12～17 點'],['night','晚上到','17 點後']])}</details>
  <h3 class="qh">回程</h3>${flBox('b')}<details class="rough"><summary>還沒決定班機？選大概幾點起飛</summary>${seg('dep',S.dep,[['am','早上飛','12 點前'],['pm','下午飛','12～17 點'],['night','晚上飛','17 點後']])}</details>
  <p class="note" style="margin-top:8px">班表是在 Google 航班把冬季（2026/12/14～12/20）和夏季（2027/4/19～4/25）各一整週的所有直飛班次都抓下來：3/27 以前出發用冬季班表、3/28 以後用夏季班表，再依你出發那天是星期幾，只列當天有飛的班機。實際班次以航空公司為準。</p></div>`;
}

function shareText(src){
  const e=plan.est,who=S.who==='solo'?'一個人':S.who==='friends'?`${S.adults} 個大人`:`${S.adults} 大 ${S.kids.length} 小`;
  const lines=plan.days.map((d,i)=>`Day ${i+1}　${d.p?d.p.name:d.kind==='free'?'自由安排':i===0?`抵達${S.city}`:'回家'}`);
  return `${S.city} ${S.days} 天 ${S.days-1} 夜｜${S.date.slice(5).replace('-','/')} 出發｜${who}\n${TIER[e.tier]}，預估 ${money(e.total)}\n\n${lines.join('\n')}\n\n用阿康的旅遊 App 排的：${tripLink(src||'copy')}`;
}
