/* 離職去種田：規則與數值。要調平衡只改這個檔案，畫面在 ui.js，立體農場在 world.js，圖示在 art.js */
const VER='v2.4',MS=30; // MS：遊戲裡一個月是幾秒
const m=(...a)=>a;
/* b 每收基礎收入 w 幾個月收一次 c 解鎖價 su 適合度:月份 1~12，2 當季 1 普通 0 反季 pk 盛產月 sp 買得到的月份 */
const C=[
{id:'sweet',n:'地瓜葉',b:34,w:1,c:0,leaf:1,su:'112222222221',pk:m(3,4,5,6,7,8,9,10,11),sp:'1~12 月',fact:'你種的其實不是地瓜。市面上的地瓜葉，是專門種來吃葉子的品種，一般地瓜的葉子纖維比較粗。1998 年選育的台農 71 號，就是為了補夏天颱風季的缺菜。',pick:'葉子翠綠完整、沒有枯黃，梗有彈性、不會太硬。',bad:['葉子發黃了','葉子軟垂、有破洞','梗又粗又老'],src:['農試所選育資料','https://kmweb.moa.gov.tw/redirect_files.php?id=160342']},
{id:'water',n:'空心菜',b:40,w:1,c:180,leaf:1,su:'001222222110',pk:m(4,5,6,7,8,9),sp:'3~12 月',fact:'喜歡又濕又熱，蟲害也少，夏天種它最省心。雲林是旱田空心菜最大的產地，西螺種得最多。',pick:'葉片完整、青綠沒黃斑，莖不要過長。',bad:['葉子有黃斑','莖太長，節上冒出嫩芽，老了'],src:['農業部食農平臺','https://fae.moa.gov.tw/map/food_item.php?type=AS03&id=80']},
{id:'cabbage',n:'高麗菜',b:200,w:2.5,c:700,leaf:1,su:'222210001222',pk:m(10,11,12,1,2,3,4,5),sp:'全年',fact:'結球的時候怕熱，太熱會包不緊，甚至不結球。冬天大家都在二期稻收完後搶種，量一多價格就崩，是最常產銷失衡的菜。',pick:'葉子薄而鮮亮、梗嫩、球體蓬鬆，不必挑最重最硬的。',bad:['又硬又緊、葉色暗沉','外葉枯黃有爛斑'],src:['農業部食農教材','https://fae.moa.gov.tw/files/kids_edu_material/2074/A001_2.pdf']},
{id:'loofah',n:'絲瓜',b:190,w:2,c:3000,su:'001222222110',pk:m(5,6,7,8,9),sp:'3~11 月',fact:'夏天的主角，水分多，煮熟又軟又甜。冬天太冷，長得慢也不太開花。',pick:'外皮深綠、紋路明顯、沒有傷，蒂頭還沒乾掉，拿起來有重量。',bad:['顏色偏淺偏白','外皮有碰傷','蒂頭乾掉，放很久了'],src:['早安健康引《餐桌上的蔬菜百科》','https://edh.tw/articles/zHqb7mN/2']},
{id:'napa',n:'大白菜',b:270,w:2,c:9000,leaf:1,su:'222100001222',pk:m(11,12,1,2,3),sp:'8~4 月',fact:'喜歡涼涼的天氣，冬天又脆又甜，也最便宜。放陰涼處直立擺著，冬天常溫可以撐一個星期。',pick:'包得緊實、頂端不外翻，葉緣翠綠沒有枯萎。',bad:['頂端散開外翻','葉緣褐色枯掉'],src:['農業部食農教材','https://fae.moa.gov.tw/redirect_files.php?id=40391']},
{id:'cauli',n:'花椰菜',b:420,w:2,c:30000,su:'222100001222',pk:m(11,12,1,2,3,4),sp:'全年',fact:'種下去約 50 到 60 天就能收。天氣太熱很難長出花球。盛產賣不完時，農家會切小朵曬成花椰菜乾，炒肉、煮排骨湯都香。',pick:'花球密合、潔白沒有斑，梗是淡青到綠色。',bad:['花球散開，太晚收了','花球有褐色汙斑','梗發黃'],src:['農業部食農平臺','https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=3863']},
{id:'tomato',n:'番茄',b:1000,w:3,c:120000,su:'222110001222',pk:m(12,1,2,3),sp:'全年',fact:'全年都買得到，但涼一點的季節結得比較好。夏天高溫多雨，照顧起來特別累。',pick:'大顆的挑圓潤飽滿，肩膀還帶青綠、底部已經轉紅；沒有壓傷或皺縮。',bad:['壓傷、表皮皺縮','果形歪、有裂痕'],src:['農業部食農平臺','https://fae.moa.gov.tw/theme_data.php?id=29&sub_theme=knowledge&theme=topics']},
{id:'onion',n:'洋蔥',b:2900,w:4.5,c:6e5,dry:1,su:'221000001222',pk:m(1,2,3,4),sp:'1~9 月',fact:'冬天種的作物，要顧好幾個月，但收成後耐放。最怕泡水。',pick:'外表光滑、球形完整，捏起來結實，沒有發芽或長鬚根。',bad:['發芽了','長出鬚根','捏起來軟軟的'],src:['農業部食農教材','https://fae.moa.gov.tw/files/kids_edu_material/2074/A001_2.pdf']},
{id:'garlic',n:'蒜頭',b:7000,w:5.5,c:3e6,dry:1,su:'221000001222',pk:m(3,4),sp:'3~11 月（乾蒜）',fact:'中秋後種，隔年三、四月收，一年只有一次，通常趕在清明前避開春雨。全台約九成的蒜頭來自雲林。烘乾後通風存放，可以放將近半年。',pick:'蒜瓣摸起來硬、外膜光亮，沒有發芽。',bad:['發芽了','乾癟、有褐斑'],src:['農業部食農教材','https://fae.moa.gov.tw/files/topics/5012/A02_1.pdf']},
{id:'scallion',n:'三星蔥',b:16000,w:3,c:2e7,at:1,su:'222211111222',pk:m(12,1,2,3),sp:'全年',fact:'「三星蔥」是品牌，品種大多是四季蔥。宜蘭農友用自己研發的植蔥器把苗種得很深，蔥白可以長到 18 到 20 公分，大約是一般南部蔥的兩倍。根很怕泡水，豪雨時要趕快排水。',pick:'蔥白粗長、結實挺直，葉子翠綠完整，沒有開花。',bad:['葉尖枯黃','蔥白短，整把軟軟的'],src:['農業部食農教材','https://fae.moa.gov.tw/redirect_files.php?id=119978']},
{id:'cocoa',n:'可可',b:90000,w:5,c:4e8,at:2,su:'222122221222',pk:m(10,11,12,1,2,3,5,6,7,8),sp:'10~3 月、5~8 月',fact:'檳榔吃的人變少，屏東農民開始把可可種在檳榔樹下，剛好可以遮陰。果莢剖開取出豆子，還要發酵、日曬、烘焙、脫殼、研磨，才會變成巧克力。',pick:'果莢完整，表面沒有黑斑和蟲咬的痕跡。',bad:['有黑斑，得了黑腐病','表面坑坑疤疤，被蟲咬過'],src:['農業部食農教材','https://fae.moa.gov.tw/files/topics/5015/A02_1.pdf']},
{id:'tea',n:'茶葉',b:320000,w:4,c:8e9,at:3,su:'112211122122',pk:m(3,4,8,9,11,12),sp:'春茶、秋茶、冬茶',fact:'全台的茶園有一半以上在南投。採茶的標準是「一心二葉」：一個嫩芽加兩片葉子。最好在早上十點到下午三點採，避開雨水和露水。',pick:'一個嫩芽帶兩片葉子，顏色鮮綠、葉片柔軟。',bad:['只有老葉，沒有嫩芽','葉緣受傷變紅褐色'],src:['農業部食農教材','https://fae.moa.gov.tw/redirect_files.php?id=17976']}];
/* at：到第幾個地方才學得到。SIG：那個地方的招牌作物，在當地收入 ×3 */
/* 節奏旋鈕：B 是每塊田每個月的基礎收入，LG 是每級漲價的倍數 */
const B=[30, 22, 22, 28, 40, 60, 110, 250, 700, 2200, 11000, 70000],LG=1.21;
C.forEach((c,i)=>{c.su=[...c.su].map(Number);c.lc=Math.max(30,c.c*.12);c.b=B[i]*c.w});
const CN=C.length,ci=id=>C.findIndex(c=>c.id===id);

/* 地方：一個地方一條規則。need 是「站穩腳步」要的累計收入 */
const PL=[
{n:'雲林',sig:'garlic',need:1e7,rule:'一望無際的平地，什麼都能種。',ruleS:'沒有特別的限制',gift:'搬家後，幫手第一天就來上班',
 done:'地主把鑰匙收回去，又塞給你一袋蒜頭：「你比上一個撐得久。久很多。」'},
{n:'宜蘭',sig:'scallion',need:1e12,rule:'一年下半年的雨。雨天田不會缺水，長得比平常快很多，但洋蔥和蒜頭怕泡水，收入減半。',ruleS:'雨多：雨天生長 ×1.6，洋蔥蒜頭收入減半',gift:'搬家後，一開始就有 5 塊田',
 done:'蔥農阿姨說你洗蔥的樣子終於像樣了。她把那支植蔥器借你帶走，沒說什麼時候要還。'},
{n:'屏東',sig:'cocoa',need:3e16,rule:'夏天特別長。怕冷的菜幾乎全年當季，怕熱的菜只有 12 到 2 月能好好長。太陽大，田比較常缺水，但補完水的田會猛長一截。',ruleS:'夏天長：怕熱的菜只剩 12～2 月當季，常缺水，補完水長一截',gift:'搬家後，蓋過的店會自動開回來',
 done:'第一批巧克力做得有點苦。可可班的大哥吃完一整片，說：「苦的才記得住。」'},
{n:'南投',sig:'tea',need:2e21,rule:'山上夏天也涼，高麗菜、白菜一年四季都當季。坡地難走，生長慢三成，但高山菜價格是平地的兩倍。',ruleS:'高山：冬天的菜全年當季，生長 ×0.7，售價 ×2',gift:'結局',
 done:'採茶阿姨在你的茶簍上綁了一條布，說這樣才不會拿錯。你發現自己已經算是這裡的人了。'}];
const HOME={n:'自己的地',rule:'這塊地是你的了。四個地方學到的都用得上，招牌作物全部 ×3。',ruleS:'四種招牌作物收入都是 ×3'};

/* 店：作物到 25 級和 100 級各能開一間。搬家後要重開。e：[動到什麼, 倍率] */
const SHOP={sweet:[['麵店燙青菜','own',2],['便當店','leaf',1.5]],water:[['熱炒店','own',2],['涼拌菜攤','pest',.5]],cabbage:[['水煎包攤','own',2],['泡菜坊','glut',.5]],loofah:[['絲瓜麵線攤','own',2],['菜瓜布工作室','all',1.25]],napa:[['火鍋店','own',2],['酸白菜坊','leaf',1.5]],cauli:[['素食自助餐','own',2],['冷凍蔬菜廠','all',1.25]],tomato:[['切盤番茄攤','own',2],['義大利麵館','all',1.3]],onion:[['炸洋蔥圈','own',2],['濃湯館','speed',1.25]],garlic:[['蒜酥行','own',2],['養生食品行','all',1.5]],scallion:[['蔥油餅攤','own',3],['三星伴手禮店','all',1.4]],cocoa:[['可可甜點店','own',3],['巧克力冰店','all',1.5]],tea:[['茶行','own',3],['茶園民宿','all',1.6]]};
const SHLV=[25,100],shopD=(c,t)=>{const[,k,x]=SHOP[C[c].id][t];return k==='own'?`${C[c].n}收入 ×${x}`:k==='leaf'?`所有葉菜收入 ×${x}`:k==='all'?`所有作物收入 ×${x}`:k==='speed'?`所有作物生長 ×${x}`:k==='pest'?'田裡出狀況的機率減半':'崩盤時，跌價減半'};

const U=[
{id:'land',n:'多租一塊田',d:'多一塊田，馬上種滿',f:l=>[0,0,350,2500,15000,1e5,7e5,5e6,4e7][l],max:9},
{id:'soil',n:'堆肥舍',d:'所有作物生長 ×1.1',f:l=>220*Math.pow(4,l),max:40},
{id:'drain',n:'排水溝',d:'颱風和豪雨的損失減少三成',f:l=>1800*Math.pow(9,l),max:3},
{id:'mk',n:'集貨場',d:'一起分級、一起談價，所有作物收入 ×1.15',f:l=>2500*Math.pow(5,l),max:60,st:2},
{id:'help',n:'請幫手',d:'自動升級這半年的主力作物，每次最多花手上的一成',f:()=>15000,max:1,st:2},
{id:'trace',n:'產銷履歷',d:'買家掃得到來源，所有作物收入 ×1.3',f:()=>60000,max:1,st:2},
{id:'cold',n:'冷藏車',d:'可以分批出貨，崩盤時跌價減半',f:()=>1.6e5,max:1,st:2},
{id:'green',n:'溫網室',d:'反季作物也能長到「普通」',f:()=>3.5e5,max:1,st:2},
{id:'sense',n:'自動灑水塔',d:'手機看土壤濕度，所有作物生長 ×1.25。蓋了以後田不會再缺水',f:l=>5e5*Math.pow(18,l),max:8,st:3},
{id:'box',n:'蔬菜箱訂閱',d:'每月配送。一個月收成 4 種菜以上，訂戶會變多',f:()=>8e5,max:1,st:3},
{id:'brand',n:'自有品牌',d:'訂戶上限 ×2',f:l=>1.2e6*Math.pow(2.9,l),max:30,st:3},
// tab:5 的放在「加工」分頁
{id:'proc',n:'租農會加工室',d:'收成的一部分做成加工品再賣，一次做一種',f:()=>12000,max:1,st:2,tab:5},
{id:'line',n:'加工設備',d:'加工量多一成',f:l=>4e4*Math.pow(7,l),max:6,st:2,tab:5,need:'proc'}];
const STAGE=['','菜鳥租地','加入產銷班','自有品牌'],NEED=[0,0,8000,6e5];

/* 加工品：from 是原料作物，x 是拿去加工的那部分比照常賣多幾倍。req：要先把哪一種加工品的手藝練到 RQ 級 */
const GOOD=[
{id:'spow',n:'地瓜葉粉',from:'sweet',x:1.3,col:'#5fae45',fact:'茶改場花了兩年，把地瓜葉做成加水就能喝的粉，顏色不會變黃。',src:['食力 foodNEXT','https://www.foodnext.net/science/technology/paper/5111415011']},
{id:'sbun',n:'地瓜葉饅頭',from:'sweet',x:1.6,req:'spow',col:'#9ccc6a',fact:'地瓜葉粉也能當天然的色素，揉進麵條、饅頭、餅乾裡，不用加人工色素就是綠的。',src:['食力 foodNEXT','https://www.foodnext.net/science/technology/paper/5111415011']},
{id:'kdry',n:'高麗菜乾',from:'cabbage',x:1.35,col:'#c9d27a',fact:'盛產、菜價跌的時候，把高麗菜曬乾再醃成一甕，可以放很久。曬的時候墊籃架或雙層網，菜才不會掉到地上。',src:['農業部農業知識入口網','https://kmweb.moa.gov.tw/redirect_files.php?id=160450']},
{id:'lwat',n:'絲瓜水',from:'loofah',x:1.3,col:'#cfe9e4',fact:'嘉義中埔的做法：連續 14 天沒下雨才採，只在傍晚到隔天日出前接。藤蔓剪斷消毒，切口朝下插進乾淨的瓶子，埋進土裡放一夜。一株大約接 0.6 公斤，而且只能接一次。',src:['微笑台灣','https://smiletaiwan.cw.com.tw/article/3358']},
{id:'cdry',n:'花椰菜乾',from:'cauli',x:1.4,col:'#efe1b0',fact:'盛產賣不完的時候，切成小朵曬乾。炒肉、煮排骨湯都很香。',src:['農業部食農平臺','https://fae.moa.gov.tw/theme_data.php?theme=topics&sub_theme=knowledge&id=3863']},
{id:'ketc',n:'番茄醬',from:'tomato',x:1.45,col:'#d8312b',fact:'台灣唯一的番茄加工廠在台南善化。做醬用的是專門的品種，顏色很紅、茄紅素高，真空加熱濃縮成番茄糊，再做成醬。',src:['TVBS 新聞','https://news.tvbs.com.tw/local/568891']},
{id:'bgar',n:'黑蒜',from:'garlic',x:1.5,col:'#3a2a24',fact:'整顆蒜頭什麼都不加，溫度和濕度控制好，先低溫發酵 15 天，再熟成乾燥 15 天，一共大約一個月，蒜頭自己變黑。',src:['農業部農業知識入口網','https://kmweb.moa.gov.tw/redirect_files.php?id=162212']},
{id:'gsau',n:'青蔥醬',from:'scallion',x:1.5,col:'#4fa04a',fact:'三星農會 2010 年起有自己的加工物流中心，蔥包子、蔥蛋捲、青蔥醬都在這裡做，原料是跟附近蔥農契作來的。',src:['農業部《農政與農情》','https://www.moa.gov.tw/ws.php?id=2500772']},
{id:'bean',n:'可可豆',from:'cocoa',x:1.3,col:'#8a5236',fact:'果莢剖開，取出豆子，先發酵再日曬。曬好的豆子才是做巧克力的原料。',src:['農業部食農教材','https://fae.moa.gov.tw/files/topics/5015/A02_1.pdf']},
{id:'choc',n:'巧克力',from:'cocoa',x:1.7,req:'bean',col:'#5a3222',fact:'曬好的可可豆還要烘焙、脫殼、研磨，才會變成巧克力。',src:['農業部食農教材','https://fae.moa.gov.tw/files/topics/5015/A02_1.pdf']},
{id:'mao',n:'毛茶',from:'tea',x:1.3,col:'#7f9d4c',fact:'凍頂烏龍的茶菁採下來，要日光萎凋、室內靜置攪拌、炒菁、揉捻，再一次次團揉、乾燥。做到這裡還沒焙火，茶行叫它毛茶。',src:['農業部食農教材','https://fae.moa.gov.tw/redirect_files.php?id=17976']},
{id:'roast',n:'焙火烏龍',from:'tea',x:1.7,req:'mao',col:'#8a5a2a',fact:'茶做好以後再拿去烘焙。像鐵觀音會反覆烘焙好幾次，焙得越重，茶湯顏色越深，香氣和味道也跟著變。',src:['茶及飲料作物改良場教材','https://fae.moa.gov.tw/redirect_files.php?id=40383']}];
GOOD.forEach(g=>{g.c=ci(g.from);if(g.req)g.q=GOOD.findIndex(z=>z.id===g.req)});
const GN=GOOD.length,RQ=10;
const P0=()=>({c:0,g:0,q:0,pb:null,pt:0});
const fresh=()=>({v:2,cash:0,tot:0,mo:2,plots:[P0(),P0()],lv:C.map((_,i)=>i?0:1),u:{land:2},pe:[],vis:[],subs:0,ev:null,evAt:0,gr:null,eye:C.map(()=>0),hv:0,log:[],unread:0,goal:0,typ:0,intro:0,seeds:0,snd:0,kp:0,rs:{},t:Date.now(),
 hc:C.map(()=>0),sh:C.map(()=>0),shE:C.map(()=>0),seen:C.map((_,i)=>i?0:1),fame:0,moves:0,at:0,best:0,end:0,an:{},vi:null,viAt:0,life:0,g2:0,tm:0,
 // v2.0：播種會議和巡田
 half:'w',plan:{m:0,s:[],auto:1},mkt:{},rum:[],meet:null,last:null,meets:0,dodge:0,pt:3,ptT:0,fixN:0,fixK:{},
 // v2.2：加工。pr 正在做哪一種，px 每種加工品的手藝經驗，pn 做過幾批，gx 目標清單的版本
 pr:-1,px:GOOD.map(()=>0),pn:0,gx:1,
 // v2.3：農會訂單。ob 佈告欄上的訂單，ord 接下的那張，ordN 交過幾張
 ob:[],ord:null,obT:0,ordN:0,ordEnd:null});
let S=fresh(),onSell=null;
const u=k=>S.u[k]||0,rs=k=>S.rs[k]||0,mon=()=>Math.floor(S.mo)%12,stage=()=>S.tot>=NEED[3]?3:S.tot>=NEED[2]?2:1;
const place=()=>S.end&&S.at===4?HOME:PL[S.at],at=n=>S.at===n;
const known=c=>(C[c].at||0)<=Math.max(S.best,S.at===4?3:S.at);

/* 天氣和季節 */
const rainy=(k=mon())=>k===4||k===5||S.typT>S.mo||at(1)&&(k>=8||k===0);
const suit=(c,k=mon())=>{let v=C[c].su[k];if(C[c].at===undefined||C[c].at!==S.at){if(at(2)){const warm=C[c].su[6]===2;v=warm?2:k===11||k<2?2:Math.min(v,1)}if(at(3)&&C[c].su[0]===2)v=2}return u('green')?Math.max(1,v):v};
const SPD=[.5,.8,1],QUA=[.25,.75,1],PRI=[1.5,1.25,1];

/* 倍率。每個名詞只代表一個數字 */
const shopX=k=>{let x=1;SHN.forEach(([c,t,q])=>{if(q[1]===k&&S.sh[c]>t)x*=q[2]});return x},SHN=C.flatMap((c,i)=>SHOP[c.id].map((q,t)=>[i,t,q]));
const PAGE=[['作物',()=>S.seen.reduce((a,b)=>a+b,0),CN],['店',()=>S.shE.reduce((a,b)=>a+b,0),CN*2],['動物',()=>Object.keys(S.an).length,8],['地方',()=>S.best,4]];
const pageX=()=>Math.pow(1.2,PAGE.filter(p=>p[1]()>=p[2]).length);
const fameX=(f=S.fame)=>1+.05*f;
const practice=c=>Math.pow(1+S.hc[c]/12,.4+.02*rs('prac')); // 熟練
/* 新手期：第一次在雲林時，累計收入到 4,000 以前長得快（一開始 ×2.5，慢慢降回 ×1） */
const newbie=()=>S.moves||S.best?1:1+1.5*Math.max(0,1-S.tot/4000);
const speed=()=>newbie()*Math.pow(1.08,rs('soil'))*Math.pow(1.1,u('soil'))*Math.pow(1.25,u('sense'))*shopX('speed')*(rainy()?(at(1)?1.6:1.2):1)*(at(3)?.7:1);
const inMonth=c=>C[c].pk.includes(new Date().getMonth()+1);
const evx=c=>S.pe.reduce((a,e)=>S.mo<e.till&&(e.c==='all'||e.c==='leaf'&&C[c].leaf||e.c===C[c].id)?a*e.x:a,1);
/* 崩盤：別人種太多那種菜，價錢跌。冷藏車和泡菜坊讓跌幅變小 */
const cut=()=>(u('cold')?.5:1)*shopX('glut'),mkx=c=>{const x=S.mkt[c]||1;return x<1?1-(1-x)*cut():x};
const nOf=c=>S.plots.reduce((a,p)=>a+(p.c===c),0),kinds=()=>new Set(S.plots.map(p=>p.c)).size;
const VAR=.15,varX=(k=kinds())=>1+VAR*(k-1); // 菜色：現在種幾種
const price=c=>PRI[suit(c)]*evx(c)*mkx(c)*(inMonth(c)?1.1:1);
const sigX=c=>S.at===4?(PL.some(p=>p.sig===C[c].id)?3:1):PL[S.at].sig===C[c].id?3:1;
const perLv=l=>l*Math.pow(2,Math.floor(l/25));
const PACE=.75; // 整體收入倍率。v2.0 拿掉同種跌價後，用這個把節奏拉回 v1.2 附近
const base=c=>PACE*C[c].b*perLv(S.lv[c])*practice(c)*Math.pow(1.08,rs('mkt'))*Math.pow(1.15,u('mk'))*(u('trace')?1.3:1)*(S.eye[c]>=3?1.25:1)*(S.sh[c]?SHOP[C[c].id][0][2]:1)*(C[c].leaf?shopX('leaf'):1)*shopX('all')*sigX(c)*(at(1)&&C[c].dry?.5:1)*(at(3)?2:1)*fameX()*pageX()*varX();
/* 狀況：缺水的田長得慢，有蟲的田品質差 */
const PB={dry:{n:'缺水',g:.35,q:1},bug:{n:'蟲害',g:1,q:.5}},pbG=p=>p.pb?PB[p.pb].g:1,pbQ=p=>p.pb?PB[p.pb].q:1;
const plotPay=p=>base(p.c)*mixP(p.c)*QUA[suit(p.c)]*pbQ(p)*SPD[suit(p.c)]*pbG(p)*speed()/C[p.c].w;
function perMonth(){return S.plots.reduce((a,p)=>a+plotPay(p),0)+subPay()}
const cropPay=c=>S.plots.reduce((a,p)=>p.c===c?a+plotPay(p):a,0)/MS;

/* 加工：一次只做一種。原料作物的收成，有「加工量」那幾成拿去做，其餘照常賣。
   加工的那部分不看行情（崩盤、缺貨、當季價、事件都不算），只看品質。手藝每一級多賣 1.5%，搬家也還在 */
const skill=g=>Math.min(99,1+Math.floor(10*Math.log10(1+S.px[g]/2)));
const skX=g=>1+.015*(skill(g)-1);
const prX=(g=S.pr)=>GOOD[g].x*skX(g);
const prF=()=>u('proc')?Math.min(.9,.3+.1*u('line')):0; // 加工量
const canMake=g=>S.lv[GOOD[g].c]>0&&(!GOOD[g].req||skill(GOOD[g].q)>=RQ);
const prOf=c=>S.pr>=0&&u('proc')&&GOOD[S.pr].c===c?prF():0;
const mixP=c=>{const f=prOf(c);return f?price(c)*(1-f)+f*prX():price(c)};
const prPay=()=>{if(!prOf(GOOD[S.pr]?.c))return 0;const c=GOOD[S.pr].c,f=prF();return S.plots.reduce((a,p)=>p.c===c?a+base(c)*f*prX()*QUA[suit(c)]*pbQ(p)*SPD[suit(c)]*pbG(p)*speed()/C[c].w:a,0)/MS};
function prAdd(c,n){const f=prOf(c);if(!f)return;S.px[S.pr]+=C[c].w*f*n;S.pn+=n;
 const o=S.ord;if(o&&o.g===S.pr){o.n+=n;if(o.n>=o.need){const v=ordCash(o);earn(v);S.kp+=o.kp;S.ordN++;S.ordEnd={o,ok:1,v};S.ord=null}}}
function setPr(g){if(!canMake(g)||!u('proc'))return 0;S.pr=g;return 1}
/* 農會訂單：租下加工室以後，農會每隔幾個月在佈告欄貼訂單，最多 3 張。一次只能接一張。
   期限內做夠那種加工品（一次收成算一批），就領獎金；沒做完也不用賠。第三欄是只在哪些月份出現 */
const ORD={spow:['學校午餐','營養師想在午餐加一道綠色的東西。'],sbun:['早餐店','老闆想賣綠色饅頭，先訂一批試賣。'],kdry:['客家小館','菜乾快用完了，想趁冬天前補貨。'],lwat:['手工皂工作室','想做一批絲瓜水保濕皂。'],cdry:['排骨湯店','想用花椰菜乾煮湯，先試一陣子。'],ketc:['學校廚房','下個月的菜單有番茄義大利麵。'],bgar:['年貨大街的攤商','過年前要一批黑蒜禮盒。',[9,10,11]],gsau:['宜蘭民宿','早餐想附一小罐青蔥醬。'],bean:['巧克力師傅','想試試台灣自己種的可可豆。'],choc:['甜點店','情人節檔期要巧克力。',[10,11,0]],mao:['茶行','收毛茶，拿回去自己焙。'],roast:['禮品公司','中秋禮盒要焙火烏龍。',[5,6]]};
const OMAX=3,OGAP=3,ordCash=o=>pay(o.dur*.6);
// 一半的田種它的話，接下來幾個月平均一個月收幾次：拿來算訂單要幾批
const hvRate=(c,n=6)=>{let v=0;for(let i=0;i<n;i++)v+=SPD[suit(c,(mon()+i)%12)];return Math.max(.2,S.plots.length/2*v/n*speed()/C[c].w)};
function offer(){const k=mon(),ok=GOOD.map((_,i)=>i).filter(i=>canMake(i)&&!S.ob.some(o=>o.g===i)&&!(S.ord&&S.ord.g===i)&&(!ORD[GOOD[i].id][2]||ORD[GOOD[i].id][2].includes(k)));if(!ok.length)return 0;
 const g=ok[Math.floor(Math.random()*ok.length)],dur=6+2*Math.floor(Math.random()*4);S.ob.push({g,dur,need:Math.max(3,Math.round(hvRate(GOOD[g].c,dur)*dur*.4)),kp:8,exp:S.mo+9});return 1}
function orders(){if(!u('proc'))return;if(S.ord&&S.mo>S.ord.till){S.ordEnd={o:S.ord,ok:0};S.ord=null}S.ob=S.ob.filter(o=>o.exp>S.mo);if(S.ob.length<OMAX&&S.mo>=S.obT){offer();S.obT=S.mo+OGAP}}
/* 接下訂單：加工室改做那一種 */
function takeOrd(i){const o=S.ob[i];if(!o||S.ord||!canMake(o.g))return 0;S.ob.splice(i,1);S.ord=Object.assign(o,{n:0,till:S.mo+o.dur});S.pr=o.g;return 1}
function dropOrd(){if(!S.ord)return 0;S.ord=null;return 1}
/* 租下加工室時先幫你挑：這半年種最多、賺最多的那種 */
function bestGood(){let b=-1,bv=-1;GOOD.forEach((g,i)=>{if(!canMake(i))return;const v=nOf(g.c)*base(g.c)*prX(i)/C[g.c].w+1e-9*i;if(v>bv){bv=v;b=i}});return b}

/* 播種會議：四月定夏天（4～9 月），十月定冬天（10～3 月）。整片農場一起決定：一種主力、幾種副作 */
const HALF={s:{n:'夏天',r:'4～9 月',ms:[3,4,5,6,7,8]},w:{n:'冬天',r:'10～3 月',ms:[9,10,11,0,1,2]}},half=(k=mon())=>k>=3&&k<=8?'s':'w';
const sideMax=()=>Math.min(stage(),Math.max(0,S.plots.length-1));
const fitH=(c,h=half())=>HALF[h].ms.reduce((a,k)=>a+suit(c,k),0)/6; // 0 反季 ~ 2 當季
// 主力拿一半的田（無條件進位），剩下的副作輪流分
function alloc(pl=S.plan,n=S.plots.length){const s=pl.s.filter(c=>c!==pl.m&&S.lv[c]);if(!s.length)return Array(n).fill(pl.m);const a=Array(Math.ceil(n/2)).fill(pl.m);for(let i=0;a.length<n;i++)a.push(s[i%s.length]);return a}
function plant(p){const i=S.plots.indexOf(p),a=alloc();p.c=a[i>=0?i:0];p.g=0;p.q=0}
function apply(){const a=alloc();S.plots.forEach((p,i)=>{if(p.c!==a[i]&&p.g<.35){p.c=a[i];p.g=0;p.q=0}})}
// 一塊田在這半年平均一個月賺多少。listen：有沒有聽傳言
const worth=(c,h,listen)=>{if(!S.lv[c])return 0;const f=prOf(c),px=f?prX():0,mx=listen?mkx(c):1;let v=0;for(const k of HALF[h].ms){const s=suit(c,k);v+=SPD[s]*QUA[s]*(PRI[s]*mx*(1-f)+f*px)}return base(c)/C[c].w*v/6/varX()};
function planValue(pl,h,listen){const a=alloc(pl);return a.reduce((t,c)=>t+worth(c,h,listen),0)*varX(new Set(a).size)}
/* 沒來開會時幫你排：挑最賺的，不聽傳言 */
function autoPick(h=half(),listen=false){const ok=C.map((_,c)=>c).filter(c=>S.lv[c]);let best={m:ok[0]||0,s:[]},bv=-1;
 for(const m of ok){let pl={m,s:[]},v=planValue(pl,h,listen);for(let k=0;k<sideMax();k++){let add=null;for(const c of ok){if(c===m||pl.s.includes(c))continue;const q={m,s:[...pl.s,c]},x=planValue(q,h,listen);if(x>v){v=x;add=q}}if(!add)break;pl=add}if(v>bv){bv=v;best=pl}}
 return Object.assign(best,{auto:1})}
function setPlan(pl,me){S.plan={m:pl.m,s:pl.s.slice(0,sideMax()),auto:me?0:1};apply();if(me){S.meet=null;S.meets++}}
/* 行情和傳言：每半年擲一次。冬天大家愛搶種高麗菜、白菜、花椰菜（二期稻收完後） */
const HOT={w:{cabbage:3,napa:2.5,cauli:2.5},s:{water:2,sweet:1.6,loofah:1.6}};
const rumAcc=()=>Math.min(.95,[0,.6,.8,.85][stage()]+.01*rs('mkt'));
function roll(h){const ok=C.map((_,c)=>c).filter(c=>known(c)&&fitH(c,h)>=1.2),w=c=>(HOT[h][C[c].id]||1)*(S.lv[c]?1.5:1),take=(a,no)=>{const b=a.filter(c=>!no.includes(c));let t=b.reduce((x,c)=>x+w(c),0)*Math.random();for(const c of b){t-=w(c);if(t<=0)return c}return b[0]};
 const mkt={},gl=[],n=stage()>1&&ok.length>3?2:1;for(let i=0;i<n&&ok.length>i+1;i++){const c=take(ok,gl);if(c===undefined)break;gl.push(c);mkt[c]=.45}const sh=take(ok,gl);if(sh!==undefined)mkt[sh]=1.45;
 const lv=C.map((_,c)=>c).filter(c=>S.lv[c]),rum=[];for(const[c,x]of Object.entries(mkt)){const k=x<1?'glut':'short';if(Math.random()<rumAcc())rum.push({c:+c,k,t:1});else{const o=lv.filter(z=>!(z in mkt));if(o.length)rum.push({c:o[Math.floor(Math.random()*o.length)],k,t:0})}}
 return{mkt,rum:rum.sort(()=>Math.random()-.5)}}
function newHalf(ev){const h=half(),was=S.half;if(was===h)return;S.half=h;
 if(was){const mine=new Set(S.plots.map(p=>p.c)),gl=Object.entries(S.mkt).filter(x=>x[1]<1).map(x=>+x[0]);S.last={h:was,rum:S.rum,mkt:S.mkt,hit:gl.filter(c=>mine.has(c)),miss:gl.filter(c=>S.lv[c]&&!mine.has(c))};if(S.last.miss.length&&!S.last.hit.length&&S.rum.some(r=>r.k==='glut'&&r.t&&S.last.miss.includes(r.c)))S.dodge++}
 const r=roll(h);S.mkt=r.mkt;S.rum=r.rum;setPlan(autoPick(h));
 /* 加工室的原料這半年沒種，就改做有種的那一種（手藝不會掉） */
 if(u('proc')&&S.pr>=0&&!nOf(GOOD[S.pr].c)){const b=bestGood();if(b>=0&&b!==S.pr){S.prSw={a:S.pr,b};S.pr=b}}S.meet=ev&&S.intro&&S.lv.filter(l=>l).length>1?{h,till:S.mo+1.5}:null}
const meetTip=()=>stage()>1?'產銷班群組':'隔壁大哥';



















function earn(a){S.cash+=a;S.tot+=a;S.life+=a}
function sell(p,k=1){const v=base(p.c)*mixP(p.c)*(p.g>0?p.q/p.g:1)*k;earn(v);prAdd(p.c,1);S.hc[p.c]+=C[p.c].w;S.hv++;if(!S.vis.includes(p.c))S.vis.push(p.c);onSell&&onSell(p,v);return v}
function grow(p,dm){const s=suit(p.c),r=SPD[s]*pbG(p)*speed()/C[p.c].w;let d=dm*r;
 if(p.pb&&S.mo-p.pt>2.5)p.pb=null; // 放著不管，過一陣子會自己好
 // 長得很快時一格時間會收很多次，直接算次數
 if(d>1){const n=Math.floor(d);const v=base(p.c)*mixP(p.c)*QUA[s]*pbQ(p)*n;earn(v);prAdd(p.c,n);S.hc[p.c]+=C[p.c].w*n;S.hv+=n;d-=n;if(!S.vis.includes(p.c))S.vis.push(p.c)}
 p.g+=d;p.q+=d*QUA[s]*pbQ(p);if(p.g>=1){sell(p);const q=p.g-1;plant(p);p.g=Math.min(.9,q);p.q=p.g*QUA[suit(p.c)]}}
const subCap=()=>u('box')?100*Math.pow(2,u('brand')):0,variety=()=>S.vis.length;
const subPay=()=>S.subs*55*Math.min(9,Math.max(1,variety()))*Math.pow(1.15,u('mk'))*fameX()*pageX()*shopX('all');
function monthly(ev){if(u('box')){const n=variety();earn(subPay());S.subs=n>=4?Math.min(subCap(),S.subs*1.12+6):n===3?S.subs:S.subs*.85}S.vis=[];S.pe=S.pe.filter(e=>e.till>S.mo);orders();
 newHalf(ev);if(S.meet&&S.mo>S.meet.till)S.meet=null;if(ev)trouble();
 if(S.ev&&S.mo-S.evAt>1.6){if(S.ev==='typ')typ(.2);S.ev=null}}
function tick(dt,ev){const a=Math.floor(S.mo),dm=dt/MS;S.mo+=dm;S.tm+=dt;if(S.pt<PTMAX()){S.ptT+=dt;if(S.ptT>=PTS){S.ptT=0;S.pt++}}else S.ptT=0;for(const p of S.plots)grow(p,dm);if(Math.floor(S.mo)>a){monthly(ev);if(ev)rollEvent()}}

/* 花錢 */
const lvCost=(c,n)=>C[c].lc*Math.pow(LG,S.lv[c])*(Math.pow(LG,n)-1)/(LG-1);
/* 升級：一次買到下一個里程碑（10 級、25 級，之後每 25 級），錢不夠就買到買得起的地方 */
const mile=c=>S.lv[c]<10?10:(Math.floor(S.lv[c]/25)+1)*25;
function lvN(c){const top=mile(c)-S.lv[c];let n=0;while(n<top&&lvCost(c,n+1)<=S.cash)n++;return Math.max(1,n)}
function buyCrop(c){if(!known(c))return 0;if(!S.lv[c]){if(S.cash<C[c].c)return 0;S.cash-=C[c].c;S.lv[c]=1;if(S.plan.auto)setPlan(autoPick());return 1}const n=lvN(c),k=lvCost(c,n);if(S.cash<k)return 0;S.cash-=k;S.lv[c]+=n;return n}
const shopCost=(c,t)=>C[c].lc*Math.pow(LG,SHLV[t])*[10,50][t];
const shopOpen=c=>S.sh[c]<2&&S.lv[c]>=SHLV[S.sh[c]];
function buyShop(c){const t=S.sh[c];if(!shopOpen(c)||S.cash<shopCost(c,t))return 0;S.cash-=shopCost(c,t);S.sh[c]=t+1;S.shE[c]=Math.max(S.shE[c],t+1);return 1}
function addPlot(){S.plots.push(P0());if(S.plan.auto)setPlan(autoPick());else{S.plan.s=S.plan.s.slice(0,sideMax());apply()}plant(S.plots[S.plots.length-1])}
function buyUp(i){const x=U[i],l=u(x.id);if(l>=x.max||(x.st||1)>stage()||x.need&&!u(x.need))return 0;const k=x.f(l);if(S.cash<k)return 0;S.cash-=k;S.u[x.id]=l+1;if(x.id==='land')addPlot();if(x.id==='box')S.subs=20;if(x.id==='proc'){if(!(S.pr>=0&&canMake(S.pr)))S.pr=bestGood();S.obT=0;orders()}if(x.tab&&S.plan.auto)setPlan(autoPick());return 1}
/* 研究：花知識點，搬家也帶得走 */
const RS=[{id:'soil',n:'土壤檢測',d:'所有作物生長 ×1.08',c:10,g:1.38,max:25},{id:'mkt',n:'市場情報',d:'所有作物收入 ×1.08',c:10,g:1.38,max:25},{id:'prac',n:'田間筆記',d:'同樣的收成次數，熟練更高',c:25,g:1.7,max:10},{id:'pest',n:'病蟲害管理',d:'災害損失減少兩成',c:20,g:2.2,max:3}];
const rsCost=i=>Math.round(RS[i].c*Math.pow(RS[i].g,rs(RS[i].id)));
function buyRs(i){const x=RS[i],k=rsCost(i);if(rs(x.id)>=x.max||S.kp<k)return 0;S.kp-=k;S.rs[x.id]=rs(x.id)+1;return 1}
/* 巡田：田裡偶爾出狀況（缺水、有蟲），點那塊田處理。巡田次數會慢慢回來，最多 3 次 */
const PTMAX=()=>3,PTS=20; // PTS：幾秒回一次
function trouble(){if(!S.intro||S.hv<4)return;const n=S.plots.filter(p=>p.pb).length;if(n>=3)return;const k=mon(),hot=k>=5&&k<=8,pest=Math.pow(.8,rs('pest'))*shopX('pest');
 for(const p of S.plots){if(p.pb)continue;const dry=rainy()||u('sense')?0:(hot?.1:.035)*(at(2)?1.6:1),bug=(k>=2&&k<=8?.07:.03)*pest,r=Math.random();if(r<dry)p.pb='dry';else if(r<dry+bug)p.pb='bug';if(p.pb){p.pt=S.mo;if(S.plots.filter(q=>q.pb).length>=3)break}}}
/* 處理一塊田：回傳處理了什麼，0 是沒事，-1 是沒有巡田次數 */
function fix(i){const p=S.plots[i];if(!p||!p.pb)return 0;if(S.pt<1)return-1;S.pt--;const k=p.pb;p.pb=null;if(k==='dry'&&at(2))p.g=Math.min(.99,p.g+.3);S.fixN++;S.kp+=1;const first=!S.fixK[k];S.fixK[k]=(S.fixK[k]||0)+1;return{k,first}}
function helper(){const m=S.plan.m;if(!u('help')||!S.lv[m])return;for(let i=0;i<5&&lvCost(m,1)<=S.cash*.1;i++){S.cash-=lvCost(m,1);S.lv[m]++}}
function offline(sec){const a=S.cash,w=Math.min(sec,43200),d=w>3600?3:1;for(let i=0;i<w;i+=d)tick(d,false);return S.cash-a}

/* 搬家：累計收入換名聲。名聲永久加收入 */
const MOVE=1e6,FA=6,FE=0.135,fameGain=()=>S.tot<MOVE?0:Math.floor(FA*Math.pow(S.tot/MOVE,FE));
const stood=()=>S.at===4||S.tot>=PL[S.at].need;
function move(to=S.at){const g=fameGain();if(!g)return 0;const o=S;
 if(o.at<4&&o.tot>=PL[o.at].need)o.best=Math.max(o.best,o.at+1);
 S=fresh();for(const k of['mo','fixK','fixN','meets','dodge','pr','px','pn','ordN','eye','hv','log','unread','goal','typ','intro','seeds','snd','kp','rs','shE','seen','best','end','an','life','tm','g2'])S[k]=o[k];
 S.fame=o.fame+g;S.moves=o.moves+1;S.at=to;S.mo=2+12*Math.ceil(o.mo/12);S.evAt=S.mo+1;
 if(S.best>=1)S.u.help=1;if(S.best>=2){S.u.land=5;while(S.plots.length<5)S.plots.push(P0())}
 S.half=half();S.plan=autoPick();S.plots.forEach(plant);return g}
/* 屏東的獎勵：到了等級就自動把開過的店開回來 */
function reopen(){if(S.best<3)return;for(let c=0;c<CN;c++)while(S.sh[c]<S.shE[c]&&shopOpen(c))S.sh[c]++}

const hurt=(f,only)=>{S.plots.forEach(p=>{if(only&&!only(p))return;const k=f*Math.pow(.7,u('drain'))*Math.pow(.8,rs('pest'));p.g*=1-k;p.q*=1-k})};
const pe=(c,x,n)=>{S.pe.push({c,x,till:S.mo+n})};
const pay=k=>Math.max(60,perMonth()*k);
/* 事件：[id, 發生月份, 來源, 標題, 內文, 選項] */
const EV=[
{id:'seed',once:1,m:()=>S.hv>=6,from:'種苗行',t:'你買錯苗了',d:'葉子炒起來像在嚼草繩。老闆傳訊息說：「你拿的是吃地瓜的那種啦。」',c:[['留著，等地瓜長大',()=>'先沒收入，之後挖出來賣',()=>{hurt(1,p=>p===S.plots[0]);const k=pay(4);earn(k);return`多等了一陣子，挖出一堆地瓜，賣了 $${FMT(k)}。原來葉子和地瓜真的要分開種。`}],['拔掉重買',()=>'馬上恢復正常',()=>'這次你認得品種名了：葉用甘藷。']]},
{id:'typ',m:k=>k>=6&&k<=8,w:3,from:'天氣 App',t:'颱風要來了',d:'路徑圖直直畫過你的田。前同事都在討論明天放不放假，你在想田。',c:[['連夜搶收',()=>'長到一半以上的先賣，打七折',()=>{let v=0;S.plots.forEach(p=>{if(p.g>=.5){v+=sell(p,.7);plant(p)}});typ(.5);return`收到凌晨三點，賣了 $${FMT(v)}。颱風過後葉菜漲價，地瓜葉最快長回來。`}],['綁好、清水溝，賭一把',()=>'一半機率沒事，一半損失慘重',r=>{if(r<.5){typ(.12);return'颱風往北偏了。葉菜照樣漲價，你的菜都還在。'}typ(.9);return'整片倒光。地瓜葉趴了兩天又站起來，難怪大家颱風後都吃它。'}]]},
{id:'rain',m:k=>k===4||k===5||k===9,from:'地主',t:'豪雨，田裡積水',d:'「你那塊低的那邊會淹喔。」他三小時前傳的，你剛剛才看到。',c:[['租抽水機',()=>`花 $${FMT(pay(.4))}，保住作物`,()=>{S.cash=Math.max(0,S.cash-pay(.4));return'抽了一整晚，水退了。洋蔥和蒜頭最怕泡水，這筆錢花得值得。'}],['等它自己退',()=>'洋蔥、蒜頭會爛，其他小損失',()=>{hurt(.2);hurt(.9,p=>C[p.c].dry);return'兩天才退完。根泡太久的都軟了。'}]]},
{id:'ny',m:k=>k===0,from:'批發市場',t:'過年前大家都在買菜',d:'拍賣員傳來一句：「有多少送多少。」',c:[['全力出貨',()=>'一個月內售價 ×1.6',()=>{pe('all',1.6,1);return'過年前漲、過年後跌，每年都一樣。'}],['留一些送給鄰居',()=>'售價 ×1.3，生長也變快',()=>{pe('all',1.3,1);S.plots.forEach(p=>{p.g=Math.min(.99,p.g+.35);p.q+=.3});return'隔壁大哥隔天開著中耕機來回禮。'}]]},
{id:'star',m:()=>1,on:()=>stage()>1,from:'社群通知',t:'網紅開箱你的菜',d:'影片標題是「離職去種田的人到底在想什麼」，留言都在問哪裡買。',c:[['趁熱漲價',()=>'兩個月售價 ×1.8',()=>{pe('all',1.8,2);return'有人說貴，但還是買了。'}],['維持原價，多收訂戶',()=>u('box')?'訂戶增加三成':'一個月 ×1.4，口碑變好',()=>{if(u('box'))S.subs=S.subs*1.3+20;else pe('all',1.4,1);return'有人留言：「居然沒漲，追了。」'}]]},
{id:'mail',m:()=>1,on:()=>S.subs>30,from:'客服信箱',t:'「我的菜裡有蟲」',d:'附了七張照片，每張都是同一隻菜蟲，不同角度。',c:[['道歉，補寄一箱',()=>`花 $${FMT(pay(.15))}，訂戶 +8%`,()=>{S.cash=Math.max(0,S.cash-pay(.15));S.subs*=1.08;return'他又訂了一箱，還幫蟲取了名字。'}],['解釋用藥少才會有蟲',()=>'一半的人買單',r=>{if(r<.5){S.subs*=1.15;return'說明被轉貼，訂戶多了 15%。'}S.subs*=.9;return'他回了一個句號。訂戶少了 10%。'}]]},
{id:'bro',m:()=>1,from:'隔壁大哥',t:'大哥說要教你一招',d:'他看你的田看了十分鐘，嘆了一口氣，然後走過來。',c:[['學翻土',()=>'土壤改良 +1 級',()=>{S.u.soil=u('soil')+1;return'原來你之前都翻太淺。'}],['問他最近該種什麼',()=>'下個月售價 ×1.4',()=>{pe('all',1.4,1);return'「看別人種什麼，然後不要種那個。」你抄了下來。'}]]}];
function typ(f){S.typ++;S.typT=S.mo+.6;hurt(f,p=>C[p.c].id!=='sweet');hurt(f*.35,p=>C[p.c].id==='sweet');pe('leaf',2.2,2.5)}
function rollEvent(){if(S.ev||S.mo-S.evAt<2.2||!S.intro||S.hv<6)return;const k=mon();let a=EV.filter(e=>e.m(k)&&(!e.on||e.on())&&!(e.once&&S.seeds)&&e.id!==S.lastEv);const o=a.find(e=>e.once);if(!o&&Math.random()>(a.some(e=>e.id==='typ')?.55:.35))return;a=o?[o]:a.flatMap(e=>Array(e.w||1).fill(e));if(!a.length)return;const e=a[Math.floor(Math.random()*a.length)];if(e.once)S.seeds=1;S.ev=e.id;S.lastEv=e.id;S.evAt=S.mo}
function choose(i,r=Math.random()){const e=EV.find(e=>e.id===S.ev);S.ev=null;return e.c[i][2](r)}

/* 動物：[id, 名字, 知識, 只在哪些地方出現(空的是都會)] 沒點到也不扣什麼 */
const AN=[
['egret','白鷺鷥','耕耘機一開，牠們就跟在後面撿翻出來的蟲吃。'],
['duck','鴨子','有農友讓鴨子下田吃福壽螺和雜草，鴨糞剛好當肥料。'],
['cat','橘貓','不知道是誰家的。每天下午在同一個位置曬太陽。'],
['dog','黑狗','跟著你巡完整塊田，然後在門口躺下，算是下班。'],
['pheasant','環頸雉','台灣的環頸雉是特有亞種，保育類，喜歡躲在甘蔗田和草叢裡。'],
['kite','黑翅鳶','在田邊插一根竹竿當棲架，牠就會來。屏科大估計，一隻一年可以吃掉 200 多隻老鼠。'],
['leopard','石虎','跟家貓差不多大，耳朵後面有一塊白斑。瀕臨絕種的保育類，看到要偷笑。',[1,3,4]],
['magpie','台灣藍鵲','台灣特有種。常常一隻接一隻排隊飛過去，大家叫牠「長尾陣」。',[1,3,4]]];
function rollGuest(){const now=S.tm;if(S.vi){if(now>S.vi.end)S.vi=null;return}if(!S.viAt)S.viAt=now+90;if(now<S.viAt||S.hv<10)return;S.viAt=now+200+Math.random()*260;const p=AN.filter(a=>!a[3]||a[3].includes(S.at)),n=p.filter(a=>!S.an[a[0]]),q=n.length&&Math.random()<.6?n:p,a=q[Math.floor(Math.random()*q.length)];S.vi={id:a[0],end:now+70}}
function meet(){const id=S.vi?.id;if(!id)return null;S.vi=null;const first=!S.an[id];S.an[id]=(S.an[id]||0)+1;const c=pay(first?2.5:1.2),k=first?15:4;earn(c);S.kp+=k;return{id,first,c,k}}

const MSG=[
['quit','前主管','系統掛了，你那個排程是怎麼寫的？……喔對，你離職了。祝順利。',()=>S.hv>=1],
['mom','媽','種田賺得到錢嗎？冰箱有滷肉，下次回來拿。',()=>S.life>=300],
['land','地主','那塊地以前也租給一個年輕人，他撐了三個月。你加油。',()=>S.plots.length>=3],
['ex','前同事','我們今天開了五個會。你今天做了什麼？',()=>S.life>=5000],
['grp','產銷班','歡迎加入。群組規則：不要早安圖。違者請全班喝飲料。',()=>stage()>=2],
['typ','隔壁大哥','颱風過後菜貴，大家才會想到地瓜葉。你有留就對了。',()=>S.typ>0],
['eye','市場阿姨','少年仔，你會看菜喔？來，這攤你幫我挑。',()=>S.eye.some(e=>e>=3)],
['bank','農會','青農貸款核准了。恭喜，你現在是有負債的農夫。',()=>S.life>=1e5],
['box','訂戶','第一次知道花椰菜的梗也能吃，謝謝你們附的小卡。',()=>S.subs>=50],
['hr','獵頭','您好，看到您過去的經歷，有個職缺……（你把手機放回口袋，天氣很好。）',()=>S.life>=5e6],
['news','地方記者','想採訪您「放棄高薪返鄉」。可以說不是放棄嗎？標題比較不好下。',()=>S.life>=5e7],
['yl','宜蘭民宿老闆','雨鞋買兩雙。一雙穿，一雙晾。然後兩雙都不會乾。',()=>S.at===1],
['ex2','前同事','欸，你那邊還缺人嗎？我問好玩的。',()=>S.best>=2],
['pt','媽','你三姑問你巧克力可不可以宅配。我跟她說要排隊。',()=>S.at===2&&S.lv[ci('cocoa')]>0],
['ex3','前同事','我沒有在問好玩的。我履歷都寫好了。',()=>S.at===3],
['nt','山上鄰居','晚上那個聲音是山羌，不是鬼。第一個月大家都會問。',()=>S.at===3]];
function mail(){const n=MSG.filter(x=>!S.log.includes(x[0])&&x[3]());n.forEach(x=>S.log.push(x[0]));S.unread+=n.length;return n}

/* 目標：[目標, 怎麼做, 目前, 需要, 最低獎金, 帶去哪個分頁] 獎金會跟著收入變多 */
const lvMax=()=>Math.max(...S.lv);
const G=[
['收成 1 次','菜會自己長，長好就自動賣掉',()=>S.hv,1,60],
['地瓜葉升到 10 級','按下面的「升級」，一次升到下一個里程碑',()=>S.lv[0],10,150,0],
['學會種空心菜','到「作物」按「學會種」',()=>S.lv[1],1,150,0],
['租到第 3 塊田','到「農場」多租一塊田',()=>S.plots.length,3,500,1],
['巡田處理 1 次','田上冒出泡泡時點那塊田',()=>S.fixN,1,400],
['學會種高麗菜','冬天的菜，跟夏天的菜輪著種',()=>S.lv[2],1,600,0],
['開 1 次播種會議','四月和十月各開一次，決定這半年主力種什麼',()=>S.meets,1,1200],
['幫忙挑對 1 次菜','田邊出現「挑菜」時點它',()=>S.eye.reduce((a,b)=>a+b,0),1,1500],
['地瓜葉升到 25 級','每 25 級，收入翻倍，還能開店',()=>S.lv[0],25,3000,0],
['開第一間店','25 級的作物下面會出現店面',()=>S.shE.reduce((a,b)=>a+b,0),1,4000,0],
['這裡累計收入 8,000','到了就能加入產銷班，開放新設備',()=>S.best||S.moves?8000:S.tot,8000,3000],
['做出第一批加工品','到「加工」租下農會的加工室',()=>S.pn,1,5000,5],
['任一種菜熟練到 ×3','每收成一次就更熟練，放著也會長',()=>Math.max(...C.map((_,i)=>practice(i))),3,8000],
['遇見 1 隻動物','牠們會在田邊停一下，點了有禮物',()=>Object.keys(S.an).length,1,1e4],
['做 3 級研究','到「農場」最下面，用知識點',()=>RS.reduce((a,x)=>a+rs(x.id),0),3,15000,1],
['學會 5 種作物','到「作物」往下看',()=>S.seen.reduce((a,b)=>a+b,0),5,25000,0],
['練成一種菜的眼力','同一種菜挑對 3 次，以後收入 ×1.25',()=>Math.max(...S.eye),3,4e4],
['一種加工品手藝到 10 級','加工品做越多，手藝越高',()=>Math.max(...GOOD.map((_,i)=>skill(i))),10,8e4,5],
['避開 1 次崩盤','聽到風聲說某種菜會崩盤，那半年就別種它',()=>S.dodge,1,6e4],
['累計收入 100 萬','到了就能搬家，換名聲',()=>S.moves?1e6:S.tot,1e6,1e5],
['第一次搬家','到「搬家」看看會拿到多少名聲',()=>S.moves,1,2e5,4],
['開 5 間不同的店','25 級一間，100 級再一間',()=>S.shE.reduce((a,b)=>a+b,0),5,5e5,0],
['遇見 4 種動物','有些動物只在山邊出現',()=>Object.keys(S.an).length,4,1e6],
['在雲林站穩腳步','這裡的累計收入到 1,000 萬',()=>S.best?PL[0].need:S.tot,PL[0].need,2e6,4],
['種出三星蔥','搬到宜蘭才學得到',()=>S.seen[ci('scallion')],1,5e6,0],
['蔬菜箱訂戶達到 500','到「農場」蓋蔬菜箱和品牌',()=>S.subs,500,1e7,1],
['開 10 間不同的店','搬家後要重開，圖鑑會記著',()=>S.shE.reduce((a,b)=>a+b,0),10,5e7,0],
['在宜蘭站穩腳步','招牌作物在當地收入 ×3',()=>S.best>=2?1:0,1,1e9,4],
['種出可可','搬到屏東才學得到',()=>S.seen[ci('cocoa')],1,5e9,0],
['做出巧克力','可可豆的手藝到 10 級，就會做巧克力',()=>S.px[GOOD.findIndex(g=>g.id==='choc')]>0?1:0,1,1e10,5],
['任一種菜熟練到 ×100','「田間筆記」研究會讓熟練長得更快',()=>Math.max(...C.map((_,i)=>practice(i))),100,1e10],
['任一作物升到 200 級','每 25 級收入翻倍',lvMax,200,5e10,0],
['在屏東站穩腳步','這裡常缺水，記得巡田',()=>S.best>=3?1:0,1,1e12,4],
['種出茶葉','搬到南投才學得到',()=>S.seen[ci('tea')],1,1e12,0],
['遇見全部 8 種動物','石虎和藍鵲在宜蘭、南投才有',()=>Object.keys(S.an).length,8,1e13],
['在南投站穩腳步','最後一站了',()=>S.best>=4?1:0,1,1e15,4]];
/* 舊存檔的目標位置：v2.2 在舊的第 11、16、27 個目標前面各插了一個 */
const goalFix=i=>i+[11,16,27].filter(p=>i>=p).length;
const prize=g=>Math.max(g[4],perMonth());

if(typeof module!=='undefined')module.exports={};
