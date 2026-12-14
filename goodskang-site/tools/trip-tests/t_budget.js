// 預算一致性：預算頁寫的金額，點下去後行程頁的預算要一樣，而且預估總花費不能超過它
const {JSDOM}=require('jsdom');const fs=require('fs');
const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8').replace('function wkFill()','window.__E=c=>eval(c);function wkFill()');
const add=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const cities=(process.env.CITIES||'').split(',').filter(Boolean);let n=0;const fails=[];
for(const city of cities)for(const who of ['solo','friends','family'])for(const days of [3,5,7])for(const from of ['TPE','KHH'])for(let ti=0;ti<3;ti++){
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://x.test/'}).window,d=w.document;w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
 const c=s=>{const el=typeof s==='string'?d.querySelector(s):s;if(!el)return false;el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));return true};
 const D1='2027-01-13';c(`[data-city="${city}"]`);for(let i=0;i<14&&!d.querySelector(`[data-cal="${D1}"]`);i++)c('[data-calnav="1"]');c(`[data-cal="${D1}"]`);c(`[data-cal="${add(D1,days-1)}"]`);if(!c(`[data-from="${from}"]`)){w.close();continue}c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');
 const b=d.querySelectorAll('[data-budget]')[ti];if(!b){w.close();continue}
 const label=+b.dataset.budget,txt=b.textContent.replace(/\s+/g,' ').slice(0,14);n++;c(b);
 const E=w.__E;let bud,est,step;try{bud=E('S.budget');est=E('plan.est.total');step=E('step')}catch(e){fails.push(`${city}/${who}/${days}天/${from} ${txt} 例外 ${e.message}`);w.close();continue}
 const tag=`${city}/${who}/${days}天/${from} ${txt}`;
 if(step!==5)fails.push(`${tag} 沒進到行程頁`);
 if(bud!==label)fails.push(`${tag} 預算頁寫 ${label}，行程頁變成 ${bud}`);
 if(est>bud)fails.push(`${tag} 預估 ${est} 超過預算 ${bud}`);
 w.close();
}
console.log(JSON.stringify({n,fails:fails.length}));fails.slice(0,12).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
