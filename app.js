const INFO="<h1>使用說明</h1><p class=\"sub\">共 %D% 個景點、%R% 間餐廳、%H% 間住宿。出發前請到官網再確認時間和票價。</p><section class=\"it\"><h3>怎麼找景點</h3><ul class=\"tips\"><li><b>非過年期間</b>：先選類型，再用縣市、年齡、室內、免費縮小範圍。</li><li><b>農曆新年期間</b>：選一天，只列出確定有開的景點。</li><li><b>離我最近</b>：允許定位後，由近到遠排列。</li><li><b>收藏</b>：點星星就會存在這支手機，關掉也不會不見。</li></ul></section><section class=\"it\"><h3>關於軟糖媽咪Ivy</h3><p>台北土生土長的職業媽媽，家裡有一個5歲的男孩和一隻長得很無奈的狗🐶</p><p>每週末要帶孩子出去玩，但找景點真的好花時間。看完媽媽們的分享，還要去 Google 確認資訊、年齡、票價和預約，繞了一大圈才能出發。</p><p><b>所以我乾脆自己整理！</b>這裡收錄我篩選過的全台親子景點、餐廳和住宿，讓每一次出發都輕鬆又開心 🎉</p></section><section class=\"it\"><h3>聯絡我</h3><div class=\"act wrap\"><a href=\"https://www.instagram.com/ivyhuanglichia/\" target=\"_blank\" rel=\"noopener\">Instagram</a><a href=\"https://www.threads.com/@ivyhuanglichia\" target=\"_blank\" rel=\"noopener\">Threads</a><a href=\"https://www.facebook.com/ivy.huanglichia\" target=\"_blank\" rel=\"noopener\">Facebook</a><a href=\"mailto:wunai.learning@gmail.com\">Email</a></div></section><section class=\"it\"><h3>隱私權政策</h3><p class=\"meta\">最後更新：2026年12月</p><p><b>位置資訊</b>　在您允許時取得裝置位置，用於計算距離。只在您的裝置處理，不會上傳或儲存。</p><p><b>數據分析</b>　本網站使用 Google Analytics 分析流量，可能使用 Cookie 收集匿名資料，不會識別個人身分。可至 <a href=\"https://tools.google.com/dlpage/gaoptout\" target=\"_blank\" rel=\"noopener\">Google Analytics 退出工具</a>停用。</p><p><b>收藏功能</b>　收藏清單存在您的裝置（localStorage），本網站不會收集或傳送。</p><p><b>廣告</b>　本網站使用 Google AdSense 顯示廣告，Google 可能根據瀏覽記錄投放個人化廣告。可至 <a href=\"https://www.google.com/settings/ads\" target=\"_blank\" rel=\"noopener\">Google 廣告設定</a>管理。</p><p><b>外部連結</b>　本網站連結至 Google Maps、景點官網和購票網站，隱私權由各網站負責。部分購票和訂房連結是分潤連結，您購買時我可能獲得分潤，價格不會因此增加。</p></section>";
const DAYS=[['0204','小年夜','2月4日','星期四','小年夜'],['0205','除夕','2月5日','星期五','除夕'],['0206','初一','2月6日','星期六','初一'],['0207','初二','2月7日','星期日','初二'],['0208','初三','2月8日','星期一','初三'],['0209','初四','2月9日','星期二','初四'],['0210','初五','2月10日','星期三','初五']];
const TYPES=[['all','全部',()=>1],['zoo','動物',a=>/動物|昆蟲|水族|海洋館|水豚|梅花鹿|鹿園|羊駝|生態農場|牧場/.test(a.name+a.tags.join())],['mus','博物館',a=>/博物館|美術館|科學教育|圖書館/.test(a.tags.join())],['farm','農場',a=>/農場/.test(a.tags.join())],['fac','工廠',a=>/觀光工廠/.test(a.tags.join())],['park','樂園',a=>/遊樂園/.test(a.tags.join())],['wat','玩水',a=>/玩水/.test(a.tags.join())]];
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const q=new URLSearchParams(location.search),t=new Date(Date.now()+288e5).toISOString(),now=t.slice(0,4)==='2027'?t.slice(5,7)+t.slice(8,10):'';
const tw=t.slice(0,10),KNOWN=D.filter(a=>a.cny).length,S={spot:+q.get('spot')||0,m:q.get('spot')?'n':q.get('m')==='c'||q.get('d')||window.START==='c'&&q.get('m')!=='n'?'c':q.get('m')==='n'?'n':tw>='2027-01-15'&&tw<='2027-02-10'&&KNOWN>=10?'c':'n',ty:TYPES.some(x=>x[0]===q.get('t'))?q.get('t'):'all',a:/^[036]$/.test(q.get('age'))?q.get('age'):'',k:'',fav:false,d:DAYS.some(x=>x[0]===q.get('d'))?q.get('d'):DAYS.some(x=>x[0]===now)?now:'0206',r:q.get('r')||'',in:q.get('in')==='1',fr:q.get('free')==='1',pos:null};
let sv=[];try{sv=JSON.parse(localStorage.getItem('kr3')||'[]')}catch(e){}
const regs=[...new Set(D.map(a=>a.region))];if(!regs.includes(S.r))S.r='';
$('reg').innerHTML='<option value="">全台</option>'+regs.map(r=>`<option>${esc(r)}</option>`).join('');$('reg').value=S.r;$('age').value=S.a;
const dist=a=>{const k=Math.PI/180,x=(a.lat-S.pos[0])*k,y=(a.lng-S.pos[1])*k,h=Math.sin(x/2)**2+Math.cos(a.lat*k)*Math.cos(S.pos[0]*k)*Math.sin(y/2)**2;return 12742*Math.asin(Math.sqrt(h))};
const map=a=>a.mapUrl||'https://maps.google.com/?q='+encodeURIComponent(a.mQ);
const star=a=>`<button class="st" data-s="${a.id}" aria-pressed="${sv.includes(a.id)}" aria-label="收藏 ${esc(a.name)}">${sv.includes(a.id)?'★':'☆'}</button>`;
const plat=u=>/klook/i.test(u)?'Klook':/kkday/i.test(u)?'KKday':'',buys=a=>[a.buyUrl,a.buyUrl2].filter(Boolean).map(u=>`<a class="buy" data-p="${plat(u)||'other'}" href="${esc(u)}" target="_blank" rel="noopener sponsored">${plat(u)?plat(u)+' 購票':'線上購票'}</a>`).join('');
const lnk=a=>`<div class="act"><a href="${map(a)}" target="_blank" rel="noopener">看地圖</a>${a.buyUrl?buys(a):`<a href="${esc(a.url)}" target="_blank" rel="noopener">看官網</a>`}</div>`;
function ncard(a){const env=a.env==='indoor'?'室內':a.env==='outdoor'?'戶外':'室內和戶外';
return `<article class="it"><div class="hd"><h3>${esc(a.emoji)} ${esc(a.name)}${a.new?'<span class="new">新</span>':''}</h3>${star(a)}</div><div class="meta">${esc(a.region)}，${env}，${esc(a.lo)} 歲以上${S.pos?'，距離 '+dist(a).toFixed(1)+' 公里':''}</div>
<div class="ln"><b>${esc(a.hours)}</b></div><div class="ln">${esc(a.ticket)}</div>
<details ${S.spot===a.id?'open':''}><summary>Ivy 的介紹</summary><p>${esc(a.note)}</p><p class="meta">${esc(a.dates)}\n${esc(a.addr)}</p>${a.buyUrl?`<p><a href="${esc(a.url)}" target="_blank" rel="noopener">看官網</a></p>`:''}${a.ivyUrl?`<p><a href="${esc(a.ivyUrl)}" target="_blank" rel="noopener">看 Ivy 的遊記</a></p>`:''}<p><button class="lk" data-sh="${a.id}">分享這個景點</button></p></details>${lnk(a)}</article>`}
function card(a){const c=a.cny,env=a.env==='indoor'?'室內':a.env==='outdoor'?'戶外':'室內和戶外';
return `<article class="it"><div class="hd"><h3>${esc(a.emoji)} ${esc(a.name)}</h3>${star(a)}</div><div class="meta">${esc(a.region)}，${env}，${a.pR==='free'?'免費':esc(a.lo)+' 歲以上'}${S.pos?'，距離 '+dist(a).toFixed(1)+' 公里':''}</div>
<div class="wk">${DAYS.map(d=>`<i class="${c.o.includes(d[0])?'o':''}${d[0]===S.d?' now':''}" aria-label="${d[1]}${c.o.includes(d[0])?'有開':'休息'}">${d[1]}</i>`).join('')}</div>
${c.h?`<div>過年時間 ${esc(c.h)}</div>`:''}${c.e?`<div class="ev">${esc(c.e)}</div>`:''}
<div class="act"><a href="${map(a)}" target="_blank" rel="noopener">看地圖</a>${a.buyUrl?buys(a):`<a href="${esc(a.url)}" target="_blank" rel="noopener">看官網</a>`}</div>
${c.u?`<div class="src">過年時間於 ${esc(c.u)} 確認</div>`:''}</article>`}
let all=false,cap=20;
function tiles(L,on,k){$('days').innerHTML=L.map(x=>`<button class="day" data-${k}="${x[0]}" aria-pressed="${x[0]===on}">${x[1]}<span>${x[2]}</span></button>`).join('')}
function pick(){if(S.spot)return D.filter(a=>a.id===S.spot);let L=D.filter(a=>(!S.ivy||a.ivyUrl)&&(!S.nw||a.new)&&(!S.buy||a.buyUrl)).filter(a=>(!S.r||a.region===S.r)&&(!S.in||/indoor/.test(a.env))&&(!S.fr||a.pR==='free')&&(!S.fav||sv.includes(a.id))&&(S.a===''||(S.a==='0'?a.lo<=2:S.a==='3'?a.lo<=5&&a.hi>=3:a.hi>=6)));
if(S.k){const w=S.k.toLowerCase().split(/\s+/);L=L.filter(a=>{const x=(a.name+a.region+a.addr+a.tags.join()).toLowerCase();return w.every(y=>x.includes(y))})}
if(S.pos)L=[...L].sort((a,b)=>dist(a)-dist(b));return L}
function url(p){/* 只給分享用，不改網址列，避免影響流量統計 */if(S.r)p.set('r',S.r);if(S.in)p.set('in','1');if(S.fr)p.set('free','1');if(S.a)p.set('age',S.a);S.q=(S.m==='c'?'cny':'')+'?'+p}
function draw(tear){const c=S.m==='c';document.body.className=S.m;document.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===S.m));
$('h').innerHTML=c?'過年帶小孩去哪？<br>先看那天有沒有開':'今天帶小孩去哪？<br>先選想玩什麼';$('sb').textContent=c?'選一天，只列出確定有開的親子景點。':'選類型和地區，出發前看時間和票價。';
$('days').setAttribute('aria-label',c?'選日期':'選類型');
$('tin').setAttribute('aria-pressed',S.in);$('tfr').setAttribute('aria-pressed',S.fr);$('tnear').setAttribute('aria-pressed',!!S.pos);$('tfav').setAttribute('aria-pressed',S.fav);['ivy','nw','buy'].forEach(k=>$('t'+k).setAttribute('aria-pressed',!!S[k]));
c?drawC():drawN();if(tear){$('leaf').classList.remove('tear');void $('leaf').offsetWidth;$('leaf').classList.add('tear')}}
function drawN(){const ty=TYPES.find(x=>x[0]===S.ty),base=pick(),L=base.filter(ty[2]),n=new Date(Date.now()+288e5);
$('leaf').innerHTML=`<div class="lunar ${ty[1].length>2?'s':''}">${ty[1]}</div><div class="greg">${n.getUTCMonth()+1}月${n.getUTCDate()}日<br>星期${'日一二三四五六'[n.getUTCDay()]}<small>今天</small></div><div class="sum">${S.r||'全台'}有 <strong>${L.length}</strong> 個符合</div>`;
tiles(TYPES.map(x=>[x[0],x[1],base.filter(x[2]).length]),S.ty,'t');
$('list').innerHTML=`<h2>${S.pos?'離你最近的':S.r||'全台'}${ty[0]==='all'?'親子景點':ty[1]}</h2>`+(L.length?L.slice(0,cap).map(ncard).join('')+(L.length>cap?`<button class="tg mr" id="mr">再看 20 個</button>`:'')+(S.spot?'<button class="tg mr" id="reset">看全部景點</button>':''):`<div class="none">${S.fav&&!sv.length?'還沒有收藏。點景點右上角的星星，就會存在這裡。':'沒有符合的景點。換個類型，或放寬條件看看。'}<br><button id="reset">清除條件</button></div>`);
const p=new URLSearchParams({m:'n'});if(S.ty!=='all')p.set('t',S.ty);url(p)}
function drawC(){const d=DAYS.find(x=>x[0]===S.d);
const L=pick();
const known=L.filter(a=>a.cny),open=known.filter(a=>a.cny.o.includes(S.d)),shut=known.length-open.length,wait=L.filter(a=>!a.cny);
if(!S.pos)open.sort((a,b)=>(b.cny.e?1:0)-(a.cny.e?1:0));
$('leaf').innerHTML=`<div class="lunar ${d[1].length>2?'s':''}">${d[1]}</div><div class="greg">${d[2]}<br>${d[3]}<small>2027 春節連假</small></div><div class="sum">${KNOWN?`${S.r||'全台'}有 <strong>${open.length}</strong> 個確定有開`:'各景點的過年時間陸續整理中'}</div>`;
tiles(DAYS.map(x=>[x[0],x[1],+x[0].slice(0,2)+'/'+ +x[0].slice(2)]),S.d,'d');
const W=all?wait:wait.slice(0,8);
$('list').innerHTML=(open.length?`<h2>${d[1]}有開</h2>`+open.map(card).join(''):!KNOWN?`<div class="none" style="margin-top:22px">景點多半在 1 月公布過年時間。先點星星收藏想去的，1 月中再回來看，就知道哪天有開。</div>`:`<h2>${d[1]}有開</h2><div class="none">這個條件下，還沒有確定${d[1]}有開的景點。換一天，或放寬條件看看。<br><button id="reset">清除條件</button></div>`)
+(wait.length?`<details ${all||!KNOWN?'open':''}><summary>還沒公布過年時間的景點（${wait.length}）</summary><p>公布後會移到上面，出發前可以先看官網。</p><ul>${W.map(a=>`<li><span>${esc(a.name)}<small>${esc(a.region)}</small></span><span class="rt"><a href="${esc(a.url)}" target="_blank" rel="noopener">官網</a>${star(a)}</span></li>`).join('')}</ul>${all||wait.length<=8?'':'<p><button id="more" class="tg">看全部</button></p>'}</details>`:'')
+(shut?`<p class="foot">另外有 ${shut} 個景點${d[1]}休息，沒有列出來。</p>`:'');
url(new URLSearchParams({m:'c',d:S.d}))}
/* ---------- 餐廳、住宿、說明 ---------- */
const O={k:'',near:false,kid:false,play:false,book:false,pool:false,hi:false};let oc=20;
function setTab(t,keep){S.tab=t;if(!keep)scrollTo(0,0);$('spot').hidden=t!=='spot';$('other').hidden=t==='spot';document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===(t==='spot'&&S.fav?'fav':t)?'page':'false'));document.body.className=t==='spot'?S.m:'n';
if(t==='spot')draw();else if(t==='info')info();else shell()}
function shell(){const f=S.tab==='rest',A=f?R:H,rs=[...new Set(A.map(a=>a.region))];oc=20;const r=rs.includes(S.r)?S.r:'';
$('other').innerHTML=`<h1>${f?'帶小孩去哪吃？':'帶小孩去哪住？'}</h1><p class="sub">${f?'親子餐廳，可以線上或電話訂位。':'親子飯店和農場住宿，價格以官網為準。'}</p>
<input class="srch" id="ok" type="search" value="${esc(O.k)}" placeholder="${f?'搜尋餐廳、地區或料理':'搜尋飯店或地區'}" aria-label="搜尋">
<div class="flt"><select id="or" aria-label="縣市"><option value="">全台</option>${rs.map(x=>`<option ${x===r?'selected':''}>${esc(x)}</option>`).join('')}</select>${(f?[['kid','有兒童餐'],['play','有遊戲區'],['book','可線上訂位'],['hi','4.5 分以上']]:[['pool','有泳池'],['play','有遊戲室']]).concat([['near','離我最近']]).map(x=>`<button class="tg" data-o="${x[0]}">${x[1]}</button>`).join('')}</div><div id="ol"></div>`;olist()}
function olist(){const f=S.tab==='rest',A=f?R:H,r=$('or').value,w=O.k.toLowerCase().split(/\s+/).filter(Boolean);
let L=A.filter(a=>{const x=(a.name+a.region+a.addr+a.tags.join()+a.note).toLowerCase(),g=a.tags.join()+a.note;return(!r||a.region===r)&&w.every(y=>x.includes(y))&&(!O.play||/遊戲|球池|溜滑梯|沙坑|親子館|俱樂部/.test(g))&&(f?(!O.kid||/兒童餐/.test(g))&&(!O.book||a.reserveUrl)&&(!O.hi||a.rating>=4.5):!O.pool||/泳池|游泳池/.test(g))});
if(S.pos&&O.near)L=[...L].sort((a,b)=>dist(a)-dist(b));
document.querySelectorAll('[data-o]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.o==='near'?!!(O.near&&S.pos):!!O[b.dataset.o]));
const gm=a=>'https://maps.google.com/?q='+encodeURIComponent(a.name),A1=(u,t,c)=>`<a ${c?'class="buy"':''} href="${esc(u)}" ${/^tel/.test(u)?'':'target="_blank" rel="noopener"'}>${t}</a>`;
$('ol').innerHTML=`<h2>${r||'全台'}有 ${L.length} 間</h2>`+(L.slice(0,oc).map(a=>`<article class="it"><h3>${esc(a.emoji)} ${esc(a.name)}</h3><div class="meta">${esc(a.region)}${a.rating?'，評分 '+a.rating:''}${S.pos&&O.near?'，距離 '+dist(a).toFixed(1)+' 公里':''}</div>${a.hours?`<div class="ln"><b>${esc(a.hours.trim())}</b></div>`:''}<div class="ln">${esc(a.price)}</div><details><summary>介紹和地址</summary><p>${esc(a.note)}</p><p class="meta">${esc(a.addr)}</p>${a.ivyUrl?`<p><a href="${esc(a.ivyUrl)}" target="_blank" rel="noopener">看 Ivy 的遊記</a></p>`:''}</details>
<div class="act">${A1(gm(a),'地圖')}${A1(a.url,'官網')}${a.phone?A1('tel:'+a.phone,'電話'):''}${a.reserveUrl?A1(a.reserveUrl,'訂位',1):a.buyUrl?A1(a.buyUrl,'訂房',1):''}</div></article>`).join('')||'<div class="none">沒有符合的。換個縣市，或少選一個條件看看。</div>')+(L.length>oc?'<button class="tg mr" id="om">再看 20 間</button>':'')}
function info(){$('other').innerHTML=INFO.replace(/%D%/g,D.length).replace(/%R%/g,R.length).replace(/%H%/g,H.length)}
function locate(ok){if(S.pos){ok();return}if(!navigator.geolocation){toast('這個瀏覽器不支援定位，請改選縣市。');return}navigator.geolocation.getCurrentPosition(p=>{S.pos=[p.coords.latitude,p.coords.longitude];ok()},()=>toast('沒有取得位置。請允許定位，或改選縣市。'),{timeout:10000})}
let tt;function toast(m){const x=$('toast');x.textContent=m;x.className='on';clearTimeout(tt);tt=setTimeout(()=>x.className='',2800)}
function send(x,u){if(navigator.share)navigator.share({title:x,text:x,url:u}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(x+'\n'+u).then(()=>toast('已複製，可以貼給家人了')).catch(()=>toast('請手動複製網址'));else toast('請手動複製網址')}
document.addEventListener('click',e=>{const l=e.target.closest('a.buy');if(l&&window.gtag)gtag('event','buy_click',{platform:l.dataset.p||'',item:(l.closest('.it')||l).querySelector('h3')?.textContent.trim()});
const b=e.target.closest('button');if(!b)return;
if(b.dataset.tab){const t=b.dataset.tab;S.spot=0;Object.assign(O,{k:'',kid:false,play:false,book:false,pool:false,hi:false});if(t==='fav'){S.fav=true;S.m='n';cap=20;setTab('spot')}else{if(t==='spot')S.fav=false;setTab(t)}return}
if(b.dataset.o){const k=b.dataset.o;if(k==='near'&&!(O.near&&S.pos))locate(()=>{O.near=true;olist()});else{O[k]=!O[k];oc=20;olist()}return}
if(b.id==='om'){oc+=20;olist();return}
if(b.dataset.sh){const a=D.find(x=>x.id===+b.dataset.sh);send(a.name,'https://wunaitw.com/?spot='+a.id);return}
if(b.id==='tmore'){const o=$('more2').hidden;$('more2').hidden=!o;b.setAttribute('aria-expanded',o);return}
if(/^t(ivy|nw|buy)$/.test(b.id)){const k=b.id.slice(1);S[k]=!S[k];cap=20;draw();return}
if(b.dataset.m){S.m=b.dataset.m;S.spot=0;if(window.gtag)gtag('event','season_mode',{mode:S.m});all=false;cap=20;draw(true)}
else if(b.dataset.s){const i=+b.dataset.s;sv=sv.includes(i)?sv.filter(x=>x!==i):[...sv,i];try{localStorage.setItem('kr3',JSON.stringify(sv))}catch(e){}if(S.fav)draw();else{b.setAttribute('aria-pressed',sv.includes(i));b.textContent=sv.includes(i)?'★':'☆'}}
else if(b.dataset.t){S.ty=b.dataset.t;cap=20;draw(true);$('days').querySelector(`[data-t="${S.ty}"]`).focus({preventScroll:true})}
else if(b.id==='mr'){cap+=20;draw()}else if(b.id==='tfav'){S.fav=!S.fav;setTab('spot',1)}
else if(b.dataset.d){S.d=b.dataset.d;all=false;draw(true);$('days').querySelector(`[data-d="${S.d}"]`).focus({preventScroll:true})}
else if(b.id==='tin'){S.in=!S.in;draw()}else if(b.id==='tfr'){S.fr=!S.fr;draw()}
else if(b.id==='tnear'){if(S.pos){S.pos=null;draw()}else locate(draw)}
else if(b.id==='more'){all=true;draw()}else if(b.id==='reset'){S.r=S.k=S.a='';S.spot=0;S.in=S.fr=S.fav=S.ivy=S.nw=S.buy=false;S.ty='all';$('reg').value=$('age').value=$('kw').value='';draw()}
else if(b.id==='share'){const d=DAYS.find(x=>x[0]===S.d),ty=TYPES.find(x=>x[0]===S.ty),u='https://wunaitw.com/'+S.q,x=S.m==='c'?`過年帶小孩去哪？${d[1]}（${d[2]}）${S.r||'全台'}有開的親子景點`:`${S.r||'全台'}親子景點${ty[0]==='all'?'':'：'+ty[1]}`;
send(x,u)}});
$('reg').addEventListener('change',e=>{S.r=e.target.value;S.spot=0;all=false;cap=20;draw()});
$('age').addEventListener('change',e=>{S.a=e.target.value;cap=20;draw()});
$('kw').addEventListener('input',e=>{S.k=e.target.value.trim();S.spot=0;cap=20;draw()});
document.addEventListener('input',e=>{if(e.target.id==='ok'){O.k=e.target.value.trim();oc=20;olist()}});
document.addEventListener('change',e=>{if(e.target.id==='or'){S.r=e.target.value;$('reg').value=regs.includes(S.r)?S.r:'';if(!regs.includes(S.r))S.r='';oc=20;olist()}});
const T0={food:'rest',rest:'rest',stay:'stay',info:'info'}[q.get('tab')]||'spot';setTab(T0,1);
addEventListener('scroll',()=>{$('up').hidden=scrollY<700},{passive:true});$('up').onclick=()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
