/* 離職去種田：農場畫面。扁平向量圖，全部用程式畫（SVG），沒有圖片。
   window.FW 是給 ui.js 用的介面，最下面有說明 */
{
const NS='http://www.w3.org/2000/svg',W=400,H=300,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(tag,a={},p)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const lerp=(a,b,t)=>a+(b-a)*t,mix=(c1,c2,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),a=p(c1),b=p(c2);return'#'+a.map((x,i)=>Math.round(lerp(x,b[i],t)).toString(16).padStart(2,'0')).join('')};
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* 田的位置：從中間那排開始租，後排小、前排大，看起來有遠近 */
const ROW=[{y:150,w:70,h:24,dx:78},{y:186,w:80,h:30,dx:88},{y:230,w:90,h:36,dx:99}];
const SLOT=[[1,1],[1,0],[1,2],[0,1],[2,1],[0,0],[0,2],[2,0],[2,2]].map(([r,c])=>{const o=ROW[r];return{x:200+(c-1)*o.dx,y:o.y,w:o.w,h:o.h,r}});
/* 設備蓋在田的兩側：[x, y, 大小] */
const SITE={soil:[38,212,32],cold:[40,262,38],mk:[356,146,38],sense:[362,196,30],green:[356,252,40]};
/* 動物停留的地方 */
const SPOT={egret:[146,212],duck:[256,272],cat:[60,150],dog:[88,206],pheasant:[318,210],kite:[300,66],leopard:[312,286],magpie:[118,98]};
const SEA_GROUND=['#a9c98a','#9fd36f','#8cc95a','#b9c76a'],SEA_TREE=['#5f8f5a','#7cbf6a','#3f8f3f','#b9893a'],sea=k=>k===11||k<2?0:k<5?1:k<8?2:3;

/* 遠景：每個地方不一樣 */
function backdrop(g,at,k){g.innerHTML='';seed=5+at;const t=SEA_TREE[sea(k)];
 if(at===1){mk('path',{d:'M0 100L60 52L110 82L170 38L240 86L290 60L400 98V128H0Z',fill:'#6fa88a'},g);mk('path',{d:'M0 108L80 78L150 104L230 74L320 100L400 86V128H0Z',fill:'#58956f'},g);mk('rect',{x:-50,y:106,width:500,height:22,fill:'#9fd3e8'},g);mk('path',{d:'M318 108Q330 94 344 102Q352 98 360 108Z',fill:'#4f7f6a'},g);
  for(let x=-40;x<440;x+=26)mk('path',{d:`M${x} 118H${x+20}`,stroke:'#d8efff','stroke-width':1.4},g)}
 else if(at===2){mk('path',{d:'M0 96L90 62L160 80L250 46L330 78L400 70V128H0Z',fill:'#8fb3d6'},g);mk('rect',{x:-50,y:102,width:500,height:26,fill:'#a9cf7a'},g);
  for(let i=0;i<10;i++){const x=-6+i*45+rnd()*16,h=34+rnd()*14;mk('path',{d:`M${x} 124Q${x+1} ${124-h/2} ${x} ${124-h}`,stroke:'#9b8a6a','stroke-width':2,fill:'none'},g);for(let a=0;a<6;a++){const r=a/6*Math.PI*2;mk('path',{d:`M${x} ${124-h}q${(Math.cos(r)*10).toFixed(1)} ${(Math.sin(r)*4-4).toFixed(1)} ${(Math.cos(r)*14).toFixed(1)} ${(Math.sin(r)*6+2).toFixed(1)}`,stroke:'#4f9a3c','stroke-width':3,fill:'none','stroke-linecap':'round'},g)}}}
 else if(at===3){[['M-50 84Q100 40 200 70Q300 34 450 66V128H-50Z','#7fae6a'],['M-50 100Q90 66 190 92Q290 64 450 88V128H-50Z','#64a052']].forEach(([d,f])=>mk('path',{d,fill:f},g));
  for(let y=74;y<122;y+=6)mk('path',{d:`M-50 ${y+12}Q100 ${y-14} 200 ${y+8}Q300 ${y-18} 450 ${y+6}`,stroke:'#4f8f3c','stroke-width':1.6,fill:'none',opacity:.5},g);mk('rect',{x:-30,y:72,width:460,height:10,rx:5,fill:'#fff',opacity:.5,class:'mist'},g)}
 else{mk('path',{d:'M-50 104Q120 90 220 100Q320 88 450 98V128H-50Z',fill:'#bfe3c8'},g);mk('rect',{x:-50,y:104,width:500,height:24,fill:'#a6cf6a'},g);
  for(let x=-46;x<450;x+=5)mk('path',{d:`M${x} 126V${106+rnd()*6|0}`,stroke:x%3?'#6fae4a':'#86c05a','stroke-width':2.4},g);
  [60,190,320].forEach(x=>{mk('path',{d:`M${x} 124V76M${x-7} 80H${x+7}`,stroke:'#7a6a5a','stroke-width':2,fill:'none'},g)});mk('path',{d:'M-60 80Q0 86 60 80Q125 88 190 80Q255 88 320 80Q380 86 460 80',stroke:'#5a5a5a','stroke-width':.8,fill:'none'},g)}
 // 兩棵樹，顏色跟著季節
 [[96,126,1],[300,124,.9]].forEach(([x,y,s])=>{mk('rect',{x:x-2,y:y-14*s,width:4,height:14*s,fill:'#7a5b3a'},g);mk('circle',{cx:x,cy:y-20*s,r:11*s,fill:t},g);mk('circle',{cx:x+7*s,cy:y-14*s,r:7*s,fill:t},g)})}

const house=(g,at)=>{const e=mk('g',{transform:'translate(22 140)','data-hit':'house'},g);e.innerHTML='<rect x="-2" y="40" width="58" height="4" rx="2" fill="#000" opacity=".12"/><path d="M2 42V18H50V42Z" fill="#f6f1e6"/><path d="M-3 20L26 2L55 20Z" fill="#d9663b"/><path d="M12 13L38 13L43 17H7Z" fill="#2f5f86" opacity=".85"/><rect x="8" y="24" width="12" height="10" rx="1.5" fill="#cbe7f2"/><rect x="30" y="26" width="11" height="16" rx="1.5" fill="#8a5a3b"/><circle cx="38.5" cy="34" r="1" fill="#ffd45c"/>'+(at===4?'<path d="M50 20V-6" stroke="#5a5a5a" stroke-width="1.6"/><path d="M50 -6H64L60 -1L64 4H50Z" fill="#e4532b"/>':'');g.prepend(e);return e};

let R=null;const FW=window.FW=Object.assign(window.FW||{},{ok:false,low:false});
FW.init=box=>{if(!box||!window.ART)return false;ART.mount();box.innerHTML='';const s=mk('svg',{viewBox:`0 0 ${W} ${H}`,preserveAspectRatio:'xMidYMax slice',class:'farm'},box);
 const defs=mk('defs',{},s);defs.innerHTML='<linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1"><stop id="sk0" offset="0" stop-color="#7ec8ef"/><stop id="sk1" offset="1" stop-color="#c9ecfb"/></linearGradient>';
 mk('rect',{x:-300,y:-300,width:W+600,height:H+300,fill:'url(#skyG)'},s);const stars=mk('g',{opacity:0},s);for(let i=0;i<24;i++)mk('circle',{cx:rnd()*W,cy:rnd()*90,r:.6+rnd()*.8,fill:'#fff'},stars);
 const sun=mk('circle',{r:13,fill:'#ffd45c'},s),moon=mk('path',{d:'M0-10A10 10 0 1 0 8 6A8 8 0 1 1 0-10Z',fill:'#fff6d9'},s);
 const clouds=mk('g',{},s),cl=[0,1,2].map(i=>{const c=mk('g',{},clouds);c.innerHTML='<ellipse cx="0" cy="0" rx="22" ry="8"/><ellipse cx="-10" cy="-5" rx="11" ry="8"/><ellipse cx="9" cy="-7" rx="12" ry="9"/>';return{e:c,x:rnd()*W,y:22+i*20,v:3+rnd()*4,s:.7+rnd()*.6}});
 const back=mk('g',{},s),ground=mk('rect',{x:-300,y:126,width:W+600,height:H,fill:'#9fd36f'},s);
 mk('rect',{x:-300,y:130,width:W+600,height:7,fill:'#d9c49a'},s);const shops=mk('g',{},s),drain=mk('g',{},s),sites=mk('g',{},s);
 const plots=mk('g',{},s),rows=[0,1,2].map(()=>mk('g',{},plots)),bubs=mk('g',{},s),guest=mk('g',{class:'guest','data-hit':'guest'},s),fox=mk('g',{'data-hit':'fox',class:'fox'},s),foxI=mk('g',{},fox);foxI.innerHTML='<ellipse cx="0" cy="0" rx="10" ry="2.6" fill="#000" opacity=".15"/><use href="#fox" x="-15" y="-29" width="30" height="30"/><rect x="-16" y="-30" width="32" height="32" fill="transparent"/>';
 const rain=mk('g',{class:'rain',opacity:0},s),ri=mk('g',{class:'fall'},rain);let rd='';for(let i=0;i<80;i++){const x=(rnd()*500-50).toFixed(0),y=(rnd()*300).toFixed(0);rd+=`M${x} ${y}l-4 12M${x} ${y-300}l-4 12`}mk('path',{d:rd,stroke:'#e6f4ff','stroke-width':1.2},ri);
 const night=mk('rect',{x:-300,y:-300,width:W+600,height:H+600,fill:'#0b1a3a',opacity:0,'pointer-events':'none'},s);
 const P=SLOT.map((o,i)=>{const g=mk('g',{transform:`translate(${o.x} ${o.y})`,'data-hit':'field','data-i':i,class:'plot'},rows[o.r]);
  const soil=mk('g',{},g);soil.innerHTML=`<rect x="${-o.w/2}" y="${-o.h/2+3}" width="${o.w}" height="${o.h}" rx="6" fill="#7a4c30"/><rect class="top" x="${-o.w/2}" y="${-o.h/2}" width="${o.w}" height="${o.h}" rx="6" fill="#a8714a"/><path class="dry" d="M${-o.w/4} ${-o.h/4}l5 5l-3 4l6 3M${o.w/5} ${-o.h/5}l-4 6l5 2" stroke="#7a4c30" stroke-width="1.2" fill="none" opacity="0"/>`+[1,2].map(k=>`<path d="M${-o.w/2+6} ${-o.h/2+o.h*k/3}H${o.w/2-6}" stroke="#946240" stroke-width="2" stroke-linecap="round"/>`).join('');
  const crop=mk('g',{class:'crop'},g),us=[];for(let j=0;j<6;j++)us.push(mk('use',{href:'#sprout'},crop));
  const bub=mk('g',{class:'bub',transform:`translate(${o.x} ${o.y-o.h/2-12})`,opacity:0,'data-hit':'field','data-i':i,style:'display:none'},bubs);bub.innerHTML='<g class="bob"><path d="M-13-12H13Q16-12 16-9V5Q16 8 13 8H4L0 13L-4 8H-13Q-16 8-16 5V-9Q-16-12-13-12Z" fill="#fff" stroke="#e4532b" stroke-width="2"/><g class="ic"></g></g>';
  mk('rect',{x:-o.w/2,y:-o.h/2-30,width:o.w,height:o.h+34,fill:'transparent'},g);
  return{o,g,crop,us,bub,ic:bub.querySelector('.ic'),dry:soil.querySelector('.dry'),top:soil.querySelector('.top'),k:''}});
 R={s,box,stars,sun,moon,cl,back,ground,shops,drain,sites,P,guest,fox,foxI,rain,night,at:-1,sea:-1,shopK:'',siteK:'',fx:SLOT[0].x-50,fy:SLOT[0].y+16,tx:SLOT[0].x-50,ty:SLOT[0].y+16,wait:2,face:1,hop:0,gid:null,gx:0,gy:0,ga:0,t:0};
 FW.ok=true;return true};

FW.size=()=>{};
const toPx=(x,y)=>{if(!R)return[0,0];const m=R.s.getScreenCTM&&R.s.getScreenCTM(),b=R.box.getBoundingClientRect();if(!m)return[0,0];return[m.a*x+m.c*y+m.e-b.left,m.b*x+m.d*y+m.f-b.top]};
FW.at=i=>{const o=SLOT[i];return o?toPx(o.x,o.y-o.h/2):null};
FW.foxAt=()=>toPx(R.fx,R.fy-30);
FW.guestAt=()=>R&&R.gid?toPx(R.gx,R.gy-34):null;
/* 點到什麼：回傳 {field} {guest} {fox} {shop} {site} */
FW.hit=t=>{const e=t&&t.closest&&t.closest('[data-hit]');if(!e||!R)return null;const k=e.dataset.hit;if(k==='field')return{field:+e.dataset.i};if(k==='shop')return{shop:+e.dataset.c};if(k==='site')return{site:e.dataset.id};if(k==='guest')return R.gid?{guest:1}:null;if(k==='fox')return{fox:1};if(k==='house')return{site:'house'};return null};
const bump=(e,c='pop')=>{if(!e||calm)return;e.classList.remove(c);void e.getBoundingClientRect();e.classList.add(c);setTimeout(()=>e.classList.remove(c),650)};
FW.crop=i=>{const p=R&&R.P[i];if(p)bump(p.crop)};
FW.joy=()=>{if(R)R.hop=.5};
/* 巡田：狐狸跑過去處理 */
FW.fix=i=>{const o=SLOT[i];if(!o||!R)return;R.tx=o.x+(R.fx<o.x?-o.w/2-8:o.w/2+8);R.ty=o.y+o.h/2;R.wait=3;R.hop=.4;bump(R.P[i].crop)};
FW.shake=(id,c)=>{if(!R)return;const e=id==='shop'?R.shops.querySelector(`[data-c="${c}"]`):R.sites.querySelector(`[data-id="${id}"]`);bump(e,'wob')};

const ICON={dry:'<path d="M0-9Q6-1 6 2A6 6 0 0 1-6 2Q-6-1 0-9Z" fill="#2f94d0"/>',bug:'<g fill="#5fae45"><circle cx="-6" cy="0" r="3.2"/><circle cx="-1" cy="-1" r="3.4"/><circle cx="4" cy="0" r="3.4"/></g><circle cx="8" cy="-2" r="3" fill="#3f8f3f"/><circle cx="9" cy="-3" r=".9" fill="#1d1d1d"/>'};

/* 每一格畫面。st 由 ui.js 的 view() 給 */
FW.paint=(dt,st)=>{if(!R)return;R.t+=dt;const t=R.t,k=st.mon,se=sea(k);
 if(R.at!==st.at||R.sea!==se){R.at=st.at;R.sea=se;backdrop(R.back,st.at,k);R.ground.setAttribute('fill',SEA_GROUND[se]);R.sites.querySelector('[data-hit=house]')?.remove();house(R.sites,st.at)}
 // 天色：day 0~1，0.5 是中午
 const d=st.day,sunUp=Math.sin(d*Math.PI*2-Math.PI/2)*.5+.5,dark=Math.max(0,Math.min(1,(.42-sunUp)*3.2)),dusk=Math.max(0,1-Math.abs(sunUp-.42)*6);
 const top=st.rain?mix('#8fa4b3','#2a3a4c',dark):mix(mix('#7ec8ef','#f3a77a',dusk*.6),'#16264a',dark),bot=st.rain?mix('#c3d0d8','#3a4a5a',dark):mix(mix('#c9ecfb','#ffd8a8',dusk*.8),'#2a3f66',dark);
 if(top!==R.top){R.top=top;R.s.querySelector('#sk0').setAttribute('stop-color',top);R.s.querySelector('#sk1').setAttribute('stop-color',bot)}
 const a=d*Math.PI*2;R.sun.setAttribute('transform',`translate(${(200-Math.sin(a)*170).toFixed(1)} ${(126+Math.cos(a)*100).toFixed(1)})`);R.sun.setAttribute('opacity',st.rain?.25:1);R.moon.setAttribute('transform',`translate(${(200+Math.sin(a)*170).toFixed(1)} ${(126-Math.cos(a)*100).toFixed(1)})`);
 R.stars.setAttribute('opacity',st.rain?0:dark.toFixed(2));R.night.setAttribute('opacity',(dark*.42).toFixed(2));
 R.cl.forEach(c=>{c.x+=dt*c.v*(st.storm?5:1);if(c.x>W+60)c.x=-60;c.e.setAttribute('transform',`translate(${c.x.toFixed(1)} ${c.y}) scale(${c.s})`);c.e.setAttribute('fill',st.rain?'#9aa7b0':'#fff')});
 R.rain.setAttribute('opacity',st.rain?(st.storm?.9:.6):0);R.rain.classList.toggle('on',!!st.rain&&!calm);
 // 設備
 const sk=Object.keys(SITE).map(x=>st.u[x]?1:0).join('')+(st.u.drain||0)+(st.u.help||0)+st.plots.length;if(sk!==R.siteK){R.siteK=sk;R.sites.querySelectorAll('[data-hit=site]').forEach(e=>e.remove());
  for(const[id,[x,y,z]]of Object.entries(SITE))if(st.u[id]){const e=mk('svg',{x:x-z/2,y:y-z/2,width:z,height:z,viewBox:'0 0 40 40','data-hit':'site','data-id':id,overflow:'visible'},R.sites);e.innerHTML=ART.TH[id]()}
  if(st.u.help){const e=mk('svg',{x:128,y:258,width:26,height:26,viewBox:'0 0 40 40','data-hit':'site','data-id':'help',overflow:'visible'},R.sites);e.innerHTML=ART.TH.help()}
  R.drain.innerHTML=st.u.drain?SLOT.slice(0,st.plots.length).map(o=>`<path d="M${o.x-o.w/2-2} ${o.y+o.h/2+7}H${o.x+o.w/2+2}" stroke="#6aaed6" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`).join(''):''}
 // 店：開了的沿著後面那條路排
 const shk=st.sh.join('');if(shk!==R.shopK){R.shopK=shk;R.shops.innerHTML='';const o=st.sh.map((t,c)=>[c,t]).filter(x=>x[1]).slice(-8),n=o.length;o.forEach(([c,t],i)=>{const x=200+(i-(n-1)/2)*34,z=t>1?30:25,e=mk('svg',{x:x-z/2,y:135-z,width:z,height:z,viewBox:'0 0 40 40','data-hit':'shop','data-c':c,overflow:'visible'},R.shops);e.innerHTML=ART.stall(c,t-1)})}
 // 田
 R.P.forEach((p,i)=>{const q=st.plots[i];p.g.style.display=q?'':'none';if(!q){p.bub.style.display='none';return}const g=Math.max(0,Math.min(1,q.g)),k2=q.c+'|'+(g<.18?'s':Math.round(g*6))+'|'+(q.pb||'');if(k2!==p.k){p.k=k2;const sp=g<.18,sc=sp?.75:.5+.5*g,sz=p.o.h*1.1*sc;
   p.us.forEach((u,j)=>{const c=j%3,r=Math.floor(j/3);u.setAttribute('href',sp?'#sprout':'#cr'+q.c);u.setAttribute('width',sz.toFixed(1));u.setAttribute('height',sz.toFixed(1));u.setAttribute('x',((c-1)*p.o.w*.3-sz/2).toFixed(1));u.setAttribute('y',(-p.o.h/2+r*p.o.h*.42+p.o.h*.4-sz).toFixed(1))});
   p.bub.setAttribute('opacity',q.pb?1:0);p.bub.style.display=q.pb?'':'none';p.ic.innerHTML=q.pb?ICON[q.pb]:'';p.dry.setAttribute('opacity',q.pb==='dry'?1:0);p.top.setAttribute('fill',q.pb==='dry'?'#c4946a':'#a8714a');p.crop.setAttribute('opacity',q.pb==='bug'?.75:1);p.g.classList.toggle('need',!!q.pb)}});
 // 狐狸：在田之間走來走去
 R.wait-=dt;if(R.wait<0&&Math.hypot(R.tx-R.fx,R.ty-R.fy)<1){const n=Math.max(1,st.plots.length),o=SLOT[Math.floor(Math.random()*n)];R.tx=o.x+(Math.random()<.5?-1:1)*(o.w/2+8);R.ty=o.y+o.h/2;R.wait=3+Math.random()*5}
 {const dx=R.tx-R.fx,dy=R.ty-R.fy,L=Math.hypot(dx,dy),v=Math.min(L,dt*42);if(L>.5){R.fx+=dx/L*v;R.fy+=dy/L*v;if(Math.abs(dx)>.5)R.face=dx>0?1:-1}
  R.hop=Math.max(0,R.hop-dt);const hy=L>.5&&!calm?-Math.abs(Math.sin(t*12))*2:0,jy=R.hop>0?-Math.sin(R.hop/.5*Math.PI)*10:0;R.fox.setAttribute('transform',`translate(${R.fx.toFixed(1)} ${(R.fy+hy+jy).toFixed(1)})`);R.foxI.setAttribute('transform',`scale(${R.face} 1)`)}
 // 動物
 if(st.guest!==R.gid){R.gid=st.guest;R.guest.innerHTML='';if(R.gid){const p=SPOT[R.gid]||[200,250];R.gx=p[0];R.gy=p[1];R.ga=0;R.guest.innerHTML=`<g class="bob"><ellipse cx="0" cy="0" rx="12" ry="3" fill="#000" opacity=".15"/><use href="#an_${R.gid}" x="-17" y="-32" width="34" height="34"/><rect x="-20" y="-36" width="40" height="40" fill="transparent"/></g>`}}
 if(R.gid){R.ga=Math.min(1,R.ga+dt*2);R.guest.setAttribute('transform',`translate(${(R.gx+(1-R.ga)*-30).toFixed(1)} ${R.gy})`);R.guest.setAttribute('opacity',R.ga.toFixed(2))}};
}
/* 介面：
   FW.init(容器) 畫出農場；FW.paint(dt, 狀態) 每格更新
   FW.hit(被點的元素) 回傳點到什麼；FW.at(i) 第 i 塊田在容器裡的位置
   FW.crop(i) 收成跳一下；FW.fix(i) 狐狸跑去巡田；FW.joy() 狐狸跳；FW.shake(id) 設備晃一下 */
