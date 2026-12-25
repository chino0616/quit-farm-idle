/* 離職去種田：畫面和操作。規則在 core.js，3D 在 world.js */
{
const $=i=>document.getElementById(i),KEY='quit-farm-v1',FARM=window.FW||{};
const fmt=x=>{if(!(x<1e300))return'∞';if(x<10)return(Math.floor(x*10)/10).toString();if(x<1e4)return Math.floor(x).toLocaleString('en');const q=['','萬','億','兆','京','垓','秭','穰','溝','澗','正','載'],k=Math.min(q.length-1,Math.floor(Math.log10(x)/4)),y=x/Math.pow(1e4,k);return(y<10?y.toFixed(2):y<100?y.toFixed(1):Math.floor(y).toLocaleString('en'))+q[k]};
var FMT=fmt;
const X=x=>'×'+(x<10?x.toFixed(2):x<100?x.toFixed(1):fmt(x)),int=x=>Math.floor(x).toLocaleString('en');
const set=(e,h)=>{if(e._h!==h){e._h=h;e.innerHTML=h}},pos=(c,r)=>`background-position:${c/11*100}% ${r/3*100}%`;
const veg=(c,d=0,k='')=>`<i class="sp ${k}" style="${pos(c,d)}"></i>`,thing=(n,k='')=>`<i class="ob ${k}" style="${pos(n%12,Math.floor(n/12))}"></i>`;
const BI={land:35,soil:25,mk:26,cold:27,green:28,sense:29,box:30,brand:31,trace:32,drain:33,help:34},shopPic=(c,t,k)=>thing(c+12*t,k),anPic=(id,k)=>thing(36+AN.findIndex(a=>a[0]===id),k);
const TAG=['<span class="tag n">反季</span>','<span class="tag k">普通</span>','<span class="tag">當季</span>'],SEN=['冬天','春天','夏天','秋天'],sea=k=>k===11||k<2?0:k<5?1:k<8?2:3;

/* 音效 */
let ac,cb=0,lu=0;const note=(s,at=0,l=.15,v=.1)=>{const t=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=440*Math.pow(2,(s+(window.MU?MU.root()+12-69:0)-(window.MU&&MU.root()>64?12:0))/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+l);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+l+.02)};
let sfx=1,lh=0;function snd(k){if(!sfx||document.hidden)return;try{ac=ac||window.MU?.ctx||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();const n=performance.now();
 if(k==='up'){cb=n-lu<700?Math.min(cb+1,14):0;lu=n;note([0,2,4,7,9][cb%5]+12*Math.floor(cb/5),0,.16,.17)}
 if(k==='win')[0,4,7,12].forEach((s,i)=>note(s,i*.07,.5,.15));
 if(k==='shop')[0,7,12,16,19].forEach((s,i)=>note(s,i*.08,.6,.14));
 if(k==='coin')[12,19].forEach((s,i)=>note(s,i*.07,.35,.15));
 if(k==='guest')[7,9,12,9,12].forEach((s,i)=>note(s+12,i*.09,.12,.09));
 if(k==='water'){note(19,0,.12,.2);[0,1,2,3,4].forEach(i=>note([12,16,9,14,7][i]+12,.09+i*.055,.09,.13))}
 if(k==='crop'&&n-lh>650){lh=n;note([12,14,16,19][Math.floor(Math.random()*4)],0,.14,.09)}
 if(k==='empty')note(-5,0,.12,.12);if(k==='bad')[0,-3].forEach((s,i)=>note(s-5,i*.12,.3,.15))}catch(e){}}
let nt;const news=(a,b='')=>{$('news').innerHTML=`<strong>${a}</strong>${b}`;$('news').classList.add('on');clearTimeout(nt);nt=setTimeout(()=>$('news').classList.remove('on'),3800)};

/* 存檔 */
let seen=Date.now(),test=false,low=false;const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const save=()=>{if(test)return;S.t=seen;put(KEY,JSON.stringify(S))};
const valid=d=>d&&d.v===1&&Array.isArray(d.plots)&&d.plots.length&&Array.isArray(d.lv)&&[d.cash,d.tot,d.mo,d.t].every(Number.isFinite);
let upgraded=false;
const adopt=d=>{const old=!d.hc;S=Object.assign(fresh(),d);for(const k of['lv','eye','hc','sh','shE','seen'])S[k]=C.map((_,i)=>S[k][i]||0);
 if(old){upgraded=true;S.life=S.tot;S.goal=0;S.auto=1;S.buy=1;S.ev=null;S.gr=null;S.seen=S.lv.map(l=>l?1:0);if(!S.kp)S.kp=0;while(S.goal<G.length&&G[S.goal][2]()>=G[S.goal][3])S.goal++;autoPlan()}
 S.vi=null;S.viAt=0;if(!(S.at>=0&&S.at<=4))S.at=0;if(S.gr&&ci(S.gr)<0)S.gr=null};

/* 對話框 */
let born=0;const hush=()=>{$('talk').hidden=true};
const talk=(html,btns)=>{$('kb').innerHTML=html+btns.map((b,i)=>`<button class="buy${i?' alt':''}" id="k${i}">${b[0]}${b[1]?`<small>${b[1]}</small>`:''}</button>`).join('');btns.forEach((b,i)=>$('k'+i).onclick=()=>{if(performance.now()-born>300)b[2]()});born=performance.now();$('talk').hidden=false;$('talk').scrollTop=0};
const box=(t,p,b=[['好','',hush]])=>talk(`<h2 id="kt">${t}</h2><p>${p}</p>`,b);
const INTRO=[['領完年終，你離職了','三月。你在雲林租了兩塊田，存款剩不多，經驗零。地主問你會種什麼，你說：「地瓜葉？」他點點頭：「好，那個種不死。」'],['菜會自己長、自己賣','收成後自動賣掉，再自動種下一批。你要做的是把錢花在對的地方。<br>點一下田，狐狸會跑去澆水。拖一下畫面，可以繞著農場看。']];
const intro=(i=0)=>box(...INTRO[i],[[i<1?'繼續':'開工','',()=>{if(i<1)intro(i+1);else{S.intro=1;hush();save()}}]]);
const card=c=>{const x=C[c];talk(`${veg(c,0,'hero')}<h2 id="kt">學會種${x.n}了</h2><p>${x.fact}</p><p>怎麼挑：${x.pick}</p><p class="note">${x.pk[0]}～${x.pk[x.pk.length-1]} 月盛產　來源：<a href="${encodeURI(x.src[1])}" target="_blank" rel="noopener">${x.src[0]}</a></p>`,[['記起來',S.seen[c]?'':'知識點 +10',()=>{if(!S.seen[c]){S.seen[c]=1;S.kp+=10}hush();draw()}]])};
const askEv=()=>{const e=EV.find(e=>e.id===S.ev);if(!e){S.ev=null;return}talk(`<p class="note">${e.from}</p><h2 id="kt">${e.t}</h2><p>${e.d}</p>`,e.c.map((c,i)=>[c[0],c[1](),()=>{if(S.ev!==e.id){hush();return}const r=choose(i);save();draw();box(e.t,r,[['知道了','',hush]])}]))};

/* 田上面的小字 */
const pop=(h,p,k='')=>{if(!p||$('fl').childElementCount>10)return;const e=document.createElement('span');e.className='pop '+k;e.style.left=p[0]+'px';e.style.top=p[1]+'px';e.textContent=h;$('fl').append(e);setTimeout(()=>e.remove(),1200)};
let quiet=false;const lastP=[],sumP=[];
onSell=(p,v)=>{if(quiet||document.hidden)return;const i=S.plots.indexOf(p),n=performance.now();sumP[i]=(sumP[i]||0)+v;if(n-(lastP[i]||0)<900)return;lastP[i]=n;if(FARM.ok){snd('crop');FARM.crop(i);pop('+$'+fmt(sumP[i]),FARM.at(i))}sumP[i]=0;
 if(!S.gr&&S.hv>5&&n>grAt){S.gr=C[p.c].id;grAt=1/0}};let grAt=0;

/* 挑菜 */
const pickVeg=()=>{const c=ci(S.gr);if(c<0){S.gr=null;return}const x=C[c],bad=x.bad.map((_,i)=>i+1).sort(()=>Math.random()-.5).slice(0,2),o=[0,...bad].sort(()=>Math.random()-.5),end=()=>{S.gr=null;grAt=performance.now()+(S.eye[c]>=3?9e4:5e4)};
 talk(`<p class="note">這批要出貨了，幫忙分級</p><h2 id="kt">哪一份${x.n}最好？</h2><div class="pick">${o.map((d,i)=>`<button id="c${i}" aria-label="第 ${i+1} 份">${veg(c,d)}<span></span></button>`).join('')}</div><p id="why"></p>`,[['不挑了，照普通價賣','',()=>{end();hush();draw()}]]);
 o.forEach((d,i)=>$('c'+i).onclick=()=>{if(performance.now()-born<300)return;const ok=!d;o.forEach((e,j)=>{const b=$('c'+j);b.onclick=null;b.lastChild.textContent=e?x.bad[e-1]:'最好';if(!e)b.className='ok';else if(j===i)b.className='no'});let r=0;S.kp+=ok?5:1;if(ok){S.eye[c]++;r=Math.max(base(c)*3,pay(1));earn(r)}end();
  $('why').innerHTML=(ok?`挑對了，多賣 $${fmt(r)}，知識點 +5。<br>`:'可惜，這批照普通價賣。知識點 +1。<br>')+x.pick+(S.eye[c]===3&&ok?`<br>眼力練成了，${x.n}以後收入 ×1.25。`:ok&&S.eye[c]<3?`<br>再挑對 ${3-S.eye[c]} 次，眼力就練成了。`:'');$('k0').textContent='收工';$('k0').onclick=()=>{hush();draw()};snd(ok?'win':'bad');if(ok&&FARM.ok)FARM.joy();save();draw()})};

/* 分頁 */
const row=(id,t,ic)=>`<div class="row" id="${id}">${ic}<div><strong>${t}</strong> <b id="${id}l"></b><p id="${id}d"></p></div><button class="buy" id="${id}b"></button></div>`;
$('crops').innerHTML=C.map((c,i)=>`<div id="w_${i}"><div class="row" id="c_${i}">${veg(i)}<div><strong>${c.n}</strong> <b id="c_${i}l"></b> <span id="c_${i}t"></span><p id="c_${i}d"></p><span class="bar"><i id="c_${i}p"></i></span></div><button class="buy" id="c_${i}b"></button></div><div class="shop" id="s_${i}" hidden><span id="s_${i}i"></span><p id="s_${i}d"></p><button class="buy g" id="s_${i}b"></button></div></div>`).join('');
$('ups').innerHTML=U.map((x,i)=>row('u_'+i,x.n,thing(BI[x.id]))).join('');$('labs').innerHTML=RS.map((x,i)=>row('r_'+i,x.n,thing([25,26,32,33][i]))).join('');
const fl={};function fx(id,n,t=' 級'){const b=$(id+'b');b.classList.remove('hit');void b.offsetWidth;b.classList.add('hit');let f=fl[id];if(f){clearTimeout(f.t);f.n+=n}else{f=fl[id]={n,e:document.createElement('span')};$(id).append(f.e)}f.e.textContent=`+${f.n}${t}`;f.e.className='';void f.e.offsetWidth;f.e.className='fly';f.t=setTimeout(()=>{f.e.remove();delete fl[id]},900)}
const joy=()=>FARM.ok&&FARM.joy();
const BUY={c_:i=>{const l=S.lv[i],n=buyCrop(i);if(!n)return 0;if(!l){snd('win');joy();if(!S.seen[i])card(i);else news('開始種'+C[i].n)}else{fx('c_'+i,n);const m=Math.floor(S.lv[i]/25);if(m>Math.floor(l/25)){news(`${C[i].n} ${m*25} 級`,'這種菜的收入翻倍。'+(SHLV.includes(m*25)?'下面可以開店了。':''));joy();snd('win')}else snd('up')}return n},
 s_:i=>{const t=S.sh[i],n=buyShop(i);if(n){snd('shop');joy();news(SHOP[C[i].id][t][0]+'開張了',shopD(i,t)+'。')}return n},
 u_:i=>{const n=buyUp(i);if(n){fx('u_'+i,1,U[i].id==='land'?' 塊':' 級');snd('up');if(U[i].max===1)joy();if(FARM.ok)FARM.shake(U[i].id)}return n},r_:i=>{const n=buyRs(i);if(n){fx('r_'+i,1);snd('up')}return n}};
const buy=(k,i)=>{const n=BUY[k](i);if(n){draw();save()}return n};
let hold=0,held=false;const stop=()=>{clearTimeout(hold);hold=0};
for(const[k,a]of[['c_',C],['s_',C],['u_',U],['r_',RS]])a.forEach((_,i)=>{const b=$(k+i+'b');b.onclick=()=>buy(k,i);b.onpointerdown=()=>{stop();if(k==='s_'||k==='c_'&&!S.lv[i])return;const go=()=>{held=true;hold=buy(k,i)&&$('talk').hidden?setTimeout(go,95):0};hold=setTimeout(go,380)}});
addEventListener('pointerdown',()=>{held=false},true);for(const e of['pointerup','pointercancel','touchend','touchcancel'])addEventListener(e,stop,true);addEventListener('blur',stop);
addEventListener('click',e=>{if(held){held=false;e.stopPropagation();e.preventDefault()}},true);addEventListener('contextmenu',e=>{if(!e.target.closest('textarea'))e.preventDefault()});
/* 擋掉 iOS 連點放大 */
{let up=0,sx=0,sy=0;const no=e=>e.preventDefault(),o={passive:false};document.addEventListener('gesturestart',no,o);document.addEventListener('dblclick',no);document.addEventListener('touchstart',e=>{const t=e.changedTouches[0];sx=t.clientX;sy=t.clientY},{passive:true});document.addEventListener('touchend',e=>{const n=performance.now(),q=n-up<400,t=e.changedTouches[0];up=n;if(!q||!e.cancelable||e.target.closest('textarea,a,canvas')||Math.hypot(t.clientX-sx,t.clientY-sy)>10)return;e.preventDefault();e.target.closest('button,#sh')?.click()},o)}
let tab=0,page=0;
const show=n=>{tab=n;for(let i=0;i<5;i++){$('p'+i).hidden=i!==n;$('t'+i).setAttribute('aria-selected',i===n)}$('body').scrollTop=0;if(n===3)sub(page);draw()};
for(let i=0;i<5;i++)$('t'+i).onclick=()=>show(i);
document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{S.buy=+b.dataset.n;draw()});
[0,4,3,4].forEach((t,i)=>$('res').children[i].onclick=()=>{if(i===0||i===1)return term(i?'每秒收入':'菜色');if(i===2)return term('知識點');term('名聲')});

/* 種什麼 */
let man=false;const HALF={s:['夏天','4～9 月',[5,6,7]],w:['冬天','10～3 月',[11,0,1]]},fit=(c,k)=>Math.round(HALF[k][2].reduce((a,m)=>a+suit(c,m),0)/3);
const planHtml=()=>{const m=mon(),cur=m>=9||m<3?'w':'s',line=k=>{const n={};S.plots.forEach(p=>n[p[k]]=(n[p[k]]||0)+1);return`<div class="pl"><span>${HALF[k][0]}種</span>${Object.entries(n).sort((a,b)=>b[1]-a[1]).map(([c,x])=>`<em aria-label="${C[c].n} ${x} 塊">${veg(+c)}${x>1?x:''}</em>`).join('')}</div>`};
 if(S.auto)return line(cur).replace(/^<div class="pl"><span>.*?<\/span>/,'<div class="pl" style="margin:0"><span style="width:auto">現在種</span>').replace(/<\/div>$/,`<button id="mn">自己排</button></div>`);let h=`<h3>種 ${kinds()} 種菜，菜色 ${X(varX())}<button id="mn">自動排</button></h3>`;
 return h+['s','w'].map(k=>`<div class="pl">${HALF[k][0]}（${HALF[k][1]}）${k===cur?'現在':''}</div><div class="pk">${C.map((c,i)=>{if(!S.lv[i])return'';const on=S[k==='s'?'sum':'win'].includes(i),n=S.plots.filter(p=>p[k]===i).length,f=fit(i,k);return`<button data-k="${k}" data-c="${i}" class="${'nk '[f]}" aria-pressed="${on}">${veg(i)}${c.n}<u>${['反季','普通','當季'][f]}</u>${on?`<em>${n}</em>`:''}</button>`}).join('')}</div>`).join('')};
$('plan').addEventListener('click',e=>{if(e.target.id==='mn'){S.auto=S.auto?0:1;if(S.auto){autoPlan();news('改成自動排','換季、租新田、學會新菜時，都會重新排好。')}else news('改成自己排','點亮的菜會平均分到每塊田。');draw();return}const b=e.target.closest('[data-k]');if(!b)return;const a=S[b.dataset.k==='s'?'sum':'win'],c=+b.dataset.c,i=a.indexOf(c);if(i>=0){if(a.length===1){news('至少要種一種','先點亮別的，再關掉這個。');return}a.splice(i,1)}else{if(a.length>=S.plots.length){news('田不夠分','先關掉一種，或多租一塊田。');return}a.push(c);snd('up')}assign();save();draw()});
$('crops').addEventListener('click',e=>{const p=e.target.closest('.row>.sp');if(!p)return;const i=[...$('crops').children].indexOf(p.closest('.row').parentNode);if(!S.lv[i])return;if(u('help')){S.main=i;news('主力作物換成'+C[i].n,'幫手會優先升級它，每次最多花手上的一成。');save();draw()}else card(i)});

/* 名詞：一個詞只代表一個數字。改文案或數值前先看這裡 */
const TERMS=[['等級','花錢升。決定每次收成的基本收入，每 25 級收入翻倍。',()=>`最高 ${Math.max(...S.lv)} 級`],['收成','菜長滿一次，自動賣掉，換成錢。',()=>`累計 ${int(S.hv)} 次`],['熟練','每收成一次就更熟練一點，那種菜之後每次賣更多錢。不用花錢，搬家後歸零。',()=>{let b=0;C.forEach((_,i)=>{if(practice(i)>practice(b))b=i});return`最熟的是${C[b].n}，${X(practice(b))}`}],['當季、普通、反季','當季長得快、品質好。反季長得慢，但市場上少，單價比較高。三種算下來，當季最賺。',()=>`現在 ${mon()+1} 月`],['菜色','田裡同時種幾種菜。每多一種，所有作物收入 +15%。',()=>`${kinds()} 種，${X(varX())}`],['行情','同一種菜種太多塊會跌價，缺貨時會漲價。',()=>`多種一塊跌約 ${Math.round(glut()*100)}%`],['每秒收入','所有田加上蔬菜箱，平均每秒賺多少。',()=>'$'+fmt(perMonth()/MS)],['水壺','點田澆水，用掉一格，長快四成。夏天加倍，雨天不用澆。',()=>`${Math.floor(S.wt)} / ${wmax()} 格`],['眼力','同一種菜挑對 3 次就練成，那種菜收入 ×1.25。搬家也還在。',()=>`練成 ${S.eye.filter(e=>e>=3).length} 種`],['店','作物到 25 級、100 級各能開一間。每間店的加成不一樣。',()=>`開了 ${S.sh.reduce((a,b)=>a+b,0)} 間`],['知識點','挑菜、遇見動物、學會新作物拿到。拿來做研究，搬家也還在。',()=>int(S.kp)+' 點'],['累計收入','在這個地方總共賺了多少，花掉的也算。',()=>'$'+fmt(S.tot)],['名聲','搬家時用累計收入換。每一點讓所有作物收入 +5%，一直有效。',()=>`${int(S.fame)} 點，${X(fameX())}`],['招牌作物','每個地方有一種。在當地種，收入 ×3。',()=>S.at===4?'四種都是':C[ci(PL[S.at].sig)].n],['圖鑑加成','收滿一頁，所有作物收入 ×1.2，一直有效。',()=>X(pageX())]];
const term=n=>{const t=TERMS.find(t=>t[0]===n);box(t[0],`${t[1]}<br><span class="big" style="margin-top:8px">${t[2]()}</span>`)};
function sub(n){page=n;for(let i=0;i<4;i++)$('b'+i).setAttribute('aria-pressed',i===n);const k=new Date().getMonth()+1;let h='';
 if(n===0){const pg=(i,b)=>`<h2>${PAGE[i][0]}　${PAGE[i][1]()} / ${PAGE[i][2]}</h2><div class="gal">${b}</div>`;h=`<p class="note">收滿一頁，所有作物收入 ×1.2。搬家也還在。</p>`+pg(0,C.map((c,i)=>`<button data-g="c${i}" class="${S.seen[i]?'':'no'}">${veg(i)}${S.seen[i]?c.n:'？'}</button>`).join(''))+pg(2,AN.map(a=>`<button data-g="a${a[0]}" class="${S.an[a[0]]?'':'no'}">${anPic(a[0])}${S.an[a[0]]?a[1]:'？'}</button>`).join(''))+pg(1,C.map((c,i)=>[0,1].map(t=>`<button data-g="s${i}_${t}" class="${S.shE[i]>t?'':'no'}">${shopPic(i,t)}${S.shE[i]>t?SHOP[c.id][t][0]:c.n+' '+SHLV[t]+' 級'}</button>`).join('')).join(''))+pg(3,PL.map((p,i)=>`<button data-g="p${i}" class="${S.best>i?'':'no'}">${veg(ci(p.sig))}${S.best>i?p.n:'？'}</button>`).join(''))}
 if(n===1){const a=C.filter(c=>c.pk.includes(k)),z=C.filter(c=>!c.pk.includes(k));h=`<h2>現在是 ${k} 月，這些正當季</h2><p class="note">真的去買菜時可以對照。遊戲裡，這個月當季的菜單價 +10%。</p>${a.map(c=>`<div class="row" style="grid-template-columns:72px minmax(0,1fr)">${veg(C.indexOf(c),0).replace('class="sp "','class="sp" data-x')}<div><strong>${c.n}</strong><p style="color:var(--ink)">${c.pick}</p><p>不要買：${c.bad.join('、')}</p></div></div>`).join('')}<h2>不是盛產期</h2><p class="note">${z.map(c=>`${c.n}（盛產 ${c.pk[0]}～${c.pk[c.pk.length-1]} 月）`).join('、')}</p>`}
 if(n===2)h=`<p class="note">遊戲裡一個詞只有一個意思。看不懂的，回來這裡查。</p><dl>${TERMS.map(t=>`<dt>${t[0]}　<span class="tag">${t[2]()}</span></dt><dd>${t[1]}</dd>`).join('')}</dl>`;
 if(n===3){S.unread=0;h=MSG.filter(x=>S.log.includes(x[0])).sort((a,b)=>S.log.indexOf(b[0])-S.log.indexOf(a[0])).map(x=>`<div class="msg"><strong>${x[1]}</strong>${x[2]}</div>`).join('')||'<p class="note">還沒有訊息。</p>'}$('book').innerHTML=h}
for(let i=0;i<4;i++)$('b'+i).onclick=()=>{sub(i);draw()};
$('book').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g,k=g[0],v=g.slice(1);
 if(k==='c'){if(S.seen[+v]){const x=C[+v];talk(`${veg(+v,0,'hero')}<h2 id="kt">${x.n}</h2><p>${x.fact}</p><p>怎麼挑：${x.pick}</p><p class="note">供應：${x.sp}　來源：<a href="${encodeURI(x.src[1])}" target="_blank" rel="noopener">${x.src[0]}</a></p>`,[['關閉','',hush]])}else box('還沒學會',C[+v].at?`搬到${PL[C[+v].at].n}之後才學得到。`:'到「作物」分頁，存夠錢就能學。')}
 if(k==='a'){const a=AN.find(a=>a[0]===v);S.an[v]?talk(`${anPic(v,'hero')}<h2 id="kt">${a[1]}</h2><p>${a[2]}</p><p class="note">見過 ${S.an[v]} 次</p>`,[['關閉','',hush]]):box('還沒遇見',a[3]?'只會出現在宜蘭、南投，還有你自己的地。':'牠們會自己來田邊，停大約一分鐘。')}
 if(k==='s'){const[c,t]=v.split('_').map(Number);talk(`${shopPic(c,t,'hero'+(S.shE[c]>t?'':' no'))}<h2 id="kt">${S.shE[c]>t?SHOP[C[c].id][t][0]:'還沒開過'}</h2><p>${S.shE[c]>t?shopD(c,t)+'。':`${C[c].n}升到 ${SHLV[t]} 級就能開。`}</p>`,[['關閉','',hush]])}
 if(k==='p')box(PL[+v].n,S.best>+v?PL[+v].done:'還沒在這裡站穩腳步。')});

/* 搬家 */
const movePage=()=>{const g=fameGain(),p=place(),ok=S.at<4&&stood();let h=`<h2>現在在${p.n}</h2><p class="note" style="font-size:15px">${p.rule}</p>`;
 if(S.at<4)h+=`<p style="margin-top:8px">站穩腳步：累計收入 $${fmt(Math.min(S.tot,p.need))} / $${fmt(p.need)}</p><span class="bar" style="height:12px;border-radius:6px"><i style="width:${Math.min(1,Math.max(0,Math.log10(1+S.tot/100)/Math.log10(1+p.need/100)))*100}%;background:var(--sun)"></i></span>`;
 h+=`<h2>搬家可以換到</h2>${g?`<b class="big">名聲 +${int(g)}</b><p class="note">所有作物收入加成 ${X(fameX())} → ${X(fameX(S.fame+g))}，一直有效。</p>`:`<p class="note">累計收入到 $${fmt(MOVE)} 才能搬，現在 $${fmt(S.tot)}。</p>`}`;
 h+=ok?`<button class="buy wide" data-m="${S.at+1}">${S.at<3?`搬去${PL[S.at+1].n}`:'回雲林'}</button>`:'';h+=`<button class="buy wide ${ok?'alt':''}" data-m="${S.at}" ${g?'':'disabled'}>${S.at===4?'重新種一輪，拿名聲':`在${p.n}換塊地重來，拿名聲`}</button>`;
 h+=`<p class="note">歸零：存款、作物等級、熟練、設備、店。<br>留著：名聲、研究、眼力、圖鑑。</p><h2>四個地方</h2>`;
 h+=PL.map((q,i)=>{const d=S.best>i,o=S.at===i;return`<div class="st ${o?'on':d?'ok':''}"><i>${i+1}</i><div><strong>${d||o||i<=S.best?q.n:'？？'}</strong>${o?' <span class="tag k">現在</span>':d?' <span class="tag">站穩了</span>':''}<p>${d||o?q.ruleS+'。招牌作物：'+C[ci(q.sig)].n:'先在前一個地方站穩腳步。'}</p><p>獎勵：${q.gift}</p>${S.end&&!o?`<button class="buy alt" data-m="${i}" style="min-height:44px;padding:0 16px" ${g?'':'disabled'}>搬過去</button>`:''}</div></div>`}).join('');
 if(S.end&&S.at!==4)h+=`<button class="buy wide" data-m="4" ${g?'':'disabled'}>回自己的地</button>`;return h};
$('p4').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const to=+b.dataset.m,g=fameGain();if(!g)return;const same=to===S.at,nx=to===4&&!S.end&&S.at===3;
 box(same?'換塊地重來？':to===4?'回雲林？':`搬去${PL[to].n}？`,`名聲 +${int(g)}，所有作物收入加成 ${X(fameX())} → ${X(fameX(S.fame+g))}。存款、等級、熟練、設備和店會歸零。${!same&&to<4?`<br><br>${PL[to].rule}`:''}`,[['出發','',()=>{hush();go(to,nx)}],['先不走','',hush]])});
function go(to,ending){const from=S.at,done=from<4&&S.best<=from&&stood();if(!move(to))return;if(ending)S.end=1;grAt=performance.now()+3e4;joy();snd('win');show(0);save();
 if(ending)return finale();
 if(done)box(PL[from].n+'，站穩腳步了',`${PL[from].done}<br><br>獎勵：${PL[from].gift}。`,[[to===from?'繼續種':'出發去'+PL[to].n,'',()=>{hush();if(to!==from)box('到'+PL[to].n+'了',`${PL[to].rule}<br><br>這裡的招牌作物是<strong style="color:var(--hot)">${C[ci(PL[to].sig)].n}</strong>，在當地收入 ×3。`)}]]);
 else news('重新開始','收入加成變成 '+X(fameX())+'。')}
/* 結局 */
const TALE=['你開著那台藍綠色小貨車回到雲林。後面是四個地方的土，褲管上也是。','地主在田邊等你，這次不是來收租。他說：「我兒子不種。你要的話，算你便宜。」','簽名的時候，你的手機響了。是前主管。你讓它響完。','三月，田裡來了第一個學徒。他領完年終，離職了。你認得他，他以前坐你隔壁。','你問他會種什麼。他想了想：「地瓜葉？」','你點點頭。「好，那個種不死。」'];
function finale(i=0){$('app').classList.add('look');FARM.ok&&FARM.size();$('tale').hidden=false;set($('tt'),TALE[i]);$('tn').textContent=i<TALE.length-1?'繼續':'回去種田';$('tn').onclick=()=>{if(i<TALE.length-1)return finale(i+1);$('tale').hidden=true;$('app').classList.remove('look');FARM.ok&&FARM.size();box('離職去種田，完',`從離職到現在，你收成了 ${int(S.hv)} 次，搬了 ${S.moves} 次家。<br><br>接下來是你自己的地，可以一直種下去。四種招牌作物的收入都是 ×3。也可以隨時搬回任何一個地方。`)}}

/* 設定 */
const seg=(id,a,cur,f)=>{$(id).innerHTML=a.map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==cur()}">${t}</button>`).join('');$(id).onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;f(+b.dataset.v);seg(id,a,cur,f)}};
const quality=()=>{if(FARM.ok){FARM.low=low;FARM.size()}};
/* 音樂：0 關 1 小 2 中 3 大。關掉再開，會回到上次的音量 */
let mus=2,lastMus=2,amb=1;const num=(k,d)=>{const v=get(KEY+k);return v===null||!(+v>=0)?d:+v},tune=()=>{window.MU?.set(mus,amb);$('tune').classList.toggle('off',!mus);$('ns').toggleAttribute('hidden',!!mus);$('tune').setAttribute('aria-pressed',!!mus);put(KEY+'-mus',mus);put(KEY+'-amb',amb)};
const setMus=v=>{if(v)lastMus=v;mus=v;tune();window.MU?.wake()};$('tune').onclick=()=>{setMus(mus?0:lastMus);news(mus?'音樂開':'音樂關')};
$('gear').onclick=()=>{seg('o_mus',[[0,'關'],[1,'小'],[2,'中'],[3,'大']],()=>mus,setMus);seg('o_amb',[[1,'開'],[0,'關']],()=>amb,v=>{amb=v;tune();window.MU?.wake()});seg('o_snd',[[1,'開'],[0,'關']],()=>sfx,v=>{sfx=v;put(KEY+'-sfx',v);snd('win')});seg('o_low',[[0,'一般'],[1,'省電']],()=>low?1:0,v=>{low=!!v;put(KEY+'-low',v);quality()});tests();$('stat').textContent=`${VER}　玩了 ${Math.floor(S.tm/3600)} 小時 ${Math.floor(S.tm%3600/60)} 分（含離線），總共賺了 $${fmt(S.life)}`;$('set').hidden=false;$('set').scrollTop=0};
$('sx').onclick=()=>{$('set').hidden=true;save();draw()};
function tests(){const T=test?[['快轉 10 分',()=>{quiet=true;for(let i=0;i<600;i++)tick(1,false);quiet=false}],['存款 ×100',()=>{S.cash=Math.max(1e4,S.cash*100)}],['可以搬家',()=>{S.tot=Math.max(S.tot,S.at<4?PL[S.at].need:1e21)}],['來一隻動物',()=>{S.vi=null;S.hv=99;S.viAt=1;rollGuest()}],['來一則訊息',()=>{S.ev=null;S.hv=99;S.evAt=-9;for(let i=0;i<30&&!S.ev;i++)rollEvent()}],['下一季',()=>{for(let i=0;i<90;i++)tick(1,false)}],['全部蓋好',()=>{S.lv=C.map((_,i)=>known(i)?110:0);S.sh=C.map((_,i)=>known(i)?2:0);while(S.plots.length<9)addPlot();S.u.land=9;Object.assign(S.u,{soil:9,mk:8,cold:1,green:1,sense:5,box:1,brand:5,trace:1,drain:3,help:1});autoPlan()}],...PL.map((p,i)=>['到'+p.n,()=>{S.best=Math.max(S.best,i);S.at=i;autoPlan()}]),['看結局',()=>{S.best=4;S.at=4;S.end=1;$('set').hidden=true;finale()}],['離開測試',()=>{const d=JSON.parse(get(KEY)||'null');test=false;S=fresh();if(valid(d)){adopt(d);seen=Date.now()}else S.plots.forEach(plant);news('回到原本的進度')}]]:[['進入測試',()=>{save();test=true;news('進入測試模式','按下面的按鈕，會直接回到農場看結果。')}]];
 $('tst').innerHTML=T.map((t,i)=>`<button data-i="${i}">${t[0]}</button>`).join('');$('tst').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const n=T[+b.dataset.i];n[1]();if(n[0]==='進入測試'){tests();draw();return}if(n[0]!=='看結局'&&n[0]!=='離開測試')news(n[0],'好了。');$('set').hidden=true;stg=stage();tests();draw()}}
$('exp').onclick=()=>{save();$('code').value=btoa(JSON.stringify(S));$('code').select();const f=()=>news('請手動複製框裡的代碼');navigator.clipboard?navigator.clipboard.writeText($('code').value).then(()=>news('已複製存檔代碼')).catch(f):f()};
$('imp').onclick=()=>{try{const d=JSON.parse(atob($('code').value.trim()));if(!valid(d))throw 0;adopt(d);test=false;seen=Date.now();stg=stage();save();news('已讀取存檔');$('set').hidden=true;draw()}catch(e){news('代碼不完整','請重新複製一次。')}};
let arm=0;$('wipe').onclick=()=>{if(arm){clearTimeout(arm);arm=0;test=false;S=fresh();S.plots.forEach(plant);stg=1;grAt=performance.now()+3e4;$('wipe').textContent='全部重來';save();$('set').hidden=true;show(0)}else{$('wipe').textContent='再按一次確認';arm=setTimeout(()=>{arm=0;$('wipe').textContent='全部重來'},3000)}};

/* 農場操作：點、拖、兩指 */
{const P=new Map();let mv=0,d0=0;const c=$('gl'),xy=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 c.addEventListener('pointerdown',e=>{if(!FARM.ok)return;try{c.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,xy(e));if(P.size===1)mv=0;if(P.size===2){const[a,b]=[...P.values()];d0=Math.hypot(a[0]-b[0],a[1]-b[1]);mv=99}});
 c.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a)return;const n=xy(e),dx=n[0]-a[0],dy=n[1]-a[1];P.set(e.pointerId,n);if(P.size===2){const[p,q]=[...P.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);FARM.zoomBy(d/d0);d0=d;return}mv+=Math.hypot(dx,dy);if(mv>9)FARM.turn(dx,dy)});
 const end=e=>{const a=P.get(e.pointerId);if(!a)return;P.delete(e.pointerId);if(e.type==='pointerup'&&mv<=9)tapAt(...a)};c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('wheel',e=>{e.preventDefault();FARM.ok&&FARM.zoomBy(e.deltaY<0?1.1:.91)},{passive:false})}
let wetN=0;
function tapAt(x,y){const h=FARM.hit(x,y);if(!h)return;
 if(h.guest){const g=meet();if(!g)return;const a=AN.find(a=>a[0]===g.id);snd('guest');joy();save();draw();if(g.first)talk(`${anPic(g.id,'hero')}<h2 id="kt">遇見${a[1]}了</h2><p>${a[2]}</p><p>禮物：$${fmt(g.c)}，知識點 +${g.k}</p>`,[['記起來','',hush]]);else news(a[1]+'又來了',`$${fmt(g.c)}，知識點 +${g.k}`);return}
 if(h.field!==undefined&&S.plots[h.field]){const q=water(h.field),p=[x,y-14],n=performance.now();if(q<0){if(n-wetN>1500){wetN=n;pop('下雨了，不用澆',p,'w')}return}if(!q){if(n-wetN>700){wetN=n;snd('empty');pop('水壺空了',p,'w')}return}FARM.water(h.field);snd('water');pop(q>1?'澆水，加倍':'澆水',p,'w');draw();return}
 if(h.field!==undefined&&!$('app').classList.contains('look')){news('還沒租的地','到「農場」多租一塊田。');return}
 if(h.fox){joy();chat(1);return}if(h.shop!==undefined&&S.sh[h.shop]){FARM.shake('shop',h.shop);const t=S.sh[h.shop];news(SHOP[C[h.shop].id].slice(0,t).map(q=>q[0]).join('、'),[...Array(t)].map((_,i)=>shopD(h.shop,i)).join('。')+'。');return}
 if(h.site&&h.site!=='house'&&h.site!=='pond'){const x=U.find(q=>q.id===h.site);if(x&&u(x.id)){FARM.shake(h.site);news(x.n+(x.max>1?' '+u(x.id)+' 級':''),x.d+'。')}}}
$('look').onclick=()=>{const on=$('app').classList.toggle('look');if(FARM.ok){FARM.reset();if(on)FARM.zoomBy(1.2);FARM.size()}if(on)news('拖著轉，兩指放大')};

/* 狐狸說話 */
const TALK=[['今天沒有會議。','手機訊號一格，剛剛好。','這裡的截止日是颱風。','老闆是天氣，不能請假。','隔壁大哥說我種得很有創意。','褲子口袋裡還有以前的識別證。'],['冬天的白菜最甜。','今天的風，適合曬菜乾。'],['有梅子的味道，要下雨了。','菜苗也想慢慢來。'],['太陽比前主管還早上工。','下午一點，連狗都不出門。'],['中秋過後，可以種蒜頭了。','葉子黃得剛剛好，菜的不行。']];
let tl=0,sayT=0,line='';function chat(f){const q=TALK[0].concat(TALK[sea(mon())+1]);if(f||Math.random()<.55){line=q[Math.floor(Math.random()*q.length)];sayT=performance.now()+4500;set($('say'),line)}tl=performance.now()+24e3}

/* 畫面更新 */
{const p=(r,a)=>[22+r*Math.sin(a),22-r*Math.cos(a)];$('ring').innerHTML=[...Array(12)].map((_,i)=>{const a=i*Math.PI/6+.05,b=(i+1)*Math.PI/6-.05;return`<path d="M${p(17,a)}A17 17 0 0 1 ${p(17,b)}" stroke="${['#7fb2d6','#f08fae','#f2b21f','#dd7a35'][sea(i)]}" stroke-width="6" fill="none"/>`}).join('')+'<g id="hand"><circle cx="22" cy="5" r="5" fill="#1d3328" stroke="#fff" stroke-width="2"/></g>'}
$('dial').onclick=()=>{const k=mon(),a=C.map((c,i)=>i).filter(i=>S.lv[i]&&suit(i)===2),n=C.map((c,i)=>i).filter(i=>S.lv[i]&&suit(i)===0);talk(`<h2 id="kt">${k+1} 月，${SEN[sea(k)]}</h2><p>${rainy()?'正在下雨，不用澆水，菜長得比較快。':k>=6&&k<=8?'天氣熱，澆水效果加倍。':'出太陽。'}</p><p>現在當季</p><div class="gal">${a.map(i=>`<button disabled>${veg(i)}${C[i].n}</button>`).join('')||'<p class="note">你會種的都不當季</p>'}</div>${n.length?`<p class="note">反季：${n.map(i=>C[i].n).join('、')}</p>`:''}<p class="note">第 ${Math.floor(S.mo/12)+1} 年。一年大約 6 分鐘。</p>`,[['關閉','',hush]])};
const gainS=(c,n)=>{const v=cropPay(c);return v*(perLv(S.lv[c]+n)/perLv(S.lv[c])-1)};
$('gq').onclick=()=>{const g=G[S.goal];if(g&&g[5]!==undefined)show(g[5])};
$('gb').onclick=()=>{const g=G[S.goal];if(!g||g[2]()<g[3])return;const v=prize(g);earn(v);S.goal++;news('領到 $'+fmt(v));snd('coin');joy();save();draw()};
$('ask').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;b.dataset.a==='t'?($('gear').click(),$('lab9').scrollIntoView()):b.dataset.a==='e'?askEv():pickVeg()});
const PHONE='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/></svg>';
function draw(){const k=mon(),st=stage(),pm=perMonth();set($('v0'),VER+(test?' 測試':''));
 set($('cash'),'$'+fmt(S.cash));set($('inc'),'$'+fmt(pm/MS));set($('kp'),int(S.kp));set($('fame'),S.fame?X(fameX()):'0');set($('mo'),k+1+' 月');set($('se'),place().n+(rainy()?'　下雨':'　'+SEN[sea(k)]));$('hand').setAttribute('transform',`rotate(${(S.mo%12)*30} 22 22)`);
 set($('ct'),rainy()?'下雨，不用澆':`水壺 ${Math.floor(S.wt)} / ${wmax()}`);$('cp').style.width=S.wt/wmax()*100+'%';$('cp').parentNode.hidden=rainy();
 const g=G[S.goal];if(g){const v=g[2](),ok=v>=g[3];set($('gt'),g[0]);set($('gh'),ok?'完成了':g[1]+(g[3]>1&&g[3]<1e6?`（${v<10&&v%1?v.toFixed(1):fmt(v)} / ${fmt(g[3])}）`:''));$('gp').style.width=Math.min(1,g[3]>1e5?Math.log10(1+v)/Math.log10(1+g[3]):v/g[3])*100+'%';$('gb').hidden=!ok;if(ok)set($('gb'),`領獎<small>$${fmt(prize(g))}</small>`)}else{set($('gt'),S.end?'自己的地，慢慢種':'目標都完成了');set($('gh'),'圖鑑還有沒收齊的嗎？');$('gp').style.width='100%';$('gb').hidden=true}
 const ev=EV.find(e=>e.id===S.ev);set($('ask'),(test?`<button class="chip" data-a="t">${PHONE}測試選單</button>`:'')+(ev?`<button class="chip" data-a="e">${PHONE}${ev.t}</button>`:'')+(S.gr?`<button class="chip" data-a="g">${veg(ci(S.gr))}挑菜</button>`:''));
 $('d1').hidden=!RS.some((x,i)=>rs(x.id)<x.max&&S.kp>=rsCost(i));$('d3').hidden=!S.unread;const fg=fameGain();$('d4').hidden=!(fg&&(S.at<4&&stood()||fameX(S.fame+fg)/fameX()>=1.5));
 if(tab===0){$('plan').hidden=S.lv.filter(l=>l).length<2;$('ms').hidden=S.lv[0]<8&&!S.moves;set($('plan'),planHtml());document.querySelectorAll('[data-n]').forEach(b=>b.setAttribute('aria-pressed',S.buy===+b.dataset.n));const nx=S.lv.findIndex((l,i)=>!l&&known(i));const locked=nx<0?C.findIndex((c,i)=>!known(i)):-1;
  C.forEach((c,i)=>{const id='c_'+i,l=S.lv[i],W=$('w_'+i);W.hidden=!l&&i!==nx&&i!==locked;if(W.hidden)return;if(!l&&!known(i)){set($(id+'l'),'');set($(id+'t'),'');set($(id+'d'),`搬到${PL[c.at].n}才學得到`);set($(id+'b'),'還不能學');$(id+'b').disabled=true;$(id+'p').parentNode.hidden=true;$('s_'+i).hidden=true;return}$(id+'p').parentNode.hidden=!l;
   const n=l?lvN(i):1,q=l?lvCost(i,n):c.c,v=cropPay(i),on=S.plots.some(p=>p.c===i),pl=S.plots.some(p=>p.s===i||p.w===i);set($(id+'l'),l?l+' 級':'');set($(id+'t'),TAG[suit(i)]+(sigX(i)>1?' <span class="tag k">招牌 ×3</span>':'')+(u('help')&&S.main===i?' <span class="tag k">主力</span>':''));
   set($(id+'d'),l?(on?`每秒 $${fmt(v)}　熟練 ${X(practice(i))}`:pl?`另一季才種　熟練 ${X(practice(i))}`:'田裡沒有種'):`盛產 ${c.pk[0]}～${c.pk[c.pk.length-1]} 月`);$(id+'p').style.width=l%25*4+'%';
   set($(id+'b'),l?`升 ${n} 級<small>$${fmt(q)}</small>${on?`<small>每秒 +$${fmt(gainS(i,n))}</small>`:''}`:`學會種<small>$${fmt(q)}</small>`);$(id+'b').disabled=S.cash<q;
   const t=S.sh[i],s=$('s_'+i),vis=l&&t<2&&l>=SHLV[t]-10;s.hidden=!vis;if(vis){const o=shopOpen(i),k2=shopCost(i,t);set($('s_'+i+'i'),shopPic(i,t));set($('s_'+i+'d'),`${SHOP[c.id][t][0]}<br>${shopD(i,t)}`);set($('s_'+i+'b'),o?`開店<small>$${fmt(k2)}</small>`:`${SHLV[t]} 級開放`);$('s_'+i+'b').disabled=!o||S.cash<k2}})}
 if(tab===1){U.forEach((x,i)=>{const id='u_'+i,l=u(x.id),mx=l>=x.max,lk=(x.st||1)>st;set($(id+'l'),x.max>1&&l?l+(x.id==='land'?' 塊':' 級'):'');set($(id+'d'),x.d);set($(id+'b'),mx?'完成':lk?`還沒開放<small>${STAGE[x.st]}</small>`:`${x.id==='land'?'租下':x.max===1?'買':'升級'}<small>$${fmt(x.f(l))}</small>`);$(id+'b').disabled=mx||lk||S.cash<x.f(l)});RS.forEach((x,i)=>{const id='r_'+i,l=rs(x.id),mx=l>=x.max;set($(id+'l'),l?l+' 級':'');set($(id+'d'),x.d);$(id+'b').className='buy g';set($(id+'b'),mx?'完成':`研究<small>${rsCost(i)} 知識點</small>`);$(id+'b').disabled=mx||S.kp<rsCost(i)})}
 if(tab===2)set($('p2'),`<h2>今天的行情</h2><p class="note">100% 是平均價。同一種菜種越多塊越便宜。</p>`+C.map((c,i)=>S.lv[i]?[c,price(i),i]:0).filter(Boolean).sort((a,b)=>b[1]-a[1]).map(([c,v,i])=>{const e=evx(i),w=[];if(e>1)w.push('最近缺貨或熱賣');if(e<1)w.push('大家都在種，崩盤中');if(suit(i)===0)w.push('反季，量少價高');if(suit(i)===2&&e===1)w.push('當季，量多價平');if(nOf(i)>3)w.push(`你種了 ${nOf(i)} 塊，有點多`);if(inMonth(i))w.push('現實這個月盛產 +10%');return`<div class="pr">${veg(i)}<strong>${c.n}</strong><span class="bar"><i style="width:${Math.min(100,v/3*100)}%"></i></span><b>${Math.round(v*100)}%</b><p>${w.join('，')}</p></div>`}).join('')+(u('box')?`<h2>蔬菜箱訂閱</h2><b class="big">${fmt(S.subs)} / ${fmt(subCap())} 戶</b><p class="note">每月 $${fmt(subPay())}。這個月收了 ${variety()} 種菜，4 種以上訂戶會變多，不到 3 種會流失。</p>`:`<h2>蔬菜箱訂閱</h2><p class="note">${st<3?`累計收入到 $${fmt(NEED[3])} 後開放。`:'到「農場」買下就能開始。'}</p>`));
 if(tab===4)set($('p4'),movePage())}

/* 主迴圈 */
let p0=0,acc=0,sv=0,sl=0,ga=0,stg=1;
const view=()=>{const r=speed()/MS;return{at:S.at,mon:mon(),rain:rainy(),storm:S.typT>S.mo||S.ev==='typ',plots:S.plots.map(p=>({c:p.c,g:p.g,fast:r*SPD[suit(p.c)]/C[p.c].w>.9})),u:S.u,sh:S.sh,guest:S.vi?.id||null,day:(S.tm/110+.38)%1,look:$('app').classList.contains('look')}};
function settle(now){const s=(now-seen)/1e3;seen=now;if(s<1)return;quiet=true;const d=offline(s);quiet=false;if(s>90&&S.intro){const h=Math.floor(s/3600),n=Math.floor(s%3600/60);box('你回來了',`離開 ${h?h+' 小時 ':''}${n} 分，田裡照常收成。<b class="big">+$${fmt(d)}</b>${s>43200?'最多累積 12 小時。':''}`,[['下田','',hush]]);save()}draw()}
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.25,(t-p0)/1e3||0);p0=t;const now=Date.now();if(now-seen>1500)settle(now);else{seen=now;if(S.intro)tick(dt,true)}
 ga+=dt;if(FARM.ok&&!document.hidden&&ga>(low?.062:.03)&&$('set').hidden){FARM.paint(ga,view());ga=0;const q=FARM.guestAt(),h=$('hey');h.hidden=!q;if(q){set(h,(AN.find(a=>a[0]===S.vi?.id)||[])[1]+'來了');h.style.transform=`translate(${q[0]}px,${q[1]}px) translate(-50%,-100%)`}const s=$('say'),on=t<sayT;s.hidden=!on;if(on){const f=FARM.foxAt(),w=$('gl').clientWidth;s.style.transform=`translate(${Math.max(90,Math.min(w-90,f[0]))}px,${Math.max(105,f[1])}px) translate(-50%,-100%)`}}
 acc+=dt;sv+=dt;sl+=dt;if(acc>.2){acc=0;draw()}if(sl>1){sl=0;{const v=view();window.MU?.state({at:v.at,rain:v.rain,storm:v.storm,night:Math.abs(v.day-.5)>.39,kinds:kinds()})}helper();reopen();rollGuest();if(t>tl)chat();const n=mail();if(n.length){news(n[0][1],n[0][2])}if(stage()>stg){stg=stage();if(stg===2)news('加入產銷班了','「農場」多了集貨場、幫手和冷藏車。');if(stg===3)news('可以做自己的品牌了','「農場」多了蔬菜箱、品牌和自動灑水塔。')}else stg=stage();
  if($('talk').hidden&&$('set').hidden&&$('tale').hidden){if(!S.intro)intro();else if(upgraded){upgraded=false;box('農場重新整理過了',`畫面換成立體農場，也多了熟練、開店、動物、搬家和結局。<br><br>你之前的存款、等級和設備都還在。${S.tot>=MOVE?'收入已經夠搬家了，到「搬家」看看。':''}`)}}}
 if(sv>8){sv=0;save()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else draw()});addEventListener('pagehide',save);
function start(d){let s=d&&valid(d.S)?d.S:null;if(!s)try{const l=JSON.parse(get(KEY));if(valid(l))s=l}catch(e){}if(s){adopt(s);seen=Math.min(S.t||Date.now(),Date.now())}else S.plots.forEach(plant);
 mus=Math.min(3,num('-mus',2));lastMus=mus||2;amb=num('-amb',1)?1:0;sfx=num('-sfx',1)?1:0;tune();low=get(KEY+'-low')==='1';FARM.low=low;if(!FARM.init||!FARM.init($('gl')))news('這台裝置畫不出立體農場','遊戲照常可以玩。');new ResizeObserver(()=>FARM.ok&&FARM.size()).observe($('gl'));
 grAt=performance.now()+2e4;tl=performance.now()+9e3;stg=stage();show(0);requestAnimationFrame(frame)}
const hot=window.claude?.hot;hot?.snapshot?.(()=>{save();return test?{}:{S}});if(hot?.ready)hot.ready(start);else start(hot?.data??{});
}
