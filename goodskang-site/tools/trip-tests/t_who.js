// 身分一致性：沒帶小孩的行程，整個 App 不准出現只跟小孩有關的字；帶小孩的要有午睡時段
const {JSDOM}=require('jsdom');const fs=require('fs');const src=fs.readFileSync(process.env.TRIP_HTML||'index.html','utf8');
const add=(s,n)=>{const d=new Date(s+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)};
const KID=/兒童安全座椅|小孩年齡|推車|哺乳室|尿布|午睡|嬰兒|小小孩|兒童座椅|子ども|小孩的也要看|帶小孩/;
const cities=(process.env.CITIES||'').split(',').filter(Boolean);let n=0;const fails=[];
for(const city of cities)for(const who of ['solo','friends','family']){
 const w=new JSDOM(src,{runScripts:'dangerously',url:'https://x.test/'}).window,d=w.document;w.scrollTo=()=>{};w.Element.prototype.scrollIntoView=()=>{};
 const c=s=>{const el=typeof s==='string'?d.querySelector(s):s;if(!el)return false;el.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));return true};
 const D1='2027-01-13';c(`[data-city="${city}"]`);for(let i=0;i<14&&!d.querySelector(`[data-cal="${D1}"]`);i++)c('[data-calnav="1"]');c(`[data-cal="${D1}"]`);c(`[data-cal="${add(D1,4)}"]`);c('[data-from="TPE"]');c('#goBtn');c(`[data-who="${who}"]`);if(who!=='solo')c('#goBtn2');c('#goBtn');c(d.querySelectorAll('[data-budget]')[1]);n++;
 const txt=()=>{const b=d.body.cloneNode(true);b.querySelectorAll('script,style,.stylebar,details.pitf,.ebcard,.ebr,.voice,.vc').forEach(x=>x.remove());return b.textContent.replace(/\s+/g,' ')};
 const pages={};const tabs=d.querySelectorAll('.tabs [data-day]').length;let nap=0;const order=[];
 for(let i=0;i<tabs;i++){d.querySelectorAll('.tabs [data-day]')[i].dispatchEvent(new w.MouseEvent('click',{bubbles:true}));const el=d.querySelector('.card.day');const t=el?[...el.querySelectorAll('.slots h3,.slots p')].map(x=>x.textContent).join(' '):'';pages['Day '+(i+1)]=t;if(/午睡/.test(t))nap++;if(el){const ts=[...el.querySelectorAll('.slots .time')].map(x=>x.textContent.trim());let last=-1;ts.forEach(x=>{const m=/^(\d\d):(\d\d)$/.exec(x);if(!m)return;const v=+m[1]*60+ +m[2];if(v<last)order.push(`${city}/${who} Day ${i+1} 時間順序顛倒：${ts.join(' → ')}`);last=v});const wn=[...el.querySelectorAll('.warn')].map(x=>x.textContent).find(x=>/休館日|休園/.test(x));if(wn)order.push(`${city}/${who} Day ${i+1} 排在休館日：${wn.slice(0,40)}`)}}
 order.forEach(x=>fails.push(x));
 for(const v of ['prep','spend','card']){const b=[...d.querySelectorAll(`[data-view="${v}"]`)].pop();if(b){c(b);pages[v]=txt()}}
 if(who!=='family')for(const k in pages){const m=KID.exec(pages[k]);if(m)fails.push(`${city}/${who} ${k} 出現「${pages[k].slice(Math.max(0,m.index-18),m.index+22)}」`)}
 if(who==='family')for(const k in pages){if(!/^Day/.test(k))continue;const m=/尿布|奶粉/.exec(pages[k]);if(m)fails.push(`${city}/family（小孩 3 歲以上） ${k} 出現「${pages[k].slice(Math.max(0,m.index-18),m.index+12)}」`)}
 if(who==='family'&&nap===0)fails.push(`${city}/family 整趟沒有午睡時段`);
 w.close();
}
console.log(JSON.stringify({n,fails:fails.length}));[...new Set(fails)].slice(0,30).forEach(f=>console.log('FAIL',f));process.exit(fails.length?1:0);
