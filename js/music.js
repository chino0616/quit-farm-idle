/* 離職去種田：音樂和環境音，全部即時合成，沒有音檔。
   window.MU：init 之後用 state() 告訴它現在的地方、天氣、日夜和菜色 */
{
const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11},midi=s=>{const m=/^([A-G])([#b]?)(\d)$/.exec(s);return N[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)},hz=m=>440*Math.pow(2,(m-69)/12);
/* 和弦：低音 + 上面四個音。樂譜一小節一段，- 是延長，. 是休息 */
const CH={C:'C3 E4 G4 B4 E5',C6:'C3 E4 G4 A4 E5',Am:'A2 E4 G4 C5 E5',F:'F2 F4 A4 C5 E5',G:'G2 D4 G4 B4 D5',Em:'E2 E4 G4 B4 D5',Dm:'D3 D4 F4 A4 C5',
D:'D3 D4 F#4 A4 E5',Bm:'B2 D4 F#4 B4 D5',Gm7:'G2 D4 G4 B4 F#5',A:'A2 E4 A4 C#5 E5',Fsm:'F#2 C#4 F#4 A4 E5',Gj:'G2 D4 F#4 B4 D5',Cj:'C3 E4 G4 B4 D5',Am9:'A2 E4 G4 B4 C5',D7:'D3 D4 F#4 A4 C5',Bm7:'B2 D4 F#4 A4 D5',Emn:'E3 E4 G4 B4 D5',Asus:'A2 E4 A4 D5 E5'};
for(const k in CH)CH[k]=CH[k].split(' ').map(midi);
const S1=(ch,mel)=>({ch:ch.split(' '),mel:mel.split('|').map(b=>b.trim().split(/\s+/))});
const SONG=[
/* 雲林：午後的烏克麗麗 */
{root:60,bpm:88,n:8,swing:.14,lead:'mar',arp:[1,3,2,4,3,2,4,3],bass:[0,-1,-1,1,0,-1,-1,-1],
 A:S1('C Am F G C6 Em F G','E5 . G5 . E5 D5 C5 .|E5 - - . C5 . D5 .|A4 . C5 . F5 E5 C5 .|D5 - - - . . G4 .|E5 . G5 . A5 G5 E5 .|G5 - - . E5 . D5 .|C5 . D5 . C5 A4 F4 .|G4 . B4 . D5 - - .'),
 A2:S1('C Am F G C6 Em G C6','E5 . G5 . E5 D5 C5 .|E5 - - . C5 . D5 .|A4 . C5 . F5 E5 C5 .|D5 - - - . . G4 .|E5 . G5 . A5 G5 E5 .|G5 - - . E5 . D5 .|D5 . E5 . D5 B4 G4 .|C5 - - - . . . .'),
 B:S1('F Em Dm C F Em Dm G','A5 - - G5 F5 - C5 .|G5 - - E5 B4 - . .|F5 - - E5 D5 - A4 .|E5 - - - . . C5 D5|A5 - - G5 F5 - A5 .|G5 - - B5 G5 - E5 .|D5 . F5 . A5 . F5 .|G5 - - D5 - - . .')},
/* 宜蘭：下雨天的電鋼琴，三拍子 */
{root:62,bpm:84,n:6,swing:0,lead:'ep',arp:[1,2,3,4,3,2],bass:[0,-1,-1,-1,-1,-1],
 A:S1('D Bm Gj A D Fsm Gj Asus','F#5 - - A5 - F#5|D5 - - - . .|B4 - D5 F#5 - E5|E5 - - - . .|F#5 - - A5 - B5|A5 - - F#5 - .|G5 - F#5 D5 - B4|E5 - - - . .'),
 A2:S1('D Bm Gj A D Bm A D','F#5 - - A5 - F#5|D5 - - - . .|B4 - D5 F#5 - E5|E5 - - - . .|A5 - - F#5 - E5|D5 - - B4 - .|C#5 - D5 E5 - C#5|D5 - - - . .'),
 B:S1('Gj A Fsm Bm Gj A Gj A','D5 - - B5 - -|A5 - - E5 - .|C#5 - - A5 - -|F#5 - - D5 - .|B5 - A5 G5 - F#5|E5 - - A5 - .|B4 - D5 G5 - B5|A5 - - - . .')},
/* 屏東：有海風的切分 */
{root:67,bpm:104,n:8,swing:.06,lead:'steel',arp:[1,0,3,2,0,4,2,3],bass:[0,-1,-1,1,-1,-1,0,-1],
 A:S1('Gj Cj Gj D7 Gj Em Cj D7','D5 . . G5 . B5 . A5|G5 - E5 . . . D5 .|D5 . . G5 . B5 . D6|A5 - - - . . . .|B5 . . A5 . G5 . D5|E5 - G5 . . . E5 .|G5 . . E5 . C5 . E5|D5 - - - . . . .'),
 A2:S1('Gj Cj Gj D7 Gj Em D7 G','D5 . . G5 . B5 . A5|G5 - E5 . . . D5 .|D5 . . G5 . B5 . D6|A5 - - - . . . .|B5 . . A5 . G5 . D5|E5 - G5 . . . E5 .|F#5 . . A5 . C6 . A5|G5 - - - . . . .'),
 B:S1('Cj D7 Bm7 Em Cj D7 Gj D7','E5 . G5 . C6 - B5 .|A5 - F#5 . . D5 . .|D5 . F#5 . B5 - A5 .|G5 - E5 . . . . .|C6 . B5 . G5 - E5 .|F#5 . A5 . D6 - . .|B5 - - A5 G5 - . .|A5 - . . D5 . . .')},
/* 南投：山上的早晨，慢慢來 */
{root:64,bpm:72,n:8,swing:0,lead:'flute',arp:[1,2,3,4,3,2,3,2],bass:[0,-1,-1,-1,1,-1,-1,-1],
 A:S1('Emn Cj Gj D7 Emn Cj Am9 Bm7','B4 - D5 - E5 - - -|G5 - E5 - D5 - . .|B4 - D5 - G5 - A5 -|A5 - - - . . . .|B5 - A5 - G5 - E5 -|G5 - - - E5 - D5 .|E5 - G5 - A5 - G5 -|F#5 - - D5 - - . .'),
 A2:S1('Emn Cj Gj D7 Cj D7 Bm7 Emn','B4 - D5 - E5 - - -|G5 - E5 - D5 - . .|B4 - D5 - G5 - A5 -|A5 - - - . . . .|G5 - - E5 G5 - A5 -|A5 - - F#5 D5 - . .|D5 - F#5 - D5 - B4 -|E5 - - - . . . .'),
 B:S1('C6 Gj Am Emn Cj Gj D7 Bm7','E5 - - G5 C5 - - -|D5 - - - B4 - . .|C5 - - E5 A5 - G5 -|E5 - - - . . . .|G5 - - A5 B5 - G5 -|D5 - - - . . . .|A5 - - F#5 D5 - E5 -|F#5 - - - . . . .')}];
/* 回到自己的地：雲林那首，高兩個半音，慢一點 */
const SHIFT=[0,0,0,0,2],songOf=at=>SONG[at%4];
const FORM=['i','A','A2','B','A2','r','A','B','A2','r'];

function engine(ctx){const sr=ctx.sampleRate,cache={},out=ctx.createGain(),bus=ctx.createGain(),amb=ctx.createGain(),wet=ctx.createGain(),lp=ctx.createBiquadFilter(),cmp=ctx.createDynamicsCompressor();
 lp.type='lowpass';lp.frequency.value=9000;lp.Q.value=.3;cmp.threshold.value=-16;cmp.ratio.value=3;cmp.attack.value=.01;cmp.release.value=.25;bus.connect(lp).connect(cmp).connect(out);amb.connect(out);out.connect(ctx.destination);
 {const n=Math.floor(sr*1.7),b=ctx.createBuffer(2,n,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<n;i++){const t=i/n;y+=((Math.random()*2-1)-y)*(.55-.42*t);d[i]=y*Math.pow(1-t,3.2)}}const v=ctx.createConvolver();v.buffer=b;wet.gain.value=.5;wet.connect(v).connect(lp)}
 const buf=(k,len,f)=>{if(cache[k])return cache[k];const b=ctx.createBuffer(1,Math.floor(len*sr),sr);f(b.getChannelData(0));return cache[k]=b};
 const norm=(d,p)=>{let m=0;for(const x of d)m=Math.max(m,Math.abs(x));const k=p/(m||1),n=d.length,e=Math.floor(sr*.04);for(let i=0;i<n;i++)d[i]*=k*Math.min(1,(n-i)/e)};
 const INS={
  // 撥弦
  uke:m=>buf('u'+m,1.7,d=>{const f=hz(m),P=sr/f-.5,n=Math.floor(P),fr=P-n,L=new Float32Array(n+1);let y=0;for(let i=0;i<=n;i++){y+=((Math.random()*2-1)-y)*.42;L[i]=y}const pk=Math.floor(n*.22);let p=0,last=0;const dl=Math.pow(.001,1/(f*1.5));for(let i=0;i<d.length;i++){const a=L[p],b=L[(p+1)%(n+1)],s=a*fr+b*(1-fr);const v=(s+last)*.5*dl;last=s;L[p]=v;d[i]=s-(i>pk?.45*L[(p+n+1-pk)%(n+1)]:0);p=(p+1)%(n+1)}norm(d,.8)}),
  mar:m=>buf('m'+m,1.1,d=>{const w=2*Math.PI*hz(m)/sr;for(let i=0;i<d.length;i++){const t=i/sr;d[i]=Math.sin(w*i)*Math.exp(-t*5)+.22*Math.sin(w*3.93*i)*Math.exp(-t*17)+.07*Math.sin(w*9.2*i)*Math.exp(-t*45);d[i]*=Math.min(1,i/(sr*.002))}norm(d,.8)}),
  ep:m=>buf('e'+m,2.4,d=>{const w=2*Math.PI*hz(m)/sr;for(let i=0;i<d.length;i++){const t=i/sr;d[i]=Math.sin(w*i+(1.1*Math.exp(-t*3.2)+.15)*Math.sin(w*i))*Math.exp(-t*1.7)+.1*Math.sin(w*7*i)*Math.exp(-t*20);d[i]*=Math.min(1,i/(sr*.004))}norm(d,.75)}),
  steel:m=>buf('s'+m,1.3,d=>{const w=2*Math.PI*hz(m)/sr;for(let i=0;i<d.length;i++){const t=i/sr;d[i]=Math.sin(w*i+.9*Math.exp(-t*9)*Math.sin(w*2*i))*Math.exp(-t*3.6)+.34*Math.sin(w*2.005*i)*Math.exp(-t*5)+.12*Math.sin(w*3.01*i)*Math.exp(-t*9);d[i]*=Math.min(1,i/(sr*.003))}norm(d,.72)}),
  bass:m=>buf('b'+m,1.3,d=>{const w=2*Math.PI*hz(m)/sr;for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(Math.sin(w*i)+.35*Math.sin(2*w*i)*Math.exp(-t*4)+.12*Math.sin(3*w*i)*Math.exp(-t*8))*Math.exp(-t*2.1)*Math.min(1,i/(sr*.006))}norm(d,.8)}),
  shk:()=>buf('sh',.09,d=>{let p=0;for(let i=0;i<d.length;i++){const x=Math.random()*2-1,t=i/d.length;d[i]=(x-p)*Math.sin(Math.PI*Math.min(1,t*2.2))*Math.pow(1-t,2);p=x}norm(d,.5)}),
  kick:()=>buf('k',.22,d=>{let a=0;for(let i=0;i<d.length;i++){const t=i/sr;a+=2*Math.PI*(52+60*Math.exp(-t*40))/sr;d[i]=Math.sin(a)*Math.exp(-t*17)}norm(d,.8)}),
  rim:()=>buf('r',.06,d=>{for(let i=0;i<d.length;i++){const t=i/sr;d[i]=(Math.sin(2*Math.PI*1650*t)+.5*Math.sin(2*Math.PI*930*t))*Math.exp(-t*110)}norm(d,.5)})};
 const live=new Set();
 const hit=(b,t,g,pan=0,rev=.2,dest=bus)=>{const s=ctx.createBufferSource(),v=ctx.createGain();s.buffer=b;v.gain.value=g;let o=v;if(ctx.createStereoPanner){o=ctx.createStereoPanner();o.pan.value=pan;v.connect(o)}s.connect(v);o.connect(dest);if(rev&&dest===bus){const r=ctx.createGain();r.gain.value=rev;o.connect(r).connect(wet)}s.start(t);live.add(s);s.onended=()=>live.delete(s)};
 // 笛子可以拉長音，所以用振盪器
 const flute=(m,t,len,g)=>{const o=ctx.createOscillator(),o2=ctx.createOscillator(),v=ctx.createGain(),v2=ctx.createGain(),l=ctx.createOscillator(),lg=ctx.createGain(),r=ctx.createGain();o.type='sine';o2.type='triangle';o.frequency.value=hz(m);o2.frequency.value=hz(m);v2.gain.value=.22;l.frequency.value=4.8;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(hz(m)*.005,t+Math.min(.6,len));l.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);o.connect(v);o2.connect(v2).connect(v);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+.07);v.gain.setValueAtTime(g,t+Math.max(.08,len-.08));v.gain.linearRampToValueAtTime(0,t+len+.16);r.gain.value=.5;v.connect(bus);v.connect(r).connect(wet);for(const x of[o,o2,l]){x.start(t);x.stop(t+len+.2);live.add(x);x.onended=()=>live.delete(x)}};
 const hum=(a=.1)=>1-a+Math.random()*a*2;
 /* 一小節。st：at rain night kinds。菜色越多，樂器越多 */
 function bar(t,idx,st){const s=songOf(st.at),sh=SHIFT[st.at]||0,n=s.n,bpm=s.bpm*(st.at===4?.95:1)*(st.night?.94:1),step=60/bpm/2,part=FORM[Math.floor(idx/8)%FORM.length],b=idx%8,P=part==='i'||part==='r'?s.A:s[part],c=CH[P.ch[b]],k=st.kinds,soft=st.night?.72:1,at=i=>t+(i+(i%2?s.swing*2:0))*step+Math.random()*.006;
  const arpIns=st.at===1?'ep':'uke';
  s.arp.forEach((q,i)=>{if(!q)return;if(st.night&&i%2)return;hit(INS[arpIns](c[q]+sh),at(i),(arpIns==='ep'?.13:.2)*(i%(n/2)===0?1.15:.85)*hum()*soft,-.28,.18)});
  if(s.arp.includes(0)&&!st.night)[2,5].forEach(i=>[2,3,4].forEach((q,j)=>hit(INS.uke(c[q]+sh),at(i)+j*.012,.085*hum(),-.3,.12)));
  if(k>=2||st.at)s.bass.forEach((q,i)=>{if(q<0)return;hit(INS.bass((q?c[0]+7:c[0])+sh),at(i),(q?.24:.34)*soft*hum(.05),0,.03)});
  if(k>=3&&!st.night&&part!=='i')for(let i=0;i<n;i++)hit(INS.shk(),at(i),(i%2?.05:.028)*hum(.2),.35,.05);
  if(k>=4&&!st.night&&part!=='i'&&part!=='r'&&n===8){hit(INS.kick(),at(0),.3,0,0);hit(INS.kick(),at(s.lead==='steel'?3:5),.17,0,0);hit(INS.rim(),at(4),.055,.15,.25)}
  if(part==='i'||part==='r'){if(part==='r'&&b%2===0)[2,3,4].forEach((q,j)=>hit(INS.ep(c[q]+sh),at(0)+j*.02,.07*soft,.2,.4));return step*n}
  const M=P.mel[b],lead=st.night?'ep':s.lead;for(let i=0;i<n;i++){const x=M[i];if(x==='.'||x==='-')continue;let L=1;while(i+L<n&&M[i+L]==='-')L++;const m=midi(x)+sh-(st.night?12:0),g=hum(.08)*(i%(n/2)===0?1.08:.94);
   if(lead==='flute')flute(m,at(i),L*step*.95,.13*g);else hit(INS[lead](m),at(i),({mar:.36,ep:.3,steel:.27})[lead]*g*soft,.18,.34);
   if(k>=6&&part==='B'&&!st.night&&i%2===0)hit(INS.mar(m-12),at(i)+.01,.13*g,-.1,.3)}
  return step*n}
 /* 環境音：雨聲、白天的鳥、晚上的蟲 */
 let rain=null;const rg=ctx.createGain();rg.gain.value=0;rg.connect(amb);
 const rainOn=()=>{if(rain)return;const L=sr*4,b=ctx.createBuffer(2,L,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let y=0;for(let i=0;i<L;i++){const w=Math.random()*2-1;y+=(w-y)*.3;d[i]=y*.35+(Math.random()<.0012?(Math.random()-.5)*.9:0)}const f=Math.floor(sr*.2);for(let i=0;i<f;i++){const k=i/f;d[i]=d[i]*k+d[L-f+i]*(1-k)}}rain=ctx.createBufferSource();rain.buffer=b;rain.loop=true;rain.loopEnd=(L-Math.floor(sr*.2))/sr;const h=ctx.createBiquadFilter(),l=ctx.createBiquadFilter();h.type='highpass';h.frequency.value=350;l.type='lowpass';l.frequency.value=5200;rain.connect(h).connect(l).connect(rg);rain.start()};
 const tone=(f0,f1,t,len,g,pan)=>{const o=ctx.createOscillator(),v=ctx.createGain(),p=ctx.createStereoPanner?ctx.createStereoPanner():ctx.createGain();if(p.pan)p.pan.value=pan;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+len);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g,t+len*.25);v.gain.linearRampToValueAtTime(0,t+len);o.connect(v).connect(p).connect(amb);o.start(t);o.stop(t+len+.02)};
 function ambient(t,st){if(st.rain)rainOn();rg.gain.setTargetAtTime(st.rain?(st.storm?.34:.18):0,t,1.2);if(st.rain)return;
  if(st.night){const p=Math.random()*1.2-.6;for(let j=0;j<3;j++)for(let i=0;i<4;i++)tone(4300,4250,t+j*.5+i*.045,.034,.012,p)}
  else if(Math.random()<.4){const p=Math.random()*1.4-.7,b=2300+Math.random()*1500,n=2+Math.floor(Math.random()*4);for(let i=0;i<n;i++)tone(b*(1+.12*(i%2)),b*(i%2?.86:1.22),t+i*.14,.09,.016,p)}}
 return{INS,out,bus,amb,bar,ambient,kill(){live.forEach(s=>{try{s.stop()}catch(e){}});live.clear()}}}

const VOL=[0,.35,.65,1];let ctx=null,E=null,vol=2,amb=1,st={at:0,rain:false,night:false,storm:false,kinds:1},cur=-1,idx=0,next=0,nextA=0,timer=0;
const want=()=>(vol>0||amb)&&!document.hidden;
function pump(){if(!ctx||ctx.state!=='running')return;const t=ctx.currentTime;if(cur!==st.at){if(cur>=0){E.bus.gain.setTargetAtTime(0,t,.25);next=t+1.3;const g=E;setTimeout(()=>g.kill(),1150)}else next=t+.15;cur=st.at;idx=0}
 if(next<t-.3)next=t+.1;if(vol&&next<t+.35){if(idx===0){E.bus.gain.cancelScheduledValues(t);E.bus.gain.setTargetAtTime(VOL[vol],Math.max(t,next-.05),.03)}next+=E.bar(Math.max(next,t+.03),idx,st);idx++}
 if(amb&&nextA<t+.2){nextA=t+(st.night?3.2:3.6)+Math.random()*3;E.ambient(t+.1,st)}}
function levels(){if(!E)return;const t=ctx.currentTime;E.bus.gain.setTargetAtTime(VOL[vol],t,.1);E.amb.gain.setTargetAtTime(amb?1:0,t,.2);if(!vol){cur=-1;setTimeout(()=>{if(!vol)E.kill()},400)}}
/* 瀏覽器規定要碰一下畫面才能出聲。iPhone 接完電話也要再叫醒一次 */
function wake(){if(!want())return;try{if(!ctx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=new A();E=engine(ctx);MU.ctx=ctx;E.out.gain.value=1.3;E.bus.gain.value=VOL[vol];E.amb.gain.value=amb?1:0;timer=setInterval(pump,110)}if(ctx.state!=='running'){const p=ctx.resume();p&&p.catch(()=>{})}}catch(e){}}
const MU=window.MU={ctx:null,wake,engine,SONG,CH,midi,FORM,get playing(){return!!ctx&&ctx.state==='running'&&vol>0},get bar(){return idx},
 root:()=>songOf(st.at).root+(SHIFT[st.at]||0),state(s){Object.assign(st,s)},set(v,a){vol=v;amb=a;levels()}};
for(const e of['touchend','click','keydown'])addEventListener(e,wake,true);
document.addEventListener('visibilitychange',()=>{if(!ctx)return;if(document.hidden)ctx.suspend().catch(()=>{});else wake()});
}
