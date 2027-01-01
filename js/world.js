/* 離職去種田：立體農場。全部用程式畫出來，沒有圖片。
   window.FW 是給 ui.js 用的介面，最下面有說明 */
{
const T=THREE,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Co=c=>new T.Color(c),PI=Math.PI,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*rnd(),pick=a=>a[Math.floor(rnd()*a.length)];

/* ---------- 積木 ---------- */
const dye=(g,c)=>{g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,a=new Float32Array(n*3),q=Co(c);for(let i=0;i<n;i++){a[i*3]=q.r;a[i*3+1]=q.g;a[i*3+2]=q.b}g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');return g};
const join=a=>T.mergeGeometries(a.flat(9).filter(Boolean));
const box=(w,h,d,x,y,z,c,ry=0)=>dye(new T.BoxGeometry(w,h,d).rotateY(ry).translate(x,y+h/2,z),c);
const cyl=(a,b,h,n,x,y,z,c)=>dye(new T.CylinderGeometry(a,b,h,n).translate(x,y+h/2,z),c);
const ball=(r,x,y,z,c,sx=1,sy=1,sz=1,d=1)=>dye(new T.IcosahedronGeometry(r,d).scale(sx,sy,sz).translate(x,y,z),c);
const mv=(g,x,y,z,ry=0,s=1,rx=0,rz=0)=>g.clone().applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),V(s,s,s)));
// 葉子：中間有折線，尖端往下彎。朝 +z 長出去
function leaf(l,w,bend,c,fold=.25,tip=.55){const p=[[0,0,0],[-w/2,fold*w,l*.4],[0,0,l*.42],[w/2,fold*w,l*.4],[-w*.32,fold*w*.7-bend*.35,l*tip+l*.18],[0,-bend*.3,l*tip+l*.2],[w*.32,fold*w*.7-bend*.35,l*tip+l*.18],[0,-bend,l]],f=[[0,2,1],[0,3,2],[1,2,5],[1,5,4],[2,3,6],[2,6,5],[4,5,7],[5,6,7]],a=[];for(const t of f)for(const i of t)a.push(...p[i]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.computeVertexNormals();return dye(g,c)}
const rosette=(n,l,w,tilt,bend,cs,y=0,o=0,fold)=>[...Array(n)].map((_,i)=>mv(leaf(l*rr(.92,1.08),w,bend,cs[i%cs.length],fold),0,y,0,o+i*2*PI/n,1,-tilt*rr(.9,1.1)));
const lathe=(p,n,c)=>dye(new T.LatheGeometry(p.map(a=>new T.Vector2(a[0],a[1])),n),c);
const tube=(a,b,r0,r1,c,n=5)=>{const d=V(...b).sub(V(...a)),h=d.length(),g=new T.CylinderGeometry(r1,r0,h,n).translate(0,h/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));return dye(g.translate(...a),c)};

/* ---------- 田裡的作物。原點在地面，大小約 0.4 ---------- */
const G1='#5fae45',G2='#7cc455',G3='#3f8f3f',G4='#a6d86a';
const PLANT=[
()=>join([rosette(7,.2,.17,.35,.05,[G1,G2,G3],.04),rosette(5,.15,.14,.95,.03,[G2,G4],.07,.4)]),
()=>join([...Array(8)].map((_,i)=>{const a=i*.785+rr(-.2,.2),x=Math.cos(a)*.05,z=Math.sin(a)*.05,h=rr(.2,.32);return[tube([x,0,z],[x*2,h,z*2],.012,.009,'#9bd16a'),mv(leaf(.16,.05,.03,pick([G2,G1,'#8fd05c'])),x*2,h,z*2,a,1,-.8),mv(leaf(.14,.045,.03,pick([G2,G1])),x*1.6,h*.7,z*1.6,a+2,1,-.5)]})),
()=>join([rosette(8,.27,.22,.3,.03,['#6fb56a','#5ba35f'],.03,0,.35),rosette(6,.2,.19,.85,-.02,['#8ecb78','#7fc06e'],.05,.3,.4),ball(.13,0,.13,0,'#b8e08c',1,.88,1)]),
()=>join([tube([-.3,0,0],[-.3,.62,0],.022,.022,'#b98b5a'),tube([.3,0,0],[.3,.62,0],.022,.022,'#b98b5a'),tube([-.36,.6,0],[.36,.6,0],.02,.02,'#c99a66'),[-.24,-.12,0,.12,.24].map((x,i)=>[mv(leaf(.2,.2,.05,[G1,G3,G2][i%3]),x,.62,.02,i*1.9,1,-.1),mv(leaf(.19,.19,.06,[G2,G1][i%2]),x,.6,-.02,i*1.9+3,1,.1)]),[-.2,.02,.21].map((x,i)=>mv(lathe([[0,0],[.045,.02],[.055,.14],[.045,.28],[.016,.33],[0,.33]],7,'#4f9a3c'),x,.24-.03*i,.03)),ball(.035,-.1,.5,.07,'#ffd23f',1,.6,1,0)]),
()=>join([rosette(7,.22,.16,.9,.04,['#9ad45f','#86c653'],.03,0,.3),rosette(6,.29,.15,1.2,.05,['#c8ea8c','#b3df74'],.04,.4,.3),ball(.1,0,.17,0,'#eef7c8',1,1.6,1)]),
()=>join([rosette(8,.33,.15,.62,.06,['#5f9f6b','#4e8f5e','#6fae77'],.03,0,.25),ball(.11,0,.17,0,'#fff8e4',1,.75,1),[0,1,2,3,4,5].map(i=>ball(.06,Math.cos(i*1.05)*.09,.16+.02*(i%2),Math.sin(i*1.05)*.09,i%2?'#fffdf2':'#f6ecd0',1,.85,1,0))]),
()=>join([tube([0,0,0],[0,.55,0],.014,.012,'#c39a66'),rosette(5,.22,.13,.4,.05,[G3,G1],.42),rosette(5,.2,.12,.2,.06,[G1,G3],.26,.6),rosette(4,.15,.1,.9,.02,[G2],.5,.2),[[.09,.34,.07],[-.1,.3,.05],[.02,.22,.11],[-.05,.4,-.09],[.1,.2,-.06]].map((p,i)=>ball(.052,...p,i===3?'#ff9a3d':'#ee4b34',1,.92,1))]),
()=>join([ball(.095,0,.06,0,'#d98a3d',1,.86,1),[...Array(6)].map((_,i)=>{const a=i*1.047,b=[Math.cos(a)*.05,.24,Math.sin(a)*.05],e=[Math.cos(a)*.15,rr(.36,.46),Math.sin(a)*.15];return[tube([0,.1,0],b,.018,.017,'#58a34e'),tube(b,e,.017,.003,'#69b355')]})]),
()=>join([ball(.075,0,.05,0,'#f6ecea',1,.9,1),tube([0,.08,0],[0,.2,0],.02,.018,'#dfe8b8'),[...Array(6)].map((_,i)=>mv(leaf(rr(.24,.32),.045,.08,pick(['#6aaa62','#7fbc6d'])),0,.14+.012*i,0,i*2.4,1,-1.05))]),
()=>join([...Array(5)].map((_,i)=>{const a=i*1.257,x=Math.cos(a)*.04,z=Math.sin(a)*.04;return[tube([x,0,z],[x*1.3,.15,z*1.3],.02,.018,'#fbfbf0'),tube([x*1.3,.15,z*1.3],[x*2.2,.3,z*2.2],.018,.016,'#7cc25a'),tube([x*2.2,.3,z*2.2],[x*3.6,.5,z*3.6],.016,.004,'#4fa04a')]})),
()=>join([tube([0,0,0],[.02,.4,0],.045,.03,'#8a5f42'),rosette(7,.42,.17,.15,.14,['#3e8a45','#5aa650','#b0683c'],.44),rosette(6,.34,.15,.55,.08,['#4f9c4a','#6db55a'],.48,.5),[[.075,.26,.05,'#e8792f'],[-.07,.2,.04,'#c9432f'],[.01,.14,-.075,'#f0b03a']].map(([x,y,z,c])=>ball(.06,x,y,z,c,.75,1.35,.75))]),
()=>join([ball(.2,0,.12,0,'#3f8648',1.15,.78,.95),ball(.16,.03,.17,.02,'#549c4f',1.1,.7,.95),[...Array(9)].map((_,i)=>mv(leaf(.075,.04,0,'#a8dc62'),Math.cos(i*2.4)*.03*(i%4+1),.265-.012*(i%4),Math.sin(i*2.4)*.03*(i%4+1),i*2.4,1,-1.1))])];
/* 一塊田怎麼擺：[x, z] */
const grid=(cols,rows,dx,dz)=>{const o=[];for(let r=0;r<rows;r++)for(let c=0;c<cols-(Math.abs(r-(rows-1)/2)>.9?1:0);c++){const n=cols-(Math.abs(r-(rows-1)/2)>.9?1:0);o.push([(c-(n-1)/2)*dx,(r-(rows-1)/2)*dz])}return o};
const LAY=[grid(4,3,.4,.46),grid(5,3,.32,.46),grid(3,3,.52,.48),[[0,-.42],[-.36,.02],[.36,.02],[0,.46]],grid(4,3,.4,.46),grid(3,3,.5,.48),grid(4,3,.4,.46),grid(4,3,.4,.46),grid(5,3,.32,.46),grid(5,3,.32,.46),[[-.38,-.32],[.38,-.32],[0,.02],[-.38,.42],[.4,.4]],[[-.42,-.42],[0,-.42],[.42,-.42],[-.56,.02],[-.19,.02],[.19,.02],[.56,.02],[-.42,.46],[0,.46],[.42,.46]]],PSC=[1.05,1.05,1.15,1,1.15,1.05,1,1.05,1.05,1,1,1];

/* ---------- 收成後的菜：圖示、挑菜、店招牌。d 是第幾種瑕疵，0 是好的 ---------- */
const spot=(x,y,z,r,c='#6b4326')=>ball(r,x,y,z,c,1,1,.45);
const heart=(l,w,c,b=.08)=>join([leaf(l,w,b,c,.18,.45),leaf(l*.5,w*.62,0,c,.1).translate(-w*.2,.004,-.02),leaf(l*.5,w*.62,0,c,.1).translate(w*.2,.004,-.02)]);
const bunch=(n,f)=>[...Array(n)].map((_,i)=>f(i,(i/(n-1)-.5)*2));
const PROD=[
d=>{const cs=d===1?['#d9b93a','#5fae45','#e3c94a']:d===2?['#5d8a45','#6b9450']:['#4fa83f','#69bd4c','#3f953a'],st=d===3?'#8a6236':'#a9d873',w=d===3?.05:.022;return join([bunch(9,(i,t)=>{const row=i%3,h=.42+row*.22,x=t*.42*(1-.15*row),y=d===2?h*.72:h,z=.12-.12*row;return[tube([t*.08,-.55,0],[x,y-.2,z],w,w*.8,st),mv(heart(.46,.44,cs[i%cs.length]),x,y-.12,z,t*1.1,1,d===2?1.15:.75,-t*.5),d===2&&i%3===1&&[0,1].map(k=>spot(x+(k-.5)*.12,y-.3-k*.07,z+.27,.05,'#2f3a22'))]}),cyl(.12,.12,.09,8,0,-.36,0,'#e9c46a')])},
d=>{const c=['#5fb548','#86cf58','#4aa03e'];return join([bunch(11,(i,t)=>{const h=(d===2?.62:.38)+.16*(i%3),x=t*.34,z=.1-.09*(i%3);return[tube([t*.09,-.65,0],[x,h-.2,z],d===2?.034:.026,.02,d===2?'#b9cf86':'#a4da70'),[0,1,2].map(k=>mv(leaf(.42-.04*k,.11,.05,d===1&&(i+k)%3===0?'#dcae3a':c[(i+k)%3]),x*(1-.12*k),h-.2-k*.2,z,t*1.3+(k%2?1.2:-1.2)*(k?1:.2),1,-.7+k*.25)),d===2&&i%2&&mv(leaf(.16,.05,0,'#cdeb8e'),x*.6,-.05-.05*i%.2,z+.03,i,1,-.6),d===1&&i%4===0&&spot(x,h-.1,z+.12,.04,'#c0882a')]}),cyl(.13,.13,.09,8,0,-.42,0,'#e76f51')])},
d=>{const k=d===1,o=k?['#4f7d57','#456f4d']:d===2?['#b99a55','#8fbf6a','#a98144']:['#79c06a','#68b25f'],n=k?'#7da66a':'#c5e896';return join([[...Array(7)].map((_,i)=>mv(leaf(.62,.62,-.02,o[i%o.length],.3,.6).translate(0,0,.2),0,-.42,0,i*.898,1,-(k?.75:.42)-.1*(i%2))),[...Array(6)].map((_,i)=>mv(leaf(.8,.78,-.3,(k?['#5b8a5c','#527f56']:['#94d17e','#a9dd8c'])[i%2],.1,.6),Math.sin(i*1.047+.4)*.36,-.42,Math.cos(i*1.047+.4)*.36,i*1.047+.4,1,-(k?1.5:1.22))),ball(k?.46:.5,0,-.02,0,n,1,k?.98:.86,1,2),!k&&[0,1,2].map(i=>mv(leaf(.62,.6,.34,i%2?'#d5f0a8':'#b5de88',.12),0,.26,-.06,i*2.1+.5,1,.05)),k&&[0,1,2].map(i=>mv(leaf(.62,.6,.36,'#6d975f',.05),0,.36,-.06,i*2.1+.5,1,.05)),d===2&&[[.24,.12,.44],[-.2,-.04,.5],[.02,.28,.38],[-.36,-.2,.52],[.34,-.24,.52]].map(p=>spot(...p,.07,'#7b4a28'))])},
d=>{const c=d===1?'#d3e6b4':'#5aa83f',c2=d===1?'#e6f2cf':'#3f8a30',g=join([lathe([[0,-.78],[.1,-.76],[.2,-.6],[.24,-.3],[.22,.1],[.16,.45],[.08,.68],[.05,.74],[0,.74]],12,c),[...Array(6)].map((_,i)=>{const a=i*1.047+.3;return tube([Math.cos(a)*.235,-.5,Math.sin(a)*.235],[Math.cos(a)*.15,.5,Math.sin(a)*.15],.017,.013,c2,4)}),tube([0,.7,0],[.05,d===3?.86:.98,0],.045,d===3?.025:.04,d===3?'#7a5a34':'#7fb852',6),d!==1&&ball(.12,0,-.82,0,'#ffd23f',1,.5,1,0),d===2&&[[.1,.2,.2],[-.08,-.12,.24],[.08,-.42,.24]].map(p=>spot(...p,.075,'#6d4b24'))]);return mv(g,0,0,0,0,1.02,0,-.75)},
d=>{const g=[lathe([[0,-.7],[.2,-.68],[.29,-.4],[.31,0],[.26,.4],[.12,.62],[0,.68]],10,'#e3f2b4'),[...Array(8)].map((_,i)=>mv(leaf(1.28,.6,d===1?.55:-.22,d===2?'#a7cf62':i%2?'#b7e06f':'#93cb52',.2,.62).translate(0,.0,.0),Math.sin(i*.785)*.24,-.5,Math.cos(i*.785)*.24,i*.785,1,-(d===1?1.0:1.5))),[...Array(8)].map((_,i)=>tube([Math.cos(i*.785)*.22,-.7,Math.sin(i*.785)*.22],[Math.cos(i*.785)*.37,.12,Math.sin(i*.785)*.36],.06,.02,'#fbfdec')),d===2&&[...Array(9)].map((_,i)=>spot(Math.cos(i*.7)*(.32+.06*(i%2)),.34+.12*(i%3),Math.sin(i*.7)*.36+.04,.085,'#9a6a35'))];return mv(join(g),0,0,0,.2,.98,0,-.25)},
d=>{const st=d===3?'#d2b548':'#a9d67a',g=[tube([0,-.75,0],[0,-.1,0],.17,.24,st,8),[...Array(8)].map((_,i)=>mv(leaf(.72,.32,.1,i%2?'#5a9f62':'#74b673',.3),0,-.35,0,i*.785,1,-.8))];const n=d===1?9:14;for(let i=0;i<n;i++){const a=i*2.4,q=Math.sqrt(i/n)*(d===1?.58:.42),r=d===1?.135:.19;g.push(ball(r,Math.cos(a)*q,.3-q*q*.7+(d===1?.05:0),Math.sin(a)*q,i%3?'#fffaf0':'#f3e8cd',1,.86,1));if(d===1)g.push(tube([0,-.15,0],[Math.cos(a)*q,.2-q*q*.7,Math.sin(a)*q],.03,.025,'#cfe39a',4))}if(d===2)for(const p of[[.12,.4,.32],[-.24,.3,.3],[.32,.2,.3],[-.02,.52,.1]])g.push(spot(...p,.085,'#9a6236'));return join(g)},
d=>{const one=(x,y,z,s,c,w)=>mv(join([ball(.42,0,0,0,c,1.08,.88,1,3),mv(join(rosette(6,.27,.09,.05,.06,['#3f8f3a','#57a848'],0)),0,.36,0),tube([0,.34,0],[.03,.5,0],.03,.024,'#4c9a3f'),!w&&ball(.07,-.2,.2,.31,'#ffb9a4',1,.7,.4)]),x,y,z,0,s),w=d>0;return join([d===2?mv(one(0,0,0,1,'#e8442f',1).scale(1.12,.82,1).rotateZ(.35),-.28,.08,0):one(-.28,.08,0,1,'#ee4632',w),one(.34,-.24,.24,.8,d?'#d9482f':'#f25c3a',w),ball(.3,.34,-.24,.24,d?'#cf3f2a':'#8fbf4a',1.02,.4,1.02,2).translate(0,.13,0),d===1&&[spot(-.26,.02,.42,.13,'#7a2f1c'),spot(-.44,.2,.32,.07,'#93402a'),spot(.4,-.26,.55,.08,'#7a2f1c')],d===2&&[[-.36,.3,.32],[-.33,.2,.39],[-.38,.1,.42],[-.31,0,.44],[-.37,-.1,.42]].map(p=>spot(...p,.045,'#4a1d12'))])},
d=>{const one=(x,z,s,sp)=>{const c=d===3?'#b3895c':'#dd8f3f';return mv(join([lathe([[0,-.42],[.18,-.4],[.4,-.2],[.45,.02],[.34,.24],[.12,.38],[.06,.52],[.05,.62],[0,.62]].map(p=>d===3?[p[0]*1.12,p[1]*.72]:p),12,c),[...Array(7)].map((_,i)=>{const a=i*.9;return d!==3&&tube([Math.cos(a)*.41,-.18,Math.sin(a)*.41],[Math.cos(a)*.33,.25,Math.sin(a)*.33],.009,.007,'#b96a28',3)}),sp&&d===1&&[0,1,2].map(i=>mv(leaf(.5,.1,.02,'#6cc04a'),0,.55,0,i*2.1,1,-1.25)),d===2&&[...Array(9)].map((_,i)=>tube([Math.cos(i*.7)*.1,-.38,Math.sin(i*.7)*.1],[Math.cos(i*.7)*.26,-.72-.05*(i%3),Math.sin(i*.7)*.26],.017,.006,'#efe2bd',3)),d===3&&[spot(.1,.02,.47,.15,'#7d5a38'),spot(-.2,-.1,.42,.09,'#7d5a38')]]),x,d===2?.1:0,z,x*2,s)};return join([one(-.27,-.05,.95,1),one(.36,.2,.78,1)])},
d=>{const c=d===2?'#cdb48c':'#fbf4f1',c2=d===2?'#b89a6e':'#e9d3dc',s=d===2?.82:1;return join([mv(join([[...Array(7)].map((_,i)=>mv(lathe([[0,-.36],[.12,-.33],[.2,-.1],[.17,.12],[.07,.34],[0,.4]],7,i%2?c:c2),Math.cos(i*.9)*.2,0,Math.sin(i*.9)*.2,0,1,0,0)),cyl(.05,.1,.34,7,0,.28,0,c),d===1&&[0,1,2].map(i=>mv(leaf(.44,.1,.02,'#6cc04a'),0,.56,0,i*2.1,1,-1.25)),d===2&&[[.12,.05,.37],[-.14,-.12,.36],[.24,-.2,.3]].map(p=>spot(...p,.075,'#6d4a2a'))]),-.16,0,0,0,1.05*s),[[.5,-.28,.28,.8],[.28,-.33,.5,-.4]].map(([x,y,z,r])=>mv(lathe([[0,-.24],[.1,-.18],[.13,0],[.06,.18],[0,.26]],6,c),x,y,z,0,s,0,r))])},
d=>{const top=d===1?'#c9a24a':'#3f9a45';return mv(join([bunch(6,(i,t)=>{const x=t*.17,z=.07*(i%2?1:-1),w=d===2?-.42:-.02,q=d===2?.35:0;return[tube([x*.8,-.8,z],[x,w,z],.062,.055,'#fdfdf4',7),tube([x*.7,-.86,z],[x*.7+.03,-.96,z],.03,.005,'#e8dfbe',3),tube([x,w,z],[x*1.6,.34-q*.4,z],.055,.045,'#8bcf63',6),tube([x*1.6,.34-q*.4,z],[x*(d===2?5:3),.95-q*2.2,z+(d===2?.3:0)],.045,.006,d===1?top:'#46a54a',6),d===1&&tube([x*2.4,.7,z],[x*3.1,.98,z],.03,.004,'#a5752f',4)]}),cyl(.27,.27,.08,10,0,-.42,0,'#f2b134')]),0,0,0,0,1,0,-.28)},
d=>{const c=d===2?'#c98a3f':'#ee7f2e',c2=d===2?'#a96f30':'#d9612a';return join([mv(join([lathe([[0,-.7],[.1,-.62],[.28,-.3],[.32,.05],[.25,.38],[.1,.6],[0,.63]],10,c),[...Array(5)].map((_,i)=>{const a=i*1.257;return[tube([Math.cos(a)*.24,-.42,Math.sin(a)*.24],[Math.cos(a)*.325,.04,Math.sin(a)*.325],.03,.035,c2,4),tube([Math.cos(a)*.325,.04,Math.sin(a)*.325],[Math.cos(a)*.18,.46,Math.sin(a)*.18],.035,.025,c2,4)]}),tube([0,.6,0],[.03,.78,0],.05,.04,'#8a6440'),d===1&&[[.1,.1,.31],[-.12,-.16,.31],[.06,-.36,.25],[-.14,.28,.25]].map((p,i)=>spot(...p,.12-.015*i,'#2f1d14')),d===2&&[...Array(11)].map((_,i)=>spot(Math.sin(i*2.1)*.22,-.4+i*.085,.24+.05*Math.cos(i),.045,'#5a3a1c'))]),-.2,.05,0,0,1,0,.22),mv(join([ball(.32,0,0,0,'#e8a23c',1,1.2,.6),ball(.25,0,0,.13,'#fff6e6',1,1.25,.5),[...Array(6)].map((_,i)=>ball(.075,(i%2-.5)*.18,.2-Math.floor(i/2)*.19,.24,'#f3dfd0',1,.75,.7,0))]),.42,-.3,.3,-.3,.85)])},
d=>{const y='#a9df5a',g='#5fb348';return join(d===1?[tube([0,-.8,0],[0,.1,0],.035,.03,'#8a7a4a'),[0,1,2,3].map(i=>mv(leaf(.85,.44,.12,i%2?'#3a7540':'#2f6638',.12),0,-.3+i*.14,0,i*1.7+.4,1,-.35))]:[tube([0,-.85,0],[0,.25,0],.03,.022,'#8cc65a'),mv(leaf(.95,.4,.12,d===2?'#7fae4a':g),0,-.15,0,1.25,1,-.5),mv(leaf(.9,.38,.1,d===2?'#86b44c':'#6fc050'),0,.02,0,-1.3,1,-.62),mv(leaf(.62,.15,-.04,y,.5),0,.18,0,.2,1,-1.38),mv(leaf(.5,.12,-.02,'#c5ee7d',.5),0,.2,0,3,1,-1.45),d===2&&[[.5,.16,.2],[.66,.18,.24],[-.52,.36,.17],[-.68,.4,.2],[.36,.02,.16],[.02,.55,.12]].map(p=>spot(...p,.1,'#a5442c'))])}];

/* ---------- 建築 ---------- */
const WALL='#fff6e6',WOOD='#c9945c',DARK='#5a4632';
const gable=(w,h,d,x,y,z,c)=>{const s=new T.Shape([new T.Vector2(-w/2,0),new T.Vector2(w/2,0),new T.Vector2(0,h)]);return dye(new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}).translate(x,y,z-d/2),c)};
const win=(x,y,z,w=.1,h=.11,ry=0)=>dye(new T.BoxGeometry(w,h,.015).rotateY(ry).translate(x,y,z),'#fff1b8');
const arch=(r,l,c)=>{const p=[];for(let i=0;i<=12;i++)p.push(new T.Vector2(Math.cos(i*PI/12)*r,Math.sin(i*PI/12)*r*1.15));return dye(new T.ExtrudeGeometry(new T.Shape(p),{depth:l,bevelEnabled:false}).translate(0,0,-l/2).rotateY(PI/2),c)};
const crate=(x,z,y=0,c='#d9a066')=>[box(.17,.1,.13,x,y,z,c),ball(.045,x-.04,y+.11,z,'#7cc455',1,1,1,0),ball(.045,x+.04,y+.11,z+.01,'#ee5a3a',1,1,1,0)];
const truck=()=>join([box(.24,.2,.24,.24,.09,0,'#4bb3b0'),box(.02,.09,.2,.355,.19,0,'#dff4f6'),box(.16,.08,.245,.24,.19,0,'#dff4f6'),box(.24,.03,.245,.24,.28,0,'#3e9d9b'),box(.42,.24,.26,-.1,.1,0,'#f7fbfb'),box(.424,.05,.264,-.1,.18,0,'#7cc8e6'),[[.24,.12],[.24,-.12],[-.2,.12],[-.2,-.12]].map(([x,z])=>dye(new T.CylinderGeometry(.06,.06,.05,10).rotateX(PI/2).translate(x,.06,z),'#38414a'))]);
const BLD={
house:()=>join([box(.95,.42,.62,0,0,0,WALL),gable(.78,.34,1.12,0,.4,0,'#e8674a').rotateY(PI/2),box(.96,.05,.63,0,0,0,'#b9a68c'),box(.17,.27,.03,-.12,0,.31,'#4b7f8c'),win(.14,.24,.315,.17,.14),win(.34,.24,.315,.12,.14),win(-.36,.24,.315,.13,.14),box(.5,.02,.2,-.12,.33,.38,'#f3c969'),box(.02,.33,.02,-.35,0,.46,WOOD),box(.02,.33,.02,.11,0,.46,WOOD),box(.09,.18,.09,.28,.62,-.1,'#d9cbb5'),box(.26,.02,.16,-.22,.66,.17,'#33518a')]),
soil:l=>join([[-.27,0,.27].map((x,i)=>[box(.25,.2,.42,x,0,-.1,'#b98452'),ball(.13,x,.2,-.1,['#5b4029','#6f5236','#4b3422'][i],.95,.5+.1*Math.min(5,l/4),1.4)]),box(.9,.03,.6,0,.5,-.12,'#8fb8bd'),[[-.42,.16],[.42,.16],[-.42,-.38],[.42,-.38]].map(([x,z])=>box(.03,.5,.03,x,0,z,WOOD)),mv(join([tube([0,0,0],[0,.5,0],.014,.014,'#c99a66'),box(.1,.12,.02,0,-.04,0,'#8e99a3')]),.56,.02,.2,0,1,0,.25)]),
mk:l=>join([box(1.05,.05,.8,0,0,0,'#cfd4d2'),[[-.46,.32],[.46,.32],[-.46,-.32],[.46,-.32]].map(([x,z])=>box(.045,.55,.045,x,.03,z,'#8c9a9c')),gable(.92,.17,1.18,0,.56,0,'#5b9fd0').rotateY(PI/2),box(.9,.1,.02,0,.46,.35,'#fff6e6'),[0,1,2,3,4,5,6,7,8].slice(0,2+Math.min(7,l)).map(i=>crate(-.3+(i%3)*.28,.12-Math.floor(i/3)*.22,.05))]),
cold:()=>mv(truck(),0,0,.05,-.5,1.5),
green:()=>join([-.3,.3].map(z=>join([arch(.27,.95,'#dff5f2'),[-.47,-.16,.16,.47].map(x=>dye(new T.TorusGeometry(.275,.014,4,12,PI).scale(1,1.15,1).rotateY(PI/2).translate(x,0,0),'#8fb0b4')),box(.02,.2,.15,.475,0,0,'#5fb39a')]).translate(0,0,z))),
sense:l=>join([tube([-.12,0,-.12],[-.05,.75,-.05],.022,.02,'#b9c4c8'),tube([.12,0,-.12],[.05,.75,-.05],.022,.02,'#b9c4c8'),tube([-.12,0,.12],[-.05,.75,.05],.022,.02,'#b9c4c8'),tube([.12,0,.12],[.05,.75,.05],.022,.02,'#b9c4c8'),cyl(.2,.2,.26,10,0,.72,0,'#4ea3dc'),cyl(.02,.22,.1,10,0,.98,0,'#3b86ba'),[...Array(Math.min(6,l))].map((_,i)=>{const a=i*1.047+.5,x=Math.cos(a)*.56,z=Math.sin(a)*.56;return[tube([x,0,z],[x,.3,z],.012,.012,'#8c9a9c'),box(.09,.06,.05,x,.28,z,'#fff6e6'),ball(.016,x,.36,z,'#ff5a3c',1,1,1,0)]})]),
box:()=>join([box(.62,.42,.42,-.08,0,-.1,'#fff6e6'),box(.72,.05,.52,-.08,.42,-.1,'#7cc455'),box(.24,.26,.03,-.18,0,.115,'#5a8f4a'),win(.09,.24,.115,.16,.13),[[.38,.2,0],[.38,.2,.12],[.2,.3,0],[.44,-.06,0]].map(([x,z,y])=>[box(.17,.12,.15,x,y,z,'#d9a066'),box(.04,.122,.152,x,y,z,'#f3e2c4')])]),
brand:l=>join([box(.72,.5,.46,0,0,-.1,'#f7efe0'),box(.8,.06,.54,0,.5,-.1,'#e8674a'),box(.66,.16,.03,0,.56,.12,'#fffdf5'),ball(.055,-.2,.64,.15,'#ee5a3a',1,1,.4,0),ball(.055,0,.64,.15,'#7cc455',1,1,.4,0),ball(.055,.2,.64,.15,'#f3b53a',1,1,.4,0),win(-.18,.24,.14,.24,.24),box(.18,.32,.03,.18,0,.13,'#4b7f8c'),[...Array(4)].map((_,i)=>box(.1,.02,.2,-.3+i*.2,.36,.22,i%2?'#fff':'#e8674a')),l>3&&[box(.5,.34,.36,0,.56,-.16,'#fff6e6'),win(-.12,.74,.03,.12,.13),win(.12,.74,.03,.12,.13),box(.58,.05,.44,0,.9,-.16,'#e8674a')]]),
trace:()=>join([box(.04,.5,.04,-.17,0,0,WOOD),box(.04,.5,.04,.17,0,0,WOOD),box(.5,.36,.04,0,.3,0,'#fffdf5'),[...Array(16)].map((_,i)=>(i*7)%5<3&&box(.05,.05,.01,-.09+(i%4)*.06,.38+Math.floor(i/4)*.06,.025,'#2d3a34')),box(.56,.05,.07,0,.66,0,'#5a9f62')]),
/* 加工室：l 是 2 加上正在做的加工品編號，1 是空著。竹篩上曬的、罐子裡裝的，是那種加工品的顏色 */
proc:l=>{const g=l-2,c=g>=0&&typeof GOOD!=='undefined'?GOOD[g].col:'#e6dcc8';return join([box(.7,.44,.5,-.12,0,-.12,WALL),box(.74,.04,.54,-.12,0,-.12,'#b9a68c'),gable(.62,.26,.82,-.12,.44,-.12,'#d9843a').rotateY(PI/2),box(.1,.22,.1,.06,.56,-.24,'#c9bba3'),box(.18,.28,.03,-.26,0,.135,'#8a5a3b'),win(.0,.26,.135,.16,.12),box(.62,.03,.04,-.12,.42,.15,'#fff1b8'),
 [[.36,.22],[.36,-.16]].map(([x,z])=>[[-1,1].map(s=>box(.02,.2,.02,x+s*.15,0,z,WOOD)),cyl(.2,.2,.025,12,x,.2,z,'#d8b27a'),[0,1,2,3,4].map(i=>ball(.04,x+Math.cos(i*1.26)*.1,.235,z+Math.sin(i*1.26)*.1,c,1,.55,1,0))]),
 [-.02,.1].map((x,i)=>[cyl(.055,.06,.13,8,x,0,.26+i*.03,'#f4f8f6'),cyl(.05,.05,.08,8,x,0,.26+i*.03,c),cyl(.06,.06,.025,8,x,.13,.26+i*.03,'#c0623a')])])},
pond:()=>join([dye(new T.CylinderGeometry(.72,.72,.03,6).translate(0,.015,0),'#6fc3d6'),[[.3,.2],[-.36,.1],[.1,-.36]].map(([x,z])=>dye(new T.CylinderGeometry(.11,.11,.02,7,1,false,.4,5.5).translate(x,.04,z),'#6fb556')),ball(.045,.3,.075,.2,'#f7a8c0',1,1,1,0),[0,1,2,3,4].map(i=>tube([-.5+.05*i,0,-.3+.06*i],[-.52+.06*i,.36-.03*i,-.3+.05*i],.01,.004,'#7fae4a',4)),[0,1,2,3,4,5,6].map(i=>ball(.07,Math.cos(i*.9)*.7,.02,Math.sin(i*.9)*.7,'#c9c2b4',1,.6,1,0))])};
/* 店：第一間是攤子，第二間是店面 */
const SHC=['#5fae45','#3fa07a','#7cc455','#4f9a3c','#b3d95a','#f1c95a','#ee5a3a','#dd8f3f','#a987c0','#4fb06a','#8a5236','#6fa24a'];
const stall=(c,big)=>{const k=SHC[c],p=mv(PROD[c](0),0,0,0,0,.22);if(!big)return join([box(.66,.24,.3,0,0,.05,'#e6b87c'),box(.7,.04,.36,0,.24,.05,'#f7e3c0'),[-.31,.31].map(x=>box(.035,.68,.035,x,0,-.08,WOOD)),[0,1,2,3,4,5].map(i=>dye(new T.BoxGeometry(.13,.03,.5).rotateX(.32).translate(-.325+i*.13,.68,.08),i%2?'#fffaf0':k)),mv(p,0,.94,0),[-.18,0,.18].map(x=>ball(.055,x,.31,.08,k,1,.8,1))]);
 return join([box(.86,.46,.6,0,0,-.05,WALL),box(.92,.05,.66,0,.46,-.05,k),box(.6,.3,.46,0,.5,-.1,'#fffaf0'),gable(.58,.22,.72,0,.8,-.1,k).rotateY(0),win(-.24,.24,.255,.24,.2),box(.2,.34,.03,.14,0,.245,'#6a4c38'),win(-.13,.66,.135,.12,.13),win(.13,.66,.135,.12,.13),[0,1,2,3,4,5].map(i=>dye(new T.BoxGeometry(.15,.025,.24).rotateX(.4).translate(-.375+i*.15,.43,.34),i%2?'#fffaf0':k)),mv(p,0,1.2,.1,0,1.15)])};

/* ---------- 狐狸、動物 ---------- */
const OR='#f2953f',CR='#fff3e0',BR='#6a4128';
function mkFox(mat){const g=new T.Group(),add=(geo,x=0,y=0,z=0,p=g)=>{const m=new T.Mesh(geo,mat);m.castShadow=true;m.position.set(x,y,z);p.add(m);return m};
 const body=new T.Group();g.add(body);
 add(join([lathe([[0,.2],[.13,.2],[.165,.3],[.15,.45],[.1,.56],[0,.57]],10,'#fff6e6'),lathe([[.0,.18],[.15,.18],[.182,.3],[.165,.42],[.15,.43]],10,'#3f8f5a').scale(1,1,1.03),box(.17,.13,.02,0,.4,.142,'#3f8f5a'),box(.11,.08,.02,0,.25,.182,'#337a4b'),tube([-.05,.56,.08],[0,.42,.17],.008,.008,'#2f5fa8',3),tube([.05,.56,.08],[0,.42,.17],.008,.008,'#2f5fa8',3),box(.055,.07,.012,0,.36,.17,'#f3f8ff')]),0,0,0,body);
 const head=new T.Group();head.position.set(0,.55,0);body.add(head);
 add(join([ball(.2,0,.16,0,OR,1.12,.95,1,2),ball(.13,0,.1,.12,CR,1.35,.75,.9,2),dye(new T.ConeGeometry(.07,.15,8).rotateX(PI/2).translate(0,.11,.26),CR),ball(.028,0,.125,.335,'#3a2a24'),[-1,1].map(s=>[ball(.03,s*.095,.2,.178,'#2b211d',.85,1.2,.5),ball(.009,s*.088,.215,.194,'#fff',1,1,1,0),mv(dye(new T.ConeGeometry(.075,.2,5),OR),s*.13,.34,-.01,0,1,0,-s*.28),mv(dye(new T.ConeGeometry(.046,.13,5),CR),s*.128,.33,.028,0,1,0,-s*.28),mv(dye(new T.ConeGeometry(.034,.075,5),BR),s*.148,.41,-.012,0,1,0,-s*.28),ball(.03,s*.15,.12,.13,'#ffb58a',1,.6,.5,0)])]),0,0,0,head);
 // 草帽
 const hat=add(join([cyl(.27,.28,.022,14,0,.3,-.01,'#f4d27a'),cyl(.12,.16,.11,12,0,.31,-.01,'#f7dc8f'),cyl(.163,.166,.03,12,0,.318,-.01,'#e8674a')]),0,.02,0,head);hat.rotation.x=-.12;
 const tail=new T.Group();tail.position.set(0,.28,-.13);body.add(tail);add(join([ball(.1,0,.04,-.12,OR,1,1,1.5,1),ball(.12,0,.12,-.25,OR,1,1.1,1.2,1),ball(.09,0,.22,-.34,CR,.95,1.2,1,1)]),0,0,0,tail);
 const legs=[-1,1].map(s=>add(join([cyl(.05,.045,.17,7,0,-.17,0,'#7d6a4f'),ball(.062,0,-.17,.025,'#8a5a38',1,.6,1.35,1)]),s*.075,.21,0));
 const arms=[-1,1].map(s=>{const a=new T.Group();a.position.set(s*.13,.5,.02);body.add(a);add(join([cyl(.035,.04,.16,7,0,-.15,0,'#fff6e6'),cyl(.03,.034,.08,7,0,-.22,0,OR),ball(.036,0,-.23,0,BR,1,1,1,1)]),0,0,0,a);a.rotation.z=s*.22;return a});
 const can=new T.Group();can.position.set(0,-.25,.06);arms[1].add(can);add(join([cyl(.07,.08,.12,9,0,-.08,.02,'#6fa8dc'),tube([0,-.05,.08],[0,.05,.2],.014,.012,'#5b93c6'),cyl(.034,.02,.02,8,0,.05,.205,'#5b93c6'),dye(new T.TorusGeometry(.05,.01,5,10,PI).rotateY(PI/2).translate(0,.04,.02),'#4a7fb0')]),0,0,0,can);can.visible=false;
 const bask=add(join([cyl(.15,.11,.12,10,0,0,0,'#c99a5c'),[0,1,2,3,4].map(i=>ball(.06,Math.cos(i*1.257)*.075,.14,Math.sin(i*1.257)*.075,['#7cc455','#ee5a3a','#a6d86a','#f3b53a','#5fae45'][i],1,1,1,0))]),0,.36,.2,body);bask.visible=false;
 Object.assign(g.userData,{body,head,tail,legs,arms,can,bask});return g}
const quad=(c,c2,o={})=>join([ball(.13,0,.2,0,c,.9,.85,1.55),ball(.1,0,.17,.02,c2,.85,.7,1.3),ball(.1,0,.32,.2,c,1,.92,.95),ball(.045,0,.29,.285,c2,1.1,.8,1),ball(.017,0,.305,.33,'#3a2a24',1,1,1,0),[-1,1].map(s=>[ball(.016,s*.042,.345,.287,'#2b211d',1,1.2,.6,0),mv(dye(new T.ConeGeometry(.04,o.ear||.09,4),c),s*.058,.42,.19,0,1,0,-s*.2),o.spot&&spot(s*.06,.42,.165,.02,'#fff'),[-.12,.13].map(z=>cyl(.026,.024,.13,6,s*.06,0,z,o.sock||c))]),tube([0,.23,-.18],[0,.34+(o.t||0),-.33],.028,.022,c),o.spots&&[...Array(12)].map((_,i)=>ball(.024,Math.sin(i*2.6)*.1,.25+.03*Math.cos(i),-.17+i*.03,o.spots,1,.7,1.4,0)),o.str&&[-.12,-.05,.02,.09].map(z=>dye(new T.TorusGeometry(.115,.012,3,8,PI).translate(0,.2,z),o.str))]);
const bird=(c,o={})=>join([ball(.1,0,o.h||.16,0,c,.85,.85,1.45),o.neck?tube([0,(o.h||.16)+.04,.1],[0,(o.h||.16)+o.neck,.17],.026,.02,o.nc||c):null,ball(.056,0,(o.h||.16)+(o.neck||.1)+.02,.17-(o.neck?0:.03),o.hc||c),mv(dye(new T.ConeGeometry(.02,o.bk||.09,5).rotateX(PI/2),o.bc||'#f3a83a'),0,(o.h||.16)+(o.neck||.1)+.015,.17+.05+(o.bk||.09)/2-(o.neck?0:.03)),[-1,1].map(s=>[ball(.01,s*.036,(o.h||.16)+(o.neck||.1)+.035,.2-(o.neck?0:.03),'#1f1a18',1,1,1,0),tube([s*.035,0,.01],[s*.035,o.h||.12,0],.008,.008,o.lc||'#4a4038',3),ball(.075,s*.075,(o.h||.16)+.01,-.03,o.w||c,.35,.7,1.6)]),o.tail&&tube([0,o.h||.16,-.12],[0,(o.h||.16)+(o.ty??.02),-.12-o.tail],.035,.012,o.tc||c,4),o.red&&ball(.034,0,(o.h||.16)+(o.neck||.1)+.02,.185,o.red,1.35,.8,.8,0),o.ring&&cyl(.034,.034,.018,8,0,(o.h||.16)+(o.neck||.1)*.62,.145,'#fff')]);
const ANIM={egret:()=>bird('#ffffff',{h:.28,neck:.24,bk:.12,bc:'#f3b53a'}),duck:()=>bird('#fff8e6',{h:.12,neck:.13,bk:.07,bc:'#f3933a',lc:'#f3933a',tail:.06,ty:.05,w:'#f3ead2'}),cat:()=>quad('#f0a04a','#fff3e0',{str:'#d97f2c',t:.12}),dog:()=>quad('#38332f','#4a433d',{ear:.12,t:.1}),pheasant:()=>bird('#b8682e',{h:.18,neck:.15,hc:'#24584a',nc:'#24584a',red:'#e0402c',ring:1,tail:.4,ty:.03,tc:'#a5713a',w:'#c98a4a',bk:.06,bc:'#e8dcae'}),kite:()=>join([bird('#f3f5f6',{h:.2,w:'#59636e',bk:.045,bc:'#3a3f45',tail:.12,lc:'#f3c23a'}),ball(.014,.04,.336,.172,'#c9302a'),ball(.014,-.04,.336,.172,'#c9302a')]),leopard:()=>quad('#cfa56a','#fbf0dc',{spots:'#5a3c22',spot:1,t:.02}),magpie:()=>bird('#2f6fd0',{h:.17,neck:.09,hc:'#20222a',nc:'#20222a',bc:'#e8402f',lc:'#e8402f',tail:.42,ty:-.02,tc:'#3f86e6',w:'#3f86e6'})};

/* ---------- 樹、草、遠景 ---------- */
const TREE={round:()=>join([tube([0,0,0],[0,.32,0],.05,.035,'#8a6244'),ball(.24,0,.46,0,'#fff',1,.92,1),ball(.17,.14,.36,.06,'#eee'),ball(.16,-.13,.38,-.05,'#f6f6f6')]),pine:()=>join([tube([0,0,0],[0,.2,0],.045,.035,'#7a5640'),[.24,.2,.15].map((r,i)=>dye(new T.ConeGeometry(r,.3,7).translate(0,.3+i*.19,0),i%2?'#f4f4f4':'#fff'))]),palm:c=>join([tube([0,0,0],[.05,.45,0],.045,.035,'#a98a66'),tube([.05,.45,0],[.13,.85,0],.035,.028,'#a98a66'),[...Array(8)].map((_,i)=>mv(leaf(.46,.13,.2,c||(i%2?'#fff':'#eee')),.13,.86,0,i*.785,1,-.25)),ball(.04,.16,.8,.05,'#c98a3a',1,1,1,0),ball(.04,.09,.8,-.04,'#c98a3a',1,1,1,0)]),bam:()=>join([[0,.09,-.08].map((x,i)=>[tube([x,0,i*.06-.05],[x*2.2,.9-.12*i,i*.1-.08],.02,.012,'#cfe08a'),[0,1,2,3].map(k=>mv(leaf(.22,.05,.07,k%2?'#fff':'#eee'),x*(1.4+.25*k),.5+.1*k-.1*i,i*.08-.06,k*1.7+i,1,-.1))])]),
 bush:()=>join([ball(.13,0,.09,0,'#fff',1.2,.8,1),ball(.09,.12,.06,.05,'#eee')]),grass:()=>join([0,1,2,3,4].map(i=>mv(leaf(.14,.03,.03,'#fff'),0,0,0,i*1.3,1,-1))),flower:()=>join([tube([0,0,0],[0,.13,0],.008,.006,'#6fae4a',3),ball(.035,0,.14,0,'#fff',1,.6,1,0)]),rock:()=>ball(.1,0,.03,0,'#fff',1.2,.7,1,0)};
/* 四個地方：草地、樹、遠景、天空。tr 是樹種，gr 依 冬春夏秋 */
const LOOK=[
{gr:['#b9c57f','#a6d66a','#8ccb56','#cfc463'],tr:['round','round','bam'],tc:['#8fae62','#7fc25a','#5fae48','#d9a13f'],fl:['#ffd23f','#ff9ab8','#fff3a8'],far:['#a9c79a','#8fb890','#c8dcae'],sky:['#bfe0ee','#a9dcf2','#7fcdf3','#f3d9a8']},
{gr:['#9cc684','#92d274','#77c266','#a9c873'],tr:['round','pine','bam'],tc:['#6fa56a','#6dbd5f','#4a9f56','#8fb35a'],fl:['#ffffff','#c9b6ff','#9fd8ff'],far:['#5f9f8c','#78b09c','#4a8a82'],sky:['#c3d6de','#b4dbe6','#8fd0e6','#c9d8d6']},
{gr:['#c3d36a','#b4da5c','#9fd24e','#cfd05a'],tr:['palm','palm','round'],tc:['#5fae48','#5cb84a','#45a344','#7fb045'],fl:['#ff5f7e','#ffb43a','#ff7fc0'],far:['#7fc3a0','#e8d59a','#9fd0a6'],sky:['#a8def0','#8fd8f3','#5cc4f0','#ffcf9a']},
{gr:['#9dbb7a','#93cc72','#78ba64','#c9b25c'],tr:['pine','pine','round'],tc:['#4f8a5a','#5aa35f','#3f8a50','#d97a3a'],fl:['#ffffff','#ffd9ec','#d9c6ff'],far:['#5d8f86','#7aa79c','#93b7ae'],sky:['#cfdfe8','#c6e2ea','#a5d6e6','#f0cfae']}];LOOK[4]=LOOK[0];

/* ---------- 地塊位置 ---------- */
const hx=(q,r)=>[Math.sqrt(3)*(q+r/2),1.5*r],key=(q,r)=>q+','+r;
const FIELD=[[-1,1],[0,1],[0,0],[-1,2],[1,0],[0,2],[1,1],[-2,2],[-2,1]],SITE={house:[-1,0],soil:[-2,0],mk:[0,-1],cold:[-1,-1],green:[1,-1],sense:[2,-1],box:[0,-2],brand:[1,-2],trace:[2,-2],pond:[2,0],proc:[1,-3]},
 SHOPAT=[[-3,1],[-3,2],[-3,0],[1,2],[2,1],[3,0],[3,-1],[3,-2],[-2,-1],[-1,-2],[3,-3],[0,-3]];
const ALL=[];for(let q=-3;q<=3;q++)for(let r=-3;r<=3;r++)if(Math.abs(q+r)<=3){const[x,z]=hx(q,r);ALL.push({q,r,x,z,k:key(q,r),d:Math.max(Math.abs(q),Math.abs(r),Math.abs(q+r)),up:0,want:0,h:0})}
const AT=Object.fromEntries(ALL.map(t=>[t.k,t]));ALL.forEach(t=>t.nb=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]].map(([a,b])=>AT[key(t.q+a,t.r+b)]).filter(Boolean));

const FW=window.FW=Object.assign(window.FW||{},{ok:false});let R;
FW.init=cvs=>{try{R=new T.WebGLRenderer({canvas:cvs,antialias:true,alpha:true,powerPreference:'low-power',preserveDrawingBuffer:!!FW.keep})}catch(e){return false}
FW.ok=true;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.98;
const sc=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,120);
const sun=new T.DirectionalLight('#fff0d0',3.1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8.5,right:8.5,top:8.5,bottom:-8.5,near:2,far:34});sun.shadow.normalBias=.03;sun.shadow.radius=3;sc.add(sun,sun.target);
const hemi=new T.HemisphereLight('#dff1ff','#b9a878',1.5);sc.add(hemi);
const uT={value:0},uWd={value:.4},uGl={value:0};
/* 風吹：越高的地方搖越多。窗戶晚上會亮 */
const mk=(o={},sway=0,glow=0)=>{const m=new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.85,side:T.DoubleSide,...o});if(sway||glow)m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uT,uWd,uGl});if(sway)s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uT;uniform float uWd;').replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 ip=instanceMatrix[3].xyz;
#else
vec3 ip=vec3(0.);
#endif
float hh=max(0.,position.y);float ph=uT*2.2+ip.x*1.7+ip.z*1.1+modelMatrix[3].x*1.3+modelMatrix[3].z;transformed.x+=(sin(ph)+.4*sin(ph*2.7))*hh*hh*uWd*${sway.toFixed(2)};transformed.z+=cos(ph*.8)*hh*hh*uWd*${(sway*.5).toFixed(2)};`);
 if(glow)s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uGl;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nfloat wy=step(.93,vColor.r)*step(.8,vColor.g)*step(vColor.b,.56);totalEmissiveRadiance+=vec3(1.,.72,.3)*wy*uGl*1.6;')};return m};
const M={solid:mk(),bld:mk({},0,1),plant:mk({roughness:.7},.55),tree:mk({},.16),fox:mk({roughness:.8})};
const cast=(g,m,s=1)=>{const o=new T.Mesh(g,m);o.castShadow=!!s;o.receiveShadow=true;return o};

/* 地塊 */
const NT=ALL.length,topG=(()=>{const g=dye(new T.CylinderGeometry(.9,.965,.07,6).translate(0,-.035,0),'#fff');return g})(),sideG=join([dye(new T.CylinderGeometry(.965,.93,.5,6).translate(0,-.32,0),'#a8754a'),dye(new T.CylinderGeometry(.93,.62,.42,6).translate(0,-.78,0),'#85583a')]);
const tops=new T.InstancedMesh(topG,mk({flatShading:true}),NT),sides=new T.InstancedMesh(sideG,mk(),NT);for(const o of[tops,sides]){o.frustumCulled=false;o.receiveShadow=true;sc.add(o)}sides.castShadow=true;
ALL.forEach((t,i)=>{t.i=i;t.tone=rr(-.025,.025);t.g=new T.Group();t.g.position.set(t.x,0,t.z);t.g.visible=false;sc.add(t.g);t.col=Co('#a6d66a')});
const kindOf={};FIELD.forEach(([q,r],i)=>kindOf[key(q,r)]={field:i});for(const k in SITE)kindOf[key(...SITE[k])]={site:k};SHOPAT.forEach(([q,r],i)=>kindOf[key(q,r)]={shop:i});

/* 田 */
const soilC=Co('#8a5c3a'),wetC=Co('#5e3c28'),fields=FIELD.map(([q,r],i)=>{const t=AT[key(q,r)],g=new T.Group();t.g.add(g);
 const ridge=cast(join([-.46,0,.46].map((z,k)=>dye(new T.CylinderGeometry(.13,.17,k===1?1.42:1.1,6).rotateZ(PI/2).scale(1,.5,1).translate(0,.02,z),'#fff'))),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1}));g.add(ridge);
 return{t,g,ridge,c:-1,im:null,s:-1,wet:0,bump:0,ss:0}});
const plantG={},pg=c=>{if(!plantG[c]){seed=31+c*7;plantG[c]=PLANT[c]()}return plantG[c]};
const m4=new T.Matrix4(),qq=new T.Quaternion(),sv=V(),pv=V(),UP=V(0,1,0),young=Co('#e2ff9a'),white=Co('#ffffff'),tc=Co('#fff');
function setCrop(f,c){if(f.c===c)return;if(f.im){f.g.remove(f.im);f.im.dispose()}f.c=c;f.s=-1;const L=LAY[c];f.im=new T.InstancedMesh(pg(c),M.plant,L.length);f.im.castShadow=true;f.im.receiveShadow=true;f.im.frustumCulled=false;f.rot=L.map((_,i)=>(c===3?0:(i*2.39)%6.28));f.jit=L.map((_,i)=>.9+.2*((i*.618)%1));L.forEach((_,i)=>f.im.setColorAt(i,white));f.g.add(f.im)}
function growF(f,g,dt){const goal=g;f.ss+=(goal-f.ss)*Math.min(1,dt*(goal<f.ss?14:5));const b=f.bump>0?Math.sin(f.bump*PI)*.22:0;f.bump=Math.max(0,f.bump-dt*2.6);const key=Math.round((f.ss+b)*140);if(key===f.s)return;f.s=key;const L=LAY[f.c],P=PSC[f.c],s=f.c===3||f.c===10||f.c===11?.55+.45*f.ss:.3+.7*Math.pow(f.ss,.8);tc.copy(young).lerp(white,Math.min(1,f.ss*1.3));L.forEach(([x,z],i)=>{const k=s*P*f.jit[i];qq.setFromAxisAngle(UP,f.rot[i]);m4.compose(pv.set(x,.06,z),qq,sv.set(k*(1-b*.4),k*(1+b),k*(1-b*.4)));f.im.setMatrixAt(i,m4);f.im.setColorAt(i,tc)});f.im.instanceMatrix.needsUpdate=true;f.im.instanceColor.needsUpdate=true}

/* 建築和店 */
const sites={};for(const k in SITE){sites[k]={t:AT[key(...SITE[k])],m:null,l:-1,p:0}}
const shops=SHOPAT.map(([q,r],i)=>({t:AT[key(q,r)],m:null,l:0,p:0,c:i}));
const swap=(o,l,geo)=>{if(o.l===l)return;if(o.m){o.t.g.remove(o.m);o.m.geometry.dispose()}o.l=l;o.m=null;if(!l)return;seed=99+o.t.i;o.m=cast(geo(),M.bld);o.m.rotation.y=clampFace(o.t);o.p=1;o.t.g.add(o.m)};
const clampFace=t=>Math.max(-.5,Math.min(.5,-t.x*.09));

/* 裝飾：依地方重種 */
let deco=null,lookN=-1,seasN=-1;const treeG={};
function planting(at){if(deco)deco.forEach(d=>{sc.remove(d.im);d.im.dispose()});seed=77+at*31;const L=LOOK[at],by={};const put=(k,t,x,z,s,c)=>{(by[k]=by[k]||[]).push({t,x,z,s:s*rr(.85,1.15),r:rr(0,6.28),c})};
 ALL.forEach(t=>{t.h=at===3?Math.max(0,(-t.z-1)*.13)+(t.d===3&&t.z<0?.1:0):at===1?0:0;const k=kindOf[t.k];if(k&&k.field!==undefined)return;
  const edge=(n,f)=>{const o=rr(0,6);for(let i=0;i<n;i++){const a=o+i*6.283/n+rr(-.3,.3);f(Math.cos(a)*rr(.64,.74),Math.sin(a)*rr(.6,.72))}};
  if(!k){const n=1+Math.floor(rnd()*3);if(t.z<3)edge(n,(x,z)=>put(pick(L.tr),t,x*.7,z*.7,rr(.9,1.3),'t'));else edge(2,(x,z)=>put('bush',t,x*.7,z*.7,1,'t'));edge(4,(x,z)=>put('grass',t,x,z,1.2,'g'));edge(3,(x,z)=>put('flower',t,x*.8,z*.8,1.1,pick(L.fl)));if(rnd()<.5)put('rock',t,rr(-.4,.4),rr(-.4,.4),1,'#cfc8ba')}
  else{edge(3,(x,z)=>{if(z<.35)put('grass',t,x,z,1,'g')});if(t.z<1&&k.site!=='pond')put(k.site==='house'?'bush':pick(['bush',L.tr[0]]),t,(t.x<0?-1:1)*.6,-.42,.72,'t');edge(2,(x,z)=>z>.3&&put('flower',t,x,z,.9,pick(L.fl)))}});
 deco=Object.entries(by).map(([k,a])=>{const g=treeG[k]=treeG[k]||TREE[k](),im=new T.InstancedMesh(g,M.tree,a.length);im.castShadow=k!=='grass'&&k!=='flower';im.receiveShadow=true;im.frustumCulled=false;sc.add(im);a.forEach((o,i)=>im.setColorAt(i,white));return{im,a}});dirty=true;seasN=-1}
let dirty=true;
let nPl=0;function tint(at,s){const L=LOOK[at];ALL.forEach(t=>{const fi=kindOf[t.k]?.field,f=fi!==undefined&&fi<nPl;t.base=Co(f?'#9a6b45':L.gr[s]).offsetHSL(0,0,t.tone)});const tree=Co(L.tc[s]);deco.forEach(d=>{d.a.forEach((o,i)=>{const c=o.c==='t'?tree.clone().offsetHSL((i*.37%1-.5)*.035,0,(i*.61%1-.5)*.09):o.c==='g'?Co(L.gr[s]).offsetHSL(0,.02,-.07):Co(o.c);d.im.setColorAt(i,c)});d.im.instanceColor.needsUpdate=true});dirty=true}
function layout(){ALL.forEach((t,i)=>{const y=t.up<=0?-9:(t.up-1)*2.4+t.h,s=t.up<=0?1e-4:Math.min(1,.4+t.up*.6);t.g.visible=t.up>.01;t.g.position.y=y;t.g.scale.setScalar(s);m4.compose(pv.set(t.x,y,t.z),qq.identity(),sv.setScalar(s));tops.setMatrixAt(i,m4);sides.setMatrixAt(i,m4);tops.setColorAt(i,t.base||white);sides.setColorAt(i,white)});for(const o of[tops,sides]){o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true}
 deco.forEach(d=>{d.a.forEach((o,i)=>{const t=o.t,y=t.g.position.y,s=t.up<=0?1e-4:o.s*Math.max(1e-4,t.up*1.6-.6);qq.setFromAxisAngle(UP,o.r);m4.compose(pv.set(t.x+o.x,y,t.z+o.z),qq,sv.setScalar(s));d.im.setMatrixAt(i,m4)});d.im.instanceMatrix.needsUpdate=true})}

/* 遠景 */
let far=null,train=null;const hexP=(r,h,c)=>dye(new T.CylinderGeometry(r*.96,r,h,6).translate(0,h/2,0),c);
function backdrop(at){if(far){sc.remove(far);far.traverse(o=>o.geometry?.dispose())}far=new T.Group();train=null;seed=500+at;const L=LOOK[at],sky=Co(L.sky[1]),g=[],GY=-9.5;
 /* 農場下面的大地：一樣是六角地塊，越遠越淡 */
 const fog=(c,x,z)=>'#'+Co(c).lerp(sky,Math.min(.88,.04+Math.hypot(x,z+2)*.024)).getHexString(),R1=1.7;
 const map=[ // 每個地方：[顏色, 高度]，null 是海
  (x,z)=>{const n=Math.sin(x*.5)+Math.sin(z*.6+x*.2);return z<-21?['#86b07a',1.5+1.6*Math.abs(Math.sin(x*.3))]:[n>.7?'#e6cf6a':n>-.1?'#a5cf62':n>-.9?'#7fbf5a':'#c9a06a',rr(0,.25)]},
  (x,z)=>x>7+z*.35?null:z<-13||x<-15?['#4f8f74',1.5+(Math.max(0,-z-13)*.35+Math.max(0,-x-15)*.3)+rr(0,1.6)]:[rnd()<.35?'#9fd6dc':'#8cc96a',rr(0,.2)],
  (x,z)=>z<-14?null:z<-11?['#f0dfa8',.1]:[rnd()<.3?'#c9d05a':rnd()<.5?'#6fbb55':'#94cf5c',rr(0,.3)],
  (x,z)=>[z<-8?pick(['#4f8f6e','#5f9f72','#6fae78']):pick(['#6fb562','#58a058','#84c26a']),Math.max(0,-z*.32+Math.abs(x)*.12+2.4*Math.abs(Math.sin(x*.33+z*.2)))+rr(0,.7)]][at%4];
 const sea=at===1?'#4fb0c6':'#3fbbd6';
 for(let a=-19;a<=19;a++)for(let b=-20;b<=9;b++){const x=Math.sqrt(3)*R1*(a+(b&1)/2),z=1.5*R1*b;if(Math.hypot(x,z+4)>34)continue;const m=map(x,z),h=m?m[1]:-.35,c=Co(fog(m?m[0]:sea,x,z)).offsetHSL(0,0,rr(-.012,.012));g.push(dye(new T.CylinderGeometry(R1*.97,R1*.97,h+4,6,1,true).translate(x,GY+h/2-2,z),'#'+c.clone().lerp(Co('#4a6a5a'),.16).getHexString()),dye(new T.CircleGeometry(R1*.97,6).rotateZ(PI/6).rotateX(-PI/2).translate(x,GY+h,z),'#'+c.getHexString()));
  if(m&&h<2.5&&rnd()<.3){const k=rnd(),y=GY+h;if(at===2&&k<.6)g.push(mv(TREE.palm(fog('#5cb84a',x,z)),x,y,z,rr(0,6),1.5));else if(at===3||k<.75)g.push(ball(.42,x+rr(-.6,.6),y+.3,z+rr(-.6,.6),fog('#5a9f58',x,z),1.1,.9,1,0),ball(.34,x+rr(-.9,.9),y+.2,z+rr(-.9,.9),fog('#6fb562',x,z),1.1,.9,1,0));else g.push(box(.62,.4,.46,x,y,z,fog('#fff6e6',x,z)),gable(.5,.26,.72,x,y+.38,0,fog('#e8674a',x,z)).translate(0,0,z))}}
 if(at===1)for(let i=0;i<9;i++)g.push(hexP(1.15,1+[.6,1,1.6,2.1,1.7,1.1,.7,.6,.9][i],fog('#4f8a72',14,-18)).translate(10+i*.95,GY-.6,-17+.3*(i%2)));
 if(at===2)for(let i=0;i<5;i++){const x=-14+i*7,z=-16.5;g.push(tube([x,GY,z],[x,GY+4.6,z],.1,.06,fog('#ffffff',x,z)),[0,1,2].map(k=>tube([x,GY+4.6,z+.1],[x+Math.sin(k*2.09+i)*1.7,GY+4.6+Math.cos(k*2.09+i)*1.7,z+.1],.08,.02,fog('#ffffff',x,z))))}
 if(at%4===0){const y=GY+2.4,z=-10.5;for(let i=-6;i<=6;i++)g.push(box(.5,2.5,.5,i*4.4,GY,z,fog('#d5dad6',6,z)));g.push(box(60,.3,1.1,0,y,z,fog('#eef1ec',4,z)));
  const car=x=>join([box(2.3,.5,.62,x,0,0,'#fafcfb'),box(2.32,.13,.64,x,.25,0,'#33485a'),box(2.32,.06,.645,x,.1,0,'#2f9e8f')]),nose=s=>mv(dye(new T.CylinderGeometry(.02,.36,1.1,8).rotateZ(-PI/2).scale(1,.7,.86),'#fafcfb'),s*4.05,.24,0,s<0?PI:0);train=cast(join([-2.4,0,2.4].map(x=>car(x)).concat([nose(1),nose(-1)])),M.solid,0);train.position.set(-14,y+.32,z);far.add(train)}
 const m=cast(join(g),M.solid,0);m.receiveShadow=false;far.add(m);sc.add(far)}

/* 雲 */
seed=9;const cl=[];for(let c=0;c<9;c++){const g=[];const n=3+Math.floor(rnd()*3);for(let i=0;i<n;i++)g.push(ball(rr(.45,.8)*(1-Math.abs(i-(n-1)/2)/n),(i-(n-1)/2)*.62,rr(-.06,.1),rr(-.15,.15),'#ffffff',1.2,.62,.9));const o=new T.Mesh(join(g),new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1,emissive:'#b9cbdc',emissiveIntensity:.35,transparent:true,opacity:.94}));const low=c<5;o.position.set(rr(-13,13),low?rr(-5.5,-3.4):rr(-4.4,-2.6),low?rr(-3,8):rr(-13,-7));o.scale.setScalar(low?rr(1,1.7):rr(.9,1.4));o.userData.v=rr(.08,.2);sc.add(o);cl.push(o)}

/* 雨、花瓣、螢火蟲 */
const NR=260,rainG=new T.BufferGeometry(),rp=new Float32Array(NR*6),rv=[...Array(NR)].map(()=>[rr(-9,9),rr(0,9),rr(-7,7)]);rainG.setAttribute('position',new T.BufferAttribute(rp,3));const rain=new T.LineSegments(rainG,new T.LineBasicMaterial({color:'#dff3ff',transparent:true,opacity:.6}));rain.frustumCulled=false;rain.visible=false;sc.add(rain);
const NP=26,petG=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute([0,0,-.07,-.045,.01,0,0,0,.07,0,0,-.07,0,0,.07,.045,.01,0],3));petG.computeVertexNormals();const pets=new T.InstancedMesh(petG,new T.MeshStandardMaterial({side:T.DoubleSide,roughness:1}),NP),ps=[...Array(NP)].map(()=>[rr(-8,8),rr(0,7),rr(-6,6),rr(0,6)]);pets.frustumCulled=false;pets.setColorAt(0,white);sc.add(pets);
const NF=30,ffG=new T.BufferGeometry(),fp=new Float32Array(NF*3),f0=[...Array(NF)].map(()=>[rr(-5.5,5.5),rr(.3,1.3),rr(-4,4.5),rr(0,6)]);ffG.setAttribute('position',new T.BufferAttribute(fp,3));const ff=new T.Points(ffG,new T.PointsMaterial({color:'#e9ff7a',size:9,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,blending:T.AdditiveBlending}));ff.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat q=length(gl_PointCoord-.5)*2.;diffuseColor.a*=pow(max(0.,1.-q),1.5);')};ff.frustumCulled=false;sc.add(ff);
/* 水滴和跳起來的菜 */
const NW=40,drops=new T.InstancedMesh(new T.IcosahedronGeometry(.032,0),new T.MeshStandardMaterial({color:'#8fd6f7',roughness:.2,emissive:'#3f9fd0',emissiveIntensity:.3}),NW),dw=[...Array(NW)].map(()=>({t:0}));drops.frustumCulled=false;sc.add(drops);let di=0;
const fly=[...Array(9)].map(()=>{const m=new T.Mesh(new T.BufferGeometry(),M.solid);m.visible=false;m.castShadow=true;sc.add(m);return{m,t:1}});const prodG={},prod=c=>prodG[c]||(seed=5+c,prodG[c]=mv(PROD[c](0),0,0,0,0,.34));
/* 狐狸 */
const fox=mkFox(M.fox),F=fox.userData,home=[AT[key(...SITE.house)].x+.15,AT[key(...SITE.house)].z+.98];fox.scale.setScalar(1.12);fox.position.set(home[0],0,home[1]);sc.add(fox);
const fs={x:home[0],z:home[1],ry:.3,act:'idle',t:0,q:[],idle:4,to:null};
const spotOf=i=>{const t=fields[i].t;return[t.x+(t.x>.5?-.74:.74),t.z+.42]};
function foxAct(dt,st){const want=fs.q[0];let walk=0;
 if(fs.act==='idle'){fs.idle-=dt;if(want!==undefined){fs.q.shift();fs.to={p:spotOf(want.i),i:want.i,do:want.do};fs.act='go'}else if(fs.idle<0){fs.idle=5+Math.random()*6;const n=st.plots.length,i=Math.floor(Math.random()*n);if(Math.random()<.35)fs.to={p:home,do:'rest'};else fs.to={p:spotOf(i),i,do:st.plots[i].g>.6?'pick':'look'};fs.act='go'}}
 if(fs.act==='go'){const[x,z]=fs.to.p,dx=x-fs.x,dz=z-fs.z,d=Math.hypot(dx,dz),v=fs.to.do==='water'?4.6:1.5;if(d<.06){fs.act=fs.to.do;fs.t=0;if(fs.act==='rest'||fs.act==='look')fs.act='idle'}else{const s=Math.min(d,v*dt);fs.x+=dx/d*s;fs.z+=dz/d*s;const a=Math.atan2(dx,dz);let e=a-fs.ry;e=Math.atan2(Math.sin(e),Math.cos(e));fs.ry+=e*Math.min(1,dt*12);walk=v}}
 else if(fs.act==='water'||fs.act==='pick'){const t=fields[fs.to.i].t,a=Math.atan2(t.x-fs.x,t.z-fs.z);let e=a-fs.ry;e=Math.atan2(Math.sin(e),Math.cos(e));fs.ry+=e*Math.min(1,dt*14);fs.t+=dt;if(fs.act==='water'&&fs.t>.1&&fs.t<.75)for(let k=0;k<2;k++){const o=dw[di++%NW];o.t=1;o.p=[fs.x+Math.sin(fs.ry)*.42,.75,fs.z+Math.cos(fs.ry)*.42];o.v=[Math.sin(fs.ry)*rr(.6,1.5)+rr(-.4,.4),rr(.2,.9),Math.cos(fs.ry)*rr(.6,1.5)+rr(-.4,.4)]}if(fs.t>(fs.act==='water'?(fs.q.length?.45:.9):1.6)){fs.act='idle';fs.idle=2.5}}
 else if(fs.act!=='joy'){let e=yaw+.25-fs.ry;e=Math.atan2(Math.sin(e),Math.cos(e));fs.ry+=e*Math.min(1,dt*2)}
 if(fs.act==='joy'){fs.t+=dt;if(fs.t>.9)fs.act='idle'}
 const w=Math.sin(tt*(walk>3?17:9)),on=walk?1:0,ty=hAt(fs.x,fs.z);fox.position.set(fs.x,ty+(walk?Math.abs(w)*.05:0)+(fs.act==='joy'?Math.abs(Math.sin(fs.t*7))*.28:0),fs.z);fox.rotation.y=fs.ry;
 F.legs[0].rotation.x=w*.7*on;F.legs[1].rotation.x=-w*.7*on;F.arms[0].rotation.x=-w*.6*on;const can=fs.act==='water'||fs.to?.do==='water'&&fs.act==='go',bk=fs.act==='pick'||fs.act==='joy';F.can.visible=can;F.bask.visible=bk;F.arms[1].rotation.x=can?(fs.act==='water'?-1.15:-.5):bk?-1.1:w*.6*on;if(bk)F.arms[0].rotation.x=-1.1;F.arms[0].rotation.z=bk?-.05:-.22;F.arms[1].rotation.z=bk?.05:.22;F.can.rotation.x=fs.act==='water'?.75:.4;
 F.tail.rotation.y=Math.sin(tt*(fs.act==='joy'?12:2.4))*.3;F.body.scale.y=1+Math.sin(tt*2.2)*.012;F.head.rotation.y=fs.act==='idle'?Math.sin(tt*.5)*.35:0;F.head.rotation.z=Math.sin(tt*.8)*.04}
const near=(x,z)=>{let b=null,d=9;for(const t of ALL){const e=Math.hypot(t.x-x,t.z-z);if(e<d){d=e;b=t}}return d<1?b:null},hAt=(x,z)=>{const t=near(x,z);return t&&t.up>.9?t.h:0};
/* 動物 */
let gid=null,gm=null,gt=null,ga=0;const guests={};
function guest(id,dt){if(id!==gid){if(gm)gm.visible=false;gid=id;gm=null;ga=0;if(id){const m=guests[id]=guests[id]||cast(ANIM[id](),M.fox);if(!m.parent)sc.add(m);gm=m;const c=ALL.filter(t=>t.up>.95&&t.d>0&&!(kindOf[t.k]&&kindOf[t.k].shop===undefined&&kindOf[t.k].field===undefined)&&(t.z>-1));const f=c.filter(t=>t.z>.5);const a=f.length?f:c;gt=a[Math.floor(Math.random()*a.length)]||fields[0].t;m.position.set(gt.x+(gt.x>0?-.15:.15),0,gt.z+.55);m.scale.setScalar(1e-3)}}
 if(!gm)return;gm.visible=true;ga+=dt;const s=Math.min(1,ga*2.2)*1.55;gm.scale.setScalar(s);const h=Math.max(0,Math.sin(ga*3.1))*(Math.floor(ga)%3===0?.13:0);gm.position.y=hAt(gm.position.x,gm.position.z)+.03+h+Math.max(0,1-ga*1.6)*2;gm.rotation.y=.35+Math.sin(ga*.7)*.7}

/* 鏡頭 */
let yaw=-.32,pit=.74,zoom=1,tt=0,rad=4.2,off=0,W=1,H=1,yv=0;
FW.size=()=>{W=cvs.clientWidth;H=cvs.clientHeight;if(!W||!H)return;R.setPixelRatio(Math.min(FW.low?1.3:2,devicePixelRatio||1));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()};
FW.turn=(dx,dy=0)=>{yaw-=dx*.008;yv=-dx*.008;pit=Math.max(.42,Math.min(1.2,pit+dy*.005))};FW.zoomBy=k=>{zoom=Math.max(.55,Math.min(3.2,zoom*k))};FW.reset=()=>{zoom=1;pit=.74;off=0};
const ctr=V(0,0,0);
const ray=new T.Raycaster(),pl=new T.Plane(V(0,1,0),-.1),hp=V();
const scr=(x,y,z)=>{pv.set(x,y,z).project(cam);return[(pv.x+1)/2*W,(1-pv.y)/2*H]};
FW.hit=(x,y)=>{if(gm&&gid){const[a,b]=scr(gm.position.x,gm.position.y+.3,gm.position.z);if(Math.hypot(a-x,b-y)<34)return{guest:gid}}{const[a,b]=scr(fs.x,.7,fs.z);if(Math.hypot(a-x,b-y)<20)return{fox:1}}ray.setFromCamera({x:x/W*2-1,y:1-y/H*2},cam);if(!ray.ray.intersectPlane(pl,hp))return null;const t=near(hp.x,hp.z);if(!t||t.up<.5){return null}return kindOf[t.k]||{grass:1}};
FW.at=i=>{const t=fields[i].t;return scr(t.x,t.g.position.y+.7,t.z)};FW.guestAt=()=>gm&&gid?scr(gm.position.x,gm.position.y+.75*1.2,gm.position.z):null;FW.foxAt=()=>scr(fs.x,1.75,fs.z);FW.siteAt=k=>{const t=sites[k].t;return scr(t.x,t.g.position.y+.9,t.z)};
FW.water=i=>{fields[i].wet=1;fields[i].bump=1;if(fs.q.length<4)fs.q.push({i,do:'water'});if(fs.act==='go'&&fs.to.do!=='water')fs.act='idle'};
FW.joy=()=>{if(fs.act!=='water'){fs.act='joy';fs.t=0}};
FW.crop=i=>{const f=fields[i];f.ss=0;f.s=-1;f.last=tt;if(calm)return;const o=fly.find(o=>o.t>=1);if(!o||f.c<0)return;o.m.geometry=prod(f.c);o.t=0;o.x=f.t.x;o.z=f.t.z;o.y=f.t.h};
FW.shake=(k,l)=>{const o=k==='shop'?shops[l]:sites[k];if(o)o.p=1};

/* st：at 地方、mon 月份、rain、storm、plots:[{c,g}]、u 設備等級、sh 店、guest、day 0~1 */
let first=true;
FW.paint=(dt,st)=>{dt=Math.min(.1,dt);tt+=dt;uT.value=calm?0:tt;const at=st.at,s=st.mon===11||st.mon<2?0:st.mon<5?1:st.mon<8?2:3;
 if(lookN!==at){lookN=at;planting(at);backdrop(at);fields.forEach(f=>{f.c=-1});first=true}if(seasN!==s||nPl!==st.plots.length){seasN=s;nPl=st.plots.length;tint(at,s)}
 /* 哪些地塊要出現：有用到的，加上它們的鄰居 */
 ALL.forEach(t=>t.want=0);const use=t=>{t.want=1;t.nb.forEach(n=>{if(n.d<3)n.want=1})};st.plots.forEach((_,i)=>use(fields[i].t));sites.house.t.want=1;
 const U=st.u;for(const k in sites){const l=k==='house'||k==='pond'&&(st.plots.length>3)?1:k==='pond'?0:U[k]||0;swap(sites[k],k==='proc'?(l?2+(st.pr??-1):0):k==='soil'?Math.ceil(l/4)*4:k==='mk'?Math.min(8,l):k==='sense'?l:k==='brand'?l>3?4:l?1:0:l?1:0,()=>BLD[k](sites[k].l));if(l)sites[k].t.want=1}
 st.sh.forEach((l,i)=>{swap(shops[i],l,()=>stall(i,l>1));if(l){shops[i].t.want=1;shops[i].t.nb.forEach(n=>{if(n.d===2)n.want=1})}});if(st.plots.length>6)for(const k of['-3,3','-2,3','-1,3','0,3'])if(AT[k])AT[k].want=1;if(st.plots.length>7)ALL.forEach(t=>{if(t.d===3&&t.nb.filter(n=>n.want&&n.d<3).length>1&&(t.i%3===0))t.want=1});
 let mvg=dirty;let x0=99,x1=-99,z0=99,z1=-99;ALL.forEach(t=>{if(t.want){x0=Math.min(x0,t.x);x1=Math.max(x1,t.x);z0=Math.min(z0,t.z);z1=Math.max(z1,t.z)}});const cx=(x0+x1)/2,cz=(z0+z1)/2,span=Math.max(...ALL.map(t=>t.want?Math.hypot(t.x-cx,(t.z-cz)*.92):0));ALL.forEach(t=>{const w=t.want;if(first)t.up=w;else if(Math.abs(t.up-w)>.002){t.up+=(w-t.up)*Math.min(1,dt*3.5);if(Math.abs(t.up-w)<.004)t.up=w;mvg=true}});dirty=false;if(mvg)layout();
 for(const o of[...Object.values(sites),...shops])if(o.m){o.p=Math.max(0,o.p-dt*1.7);const e=o.p;o.m.scale.set(1-.18*Math.sin(e*PI*2)*e,1+.32*Math.sin(e*PI*3)*e,1-.18*Math.sin(e*PI*2)*e)}
 fields.forEach((f,i)=>{const p=st.plots[i];f.g.visible=!!p;if(!p)return;setCrop(f,p.c);growF(f,p.fast?.55+.45*Math.abs(Math.sin(tt*2.4+i)):p.g,first?1:dt);f.wet=Math.max(st.rain?.8:0,f.wet-dt*.22);f.ridge.material.color.copy(soilC).lerp(wetC,f.wet)});
 /* 光和天氣 */
 const day=st.day,nt=Math.max(0,Math.min(1,(Math.abs(day-.5)-.39)*14)),dusk=Math.max(0,1-Math.abs(Math.abs(day-.5)-.38)*11);uGl.value=nt;uWd.value=st.storm?2.4:st.rain?.8:.4;
 const a=(day-.5)*1.5;sun.position.set(-7+a*7,13,6.5-Math.abs(a)*2);sun.color.set('#fff0d0').lerp(Co('#ffa868'),dusk*.75).lerp(Co('#a9c4ff'),nt);sun.intensity=(st.rain?1.5:3.1)*(1-nt*.62);hemi.intensity=(st.rain?1.75:1.5)*(1-nt*.22);hemi.color.set('#dff1ff').lerp(Co('#7f97e0'),nt);
 rain.visible=st.rain&&!calm;if(rain.visible){const w=st.storm?.45:.08;for(let i=0;i<NR;i++){const r=rv[i];r[1]-=dt*11;if(r[1]<0){r[1]+=9;}const x=r[0]+w*r[1];rp.set([x,r[1],r[2],x+w*.34,r[1]+.34,r[2]],i*6)}rainG.attributes.position.needsUpdate=true}
 pets.visible=(s===1||s===3)&&!st.rain&&!calm;if(pets.visible){ps.forEach((p,i)=>{p[1]-=dt*.35;p[0]+=dt*.35;if(p[1]<-1){p[1]=6.5;p[0]=rr(-9,7)}qq.setFromEuler(new T.Euler(tt+p[3],p[3],tt*.7+p[3]));m4.compose(pv.set(p[0]+Math.sin(tt+p[3])*.3,p[1],p[2]),qq,sv.setScalar(1.3));pets.setMatrixAt(i,m4);pets.setColorAt(i,Co(s===1?'#ffc2d6':i%2?'#e89a3a':'#d9702f'))});pets.instanceMatrix.needsUpdate=true;pets.instanceColor.needsUpdate=true}
 ff.material.opacity=nt*(st.rain?0:.9)*(s===1||s===2?1:.35);if(nt>0){f0.forEach((p,i)=>fp.set([p[0]+Math.sin(tt*.5+p[3])*.7,p[1]+Math.sin(tt*.9+p[3]*2)*.25,p[2]+Math.cos(tt*.4+p[3])*.7],i*3));ffG.attributes.position.needsUpdate=true}
 dw.forEach((o,i)=>{if(o.t>0){o.t-=dt*1.3;o.v[1]-=dt*6;for(let k=0;k<3;k++)o.p[k]+=o.v[k]*dt;if(o.p[1]<.08)o.t=0}m4.compose(o.t>0?pv.set(...o.p):pv.set(0,-20,0),qq.identity(),sv.setScalar(1));drops.setMatrixAt(i,m4)});drops.instanceMatrix.needsUpdate=true;
 fly.forEach(o=>{if(o.t>=1){o.m.visible=false;return}o.t+=dt*1.15;const e=o.t;o.m.visible=true;o.m.position.set(o.x,o.y+.3+Math.sin(Math.min(1,e)*PI*.62)*1.35,o.z);o.m.rotation.y=e*5;o.m.scale.setScalar(Math.max(.01,e<.2?e*5:e>.75?(1-e)*4:1))});
 cl.forEach(o=>{o.position.x+=dt*o.userData.v*(st.storm?6:1);if(o.position.x>15)o.position.x=-15});if(train){train.position.x+=dt*11;if(train.position.x>95)train.position.x=-34}
 foxAct(dt,st);guest(st.guest,dt);
 yaw+=yv*dt*8;yv*=Math.exp(-dt*5);const want=span+.95;rad+=(want-rad)*(first?1:Math.min(1,dt*2));const f=Math.tan(cam.fov*PI/360),need=Math.max(rad*.98/(f*cam.aspect),(rad*.9*Math.sin(pit)+1)/f)*(st.look?.98:1)/zoom;
 {const k=first?1:Math.min(1,dt*2);ctr.x+=(cx-ctr.x)*k;ctr.z+=(cz-.35-ctr.z)*k}cam.position.set(Math.sin(yaw)*Math.cos(pit)*need,Math.sin(pit)*need,Math.cos(yaw)*Math.cos(pit)*need).add(ctr);cam.lookAt(ctr.x,.1,ctr.z);
 first=false;R.render(sc,cam)};

/* 圖示：kind 是 prod/bld/shop/anim/fox，輸出去背的小圖 */
FW.thumb=(kind,a,b)=>{const Z=new T.Scene(),l=new T.DirectionalLight('#fff3dc',3.3),c=new T.PerspectiveCamera(22,1,.1,40);l.position.set(-2.2,3.4,3);Z.add(l,new T.HemisphereLight('#eef7ff','#cdb893',1.9));let g;seed=17;if(kind==='prod')g=new T.Mesh(PROD[a](b||0),M.fox);if(kind==='bld')g=new T.Mesh(BLD[a](b||1),M.fox);if(kind==='shop')g=new T.Mesh(stall(a,b),M.fox);if(kind==='anim')g=new T.Mesh(ANIM[a](),M.fox);if(kind==='field')g=new T.Mesh(join([mv(topG,0,0,0),mv(sideG,0,0,0),LAY[0].map(([x,z],i)=>mv(PLANT[0](),x,.05,z,i*2,1.05))].flat()),M.fox);if(kind==='fox')g=mkFox(M.fox);
 g.rotation.y=kind==='prod'?0:kind==='anim'?.75:kind==='fox'?.4:-.5;Z.add(g);g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),m=bb.getCenter(V()),r=bb.getSize(V()),e=kind==='prod'?.14:.42,R0=Math.max(Math.hypot(r.x,r.y*.2),Math.hypot(r.y,r.z*.35))*.54,d=R0/Math.tan(11*PI/180);c.position.set(m.x,m.y+Math.sin(e)*d,m.z+Math.cos(e)*d);c.lookAt(m);R.setClearColor(0,0);R.render(Z,c)};
FW.size();return true};
}
