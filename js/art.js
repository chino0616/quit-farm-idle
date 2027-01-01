/* 離職去種田：所有的圖都在這裡，用程式畫的扁平向量圖，沒有圖片檔。
   ART.mount() 把圖庫放進頁面一次，之後 ART.veg / ART.thing 回傳 <svg> 字串 */
{
const L='M0 0C-4-5-4-12 0-18C4-12 4-5 0 0Z',H='M0 0C-3-2-9-1-8-6C-7-10-2-12 0-15C2-12 7-10 8-6C9-1 3-2 0 0Z';
// 葉子：x,y 是葉柄，a 是角度，l 長 w 寬
const lf=(x,y,a,l,w,c,d=L,mid)=>`<path d="${d}" fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${w/8} ${l/18})"/>`+(mid?`<path d="M0 0V${-l*.8}" stroke="${mid}" stroke-width="${.9*8/w}" transform="translate(${x} ${y}) rotate(${a}) scale(${w/8} 1)" fill="none"/>`:'');
const ln=(a,c,w=1.6)=>`<path d="${a}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const ci=(x,y,r,c,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${e}/>`;
const el=(x,y,rx,ry,c,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${e}/>`;
const rc=(x,y,w,h,c,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" ${e}/>`;
const pg=(p,c,e='')=>`<path d="${p}" fill="${c}" ${e}/>`;

/* ---------- 作物：40×40，底部中心在 (20,38) ---------- */
const CROP=[
// 地瓜葉：心形葉，紫紅色的梗
()=>ln('M20 38L11 22M20 38L16 17M20 38L24 16M20 38L30 22M20 38L20 25','#9b5b6e',1.4)+[[11,22,-38,'#4f9a3c'],[30,22,40,'#4f9a3c'],[16,17,-12,'#5fae45'],[24,16,14,'#5fae45'],[20,25,0,'#7cc455']].map(([x,y,a,c])=>lf(x,y,a,15,15,c,H,'#3f8a36')).join(''),
// 空心菜：細長的葉子，淡綠色空心的莖
()=>ln('M20 38L12 14M20 38L17 9M20 38L23 9M20 38L28 14M20 38L20 18','#b9dd8a',1.8)+[[12,14,-24],[17,9,-8],[23,9,8],[28,14,24],[20,18,0]].map(([x,y,a],i)=>lf(x,y+2,a,14,5.5,i%2?'#4f9a3c':'#5fae45',L,'#8ccc66')).join(''),
// 高麗菜
()=>lf(9,36,-62,17,15,'#5ba35f',L,'#87c27a')+lf(31,36,62,17,15,'#5ba35f',L,'#87c27a')+ci(20,25,11.5,'#b8e08c')+ln('M14 21Q20 15 26 21M12 27Q20 20 28 27M15 32Q20 28 25 32','#8fc46a',1.3)+ln('M20 14V36','#d7efb3',1.2),
// 絲瓜
()=>lf(28,12,40,12,11,'#4f9a3c',H)+ln('M18 4Q19 7 19 9','#6b8f3a',1.6)+pg('M15 9Q19 7 23 9L25 30Q25 37 20 37Q15 37 15 30Z','#4f8f3c')+ln('M17.5 11L17 34M20 10V36M22.5 11L23 34','#3b7330',1)+[0,72,144,216,288].map(a=>lf(31,6,a,5,4,'#ffd23f')).join('')+ci(31,6,1.6,'#e89a1a'),
// 大白菜
()=>pg('M11 22Q8 8 20 4Q32 8 29 22Z','#9ad45f')+pg('M11 20Q11 38 20 38Q29 38 29 20Q20 16 11 20Z','#eef6c8')+ln('M15 21Q15 32 17 37M20 19V38M25 21Q25 32 23 37','#fff',1.4)+ln('M13 14Q20 9 27 14','#7fbc4a',1.2),
// 花椰菜
()=>[[-60,'#5f9f6b'],[-25,'#4e8f5e'],[25,'#4e8f5e'],[60,'#5f9f6b']].map(([a,c])=>lf(20,37,a,20,11,c,L,'#8fc29a')).join('')+[[14,22,6],[20,19,6.5],[26,22,6],[17,27,6],[23,27,6]].map(([x,y,r])=>ci(x,y,r,'#fff8e4','stroke="#e6d6ad" stroke-width="1"')).join(''),
// 番茄
()=>[[14,27,8,'#ee4b34'],[26,24,9,'#e43b2b']].map(([x,y,r,c])=>ci(x,y,r,c)+ci(x-r*.35,y-r*.35,r*.25,'#ff8a76')+[0,72,144,216,288].map(a=>lf(x,y-r+1.5,a,4.5,3,'#3f8f3f')).join('')).join('')+ln('M26 15V11M14 19V16','#3f8f3f',1.4),
// 洋蔥
()=>pg('M20 8Q21 15 29 22Q33 30 26 36Q20 39 14 36Q7 30 11 22Q19 15 20 8Z','#d98a3d')+ln('M20 10Q17 22 16 36M20 10Q23 22 24 36M20 10V37','#b86a28',1)+ln('M20 8L17 2M20 8L23 3M20 8L20 1','#c9a45a',1.4)+ln('M15 37L13 39M20 38V40M25 37L27 39','#e7d3a6',1),
// 蒜頭
()=>pg('M20 9Q22 16 29 21Q34 29 28 35Q20 39 12 35Q6 29 11 21Q18 16 20 9Z','#f3ebe0','stroke="#bfae94" stroke-width="1.2"')+ln('M20 11Q15 22 14 35M20 11Q25 22 26 35M20 11V37','#c9a3c9',1.2)+ln('M20 9V2','#d8ccb0',2.4)+ln('M14 37L12 39M20 38V40M26 37L28 39','#e7d3a6',1),
// 三星蔥
()=>[13,20,27].map((x,i)=>rc(x-2.4,22,4.8,16,'#fbfbf0',2.4)+pg(`M${x-2.4} 23Q${x-3} 10 ${x-6+i*3} 2L${x+.5} 4Q${x+2} 12 ${x+2.4} 23Z`,i===1?'#4fa04a':'#5fae45')).join('')+ln('M10.6 25H29.4','#d6e8b3',2),
// 可可
()=>ln('M8 6Q14 8 16 12','#8a5f42',2.2)+pg('M16 10Q27 8 31 21Q33 34 23 36Q12 37 10 24Q9 14 16 10Z','#e8922f')+ln('M15 13Q18 25 21 35M20 10Q23 22 26 35M25 12Q28 22 30 30','#c46f1e',1.1)+ci(18,17,2,'#f7b65e'),
// 茶葉：一心二葉
()=>ln('M20 38Q19 28 21 14','#7a5b3a',1.6)+lf(20,30,-58,15,9,'#3e8a45',L,'#6fb06a')+lf(20.5,23,52,14,8.5,'#4f9c4a',L,'#7fbc6d')+lf(21,15,4,11,5,'#a8dc62',L,'#c9eb93')];
const SPROUT=()=>ln('M20 38V30','#6fb04a',1.8)+lf(20,31,-55,8,6,'#7cc455')+lf(20,31,55,8,6,'#5fae45');

/* ---------- 設備和研究的圖示 ---------- */
const TH={
proc:()=>pg('M5 35V18H27V35Z','#fff6e6')+pg('M2 19L16 8L30 19Z','#d9843a')+rc(21,7,4,8,'#b9a68c')+rc(9,24,7,11,'#8a5a3b')+rc(19,23,5,5,'#cbe7f2')+el(31,32,8,3.2,'#d8b27a','stroke="#a8804a" stroke-width="1"')+[27,31,35].map(x=>ci(x,31.2,1.7,'#c9d27a')).join(''),
line:()=>rc(6,14,28,20,'#dfe5e8',3,'stroke="#8c9a9c" stroke-width="1.5"')+rc(10,18,13,12,'#8c9a9c',2)+rc(11.5,19.5,10,9,'#f1c95a',1.5)+ci(29,20,2.4,'#e4532b')+ci(29,27,2.4,'#2c7a4b')+ln('M13 11Q11 8 13 5M19 11Q17 8 19 5','#b9c4c8',1.6)+rc(8,34,4,3,'#5a4632')+rc(28,34,4,3,'#5a4632'),
land:()=>pg('M4 26L20 18L36 26L20 34Z','#a8714a')+ln('M9 26L22 19.5M14 28.5L27 22M19 31L31 24.5','#7a4c30',1.2)+ci(30,11,7,'#2c7a4b')+ln('M30 7V15M26 11H34','#fff',2),
soil:()=>pg('M5 34V17L17 9L29 17V34Z','#d9b27a')+pg('M3 18L17 8L31 18','none','stroke="#9b5b3b" stroke-width="3" stroke-linejoin="round"')+rc(11,23,12,11,'#8a5a3b')+el(31,33,8,4,'#6b4428')+ci(28,30,2,'#7cc455')+ci(33,30,1.6,'#a6d86a'),
drain:()=>pg('M2 18H38V30H2Z','#a8714a')+pg('M2 21H38V27H2Z','#6aaed6')+ln('M6 24H12M17 24H23M28 24H34','#d8efff',1.6)+ln('M2 18H38M2 30H38','#7a4c30',2),
mk:()=>pg('M3 34V15L20 6L37 15V34Z','#e8d3a6')+pg('M1 16L20 5L39 16','none','stroke="#c0623a" stroke-width="3.5" stroke-linejoin="round"')+rc(8,22,10,12,'#a8714a')+rc(22,25,10,9,'#b98b5a')+ln('M8 28H18M22 29.5H32','#7a4c30',1),
help:()=>ci(20,13,6,'#f3c9a0')+pg('M13 11Q20 3 27 11Z','#2c7a4b')+rc(24,9,6,2.4,'#2c7a4b',1.2)+pg('M9 37Q9 21 20 21Q31 21 31 37Z','#4f86c6')+rc(17,23,6,14,'#3b6ea8'),
trace:()=>rc(7,7,26,26,'#fff',3,'stroke="#1d3328" stroke-width="2"')+[[10,10],[24,10],[10,24]].map(([x,y])=>rc(x,y,6,6,'#1d3328')).join('')+[[19,11],[19,17],[23,19],[27,23],[19,25],[25,27],[17,21]].map(([x,y])=>rc(x,y,3,3,'#1d3328')).join(''),
cold:()=>rc(3,12,22,16,'#e9f4fb',2,'stroke="#6aaed6" stroke-width="1.5"')+pg('M25 17H32L37 23V28H25Z','#2f86c9')+ci(10,30,3.6,'#1d3328')+ci(31,30,3.6,'#1d3328')+ln('M14 14V26M9 17L19 23M19 17L9 23','#6aaed6',1.4),
green:()=>pg('M4 34V20Q20 4 36 20V34Z','#cfeee0','stroke="#8ccfb0" stroke-width="1.6"')+ln('M20 9V34M11 14V34M29 14V34M4 24H36','#8ccfb0',1.2)+ci(14,31,3,'#5fae45')+ci(26,31,3,'#5fae45'),
sense:()=>rc(12,6,16,12,'#6aaed6',3)+ln('M14 18L10 37M26 18L30 37M12 27H28','#7a5b3a',2)+ln('M31 6Q35 9 31 13M34 3Q40 9 34 15','#2c7a4b',1.6),
box:()=>pg('M6 19H34L31 36H9Z','#c99a66')+ln('M8 25H32','#a8714a',1.2)+lf(14,19,-20,11,6,'#5fae45')+ci(21,16,4.5,'#ee4b34')+lf(27,19,25,12,6,'#4f9a3c'),
brand:()=>pg('M6 8H22L35 21L22 34L6 18Z','#ffd45c')+ci(12,14,2.6,'#fff')+lf(22,25,-35,9,5,'#2c7a4b')+lf(22,25,35,9,5,'#5fae45'),
r_soil:()=>rc(16,4,8,4,'#9aa7a0',1)+pg('M17 8V24L10 34Q9 37 12 37H28Q31 37 30 34L23 24V8Z','#e9f4fb','stroke="#9aa7a0" stroke-width="1.4"')+pg('M13 30H27L29.5 34Q30 36 28 36H12Q10 36 10.5 34Z','#a8714a'),
r_mkt:()=>rc(6,24,6,12,'#a6d86a',1)+rc(15,18,6,18,'#7cc455',1)+rc(24,11,6,25,'#2c7a4b',1)+ln('M5 20L15 13L22 16L34 5M28 5H34V11','#e4532b',2),
r_prac:()=>rc(8,5,22,30,'#fff6d9',2,'stroke="#c9a45a" stroke-width="1.5"')+ln('M12 12H26M12 17H26M12 22H21','#c9a45a',1.4)+pg('M25 33L34 17L37 19L28 35Z','#e4532b')+pg('M25 33L28 35L24.5 37Z','#1d3328'),
r_pest:()=>pg('M20 4L34 9V19Q34 31 20 37Q6 31 6 19V9Z','#2c7a4b')+el(20,21,4.5,6.5,'#a6d86a')+ln('M15.5 17L12 14M24.5 17L28 14M15 22H11M25 22H29M16 26L12.5 29M24 26L27.5 29','#a6d86a',1.4)};

/* ---------- 動物 ---------- */
const AN={
egret:()=>pg('M9 27Q8 19 16 19Q22 19 25 23L30 28Q22 33 13 32Z','#fbfbf8','stroke="#d6dcd6" stroke-width="1"')+ln('M24 22Q23 12 27 8','#fbfbf8',3.2)+ci(27.5,8,3,'#fbfbf8')+pg('M29.5 7.5L37 9L29.5 9.5Z','#f2b21f')+ci(28,7.4,.8,'#1d3328')+ln('M17 31L16 38M21 31L22 38','#3b3b3b',1.3),
duck:()=>el(18,28,12,7.5,'#fbfbf2')+pg('M7 25Q4 22 8 23','none')+ci(27,17,5.5,'#fbfbf2')+pg('M31.5 16.5L38 18L31.5 20Z','#f29a2a')+ci(28.5,16,.9,'#1d3328')+pg('M10 26Q18 22 24 28Q16 31 10 26Z','#e9e3cf')+ln('M16 35L15 38M21 35L22 38','#f29a2a',1.6),
cat:()=>pg('M10 37Q8 24 14 20L13 11L18 16H23L28 11L27 20Q32 24 30 37Z','#f2a34a')+ln('M14 26L18 26M26 26L22 26','#d47b25',1.6)+ci(17,20,1.2,'#1d3328')+ci(23,20,1.2,'#1d3328')+pg('M19 22.5H21L20 24Z','#e4532b')+ln('M30 34Q37 32 35 24','#f2a34a',3),
dog:()=>pg('M5 34Q5 25 14 25H27Q33 25 33 30V34Z','#2b2b2b')+ci(31,22,6,'#2b2b2b')+pg('M26 17L27 11L31 16Z','#2b2b2b')+pg('M36 21L39 23L36 25Z','#2b2b2b')+ci(32,21,.9,'#fff')+ln('M5 29Q1 26 3 22','#2b2b2b',2.4)+ln('M28 26Q31 28 34 26','#e4532b',1.3),
pheasant:()=>ln('M8 27L1 22M9 28L2 26','#9b6b3a',2)+el(17,27,10,6.5,'#a8643a')+pg('M12 26Q17 22 24 27Q17 31 12 26Z','#c98a4a')+ln('M25 23Q26 15 28 12','#2c6e5a',4)+ci(28.5,11,3.4,'#2c6e5a')+el(28.5,10.5,2,1.4,'#d8312b')+ln('M24.3 18.5H28','#fff',1.6)+pg('M31.5 10.5L35 11.5L31.5 12.5Z','#e8d39a')+ln('M15 33L14 38M20 33L21 38','#7a5b3a',1.2),
kite:()=>pg('M2 18Q12 12 20 16Q28 12 38 18Q28 19 22 22H18Q12 19 2 18Z','#d9dee0')+pg('M8 16Q13 14 17 16L15 18Z','#1d1d1d')+pg('M32 16Q27 14 23 16L25 18Z','#1d1d1d')+el(20,22,4.5,6,'#fbfbf8')+ci(20,15,3.6,'#fbfbf8')+ci(21.2,14.6,1,'#d8312b')+pg('M19 17L20 19L21 17Z','#1d1d1d'),
leopard:()=>pg('M8 37Q6 25 13 21L12 12L17 17H23L28 12L27 21Q34 25 32 37Z','#b98f5e')+[[13,30],[19,32],[25,30],[16,26],[23,26],[28,34]].map(([x,y])=>el(x,y,1.6,1.2,'#5a3e26')).join('')+ci(14.3,14.5,1,'#fff')+ci(25.7,14.5,1,'#fff')+ln('M18 16V19M22 16V19','#5a3e26',1.1)+ci(17,21,1.2,'#1d3328')+ci(23,21,1.2,'#1d3328')+pg('M19 23H21L20 24.4Z','#3b2a1a'),
magpie:()=>ln('M7 26Q-2 34 1 38M9 27Q2 35 6 39','#2f5fb5',3)+ln('M3 37L1 38.5M6 38.5L5 40','#fff',1.6)+el(19,25,10,6,'#2f5fb5')+ci(29,18,5,'#1d1d1d')+pg('M33 17L39 19L33 20.5Z','#d8312b')+ci(30,17,.9,'#fff')+ln('M19 31L18 37M23 31L24 37','#d8312b',1.4)};

/* ---------- 加工品：順序跟 core.js 的 GOOD 一樣 ---------- */
const tray=x=>el(20,30,17,6.5,'#d8b27a','stroke="#a8804a" stroke-width="1.2"')+el(20,29,14,4.6,'#e8c98f')+x;
const jar=(c,x='')=>rc(11,13,18,24,'#f4f8f6',4,'stroke="#b9c4c8" stroke-width="1.2"')+rc(12.5,18,15,17.5,c,3)+rc(10,8.5,20,5.5,'#c0623a',1.6)+rc(13.5,22,13,8,'#fff6e6',1.5)+x;
const GD=[
()=>pg('M12 14H28L30 36Q30 37 29 37H11Q10 37 10 36Z','#fff6e6','stroke="#c9a45a" stroke-width="1.2"')+pg('M12 14L14 9H26L28 14Z','#e8d3a6')+el(20,30,8,4.5,'#5fae45')+ci(18,28.5,1,'#8ccc66')+ci(22,29.5,.9,'#8ccc66')+lf(20,23,0,7,5,'#4f9a3c',H,'#3f8a36'),
()=>[[20,22],[13,28],[27,28]].map(([x,y])=>el(x,y+6,8,2,'#1d3328','opacity=".12"')+pg(`M${x-8} ${y+5}Q${x-8} ${y-6} ${x} ${y-6}Q${x+8} ${y-6} ${x+8} ${y+5}Z`,'#9ccc6a','stroke="#7fae4a" stroke-width="1"')+ln(`M${x-3} ${y-4}Q${x} ${y-1} ${x+3} ${y-4}`,'#c5e896',1.2)).join(''),
()=>tray([[11,28,-20],[16,26,10],[21,29,-5],[26,27,25],[30,29,-15],[14,31,5],[24,31,15]].map(([x,y,a])=>`<path d="M-4 0Q0 -2.5 4 0" stroke="#a9b84a" stroke-width="2.8" fill="none" stroke-linecap="round" transform="translate(${x} ${y}) rotate(${a})"/>`).join('')),
()=>rc(16,3,8,4.5,'#c99a66',1)+pg('M16 7H24V12Q30 15 30 22V34Q30 37 27 37H13Q10 37 10 34V22Q10 15 16 12Z','#f1f8f6','stroke="#b9c4c8" stroke-width="1.2"')+pg('M11 24H29V34Q29 36 27 36H13Q11 36 11 34Z','#bfe3dc')+lf(20,31,0,8,6,'#4f8f3c',L),
()=>tray([[11,28],[15,26],[19,29],[24,27],[29,28],[14,31],[22,31],[27,31],[18,26]].map(([x,y],i)=>ci(x,y,2.3,i%3?'#efe1b0':'#e3cf92','stroke="#cdb67a" stroke-width=".5"')).join('')),
()=>jar('#d8312b',ci(20,26,2.6,'#e4532b')+lf(20,23.6,0,2.6,2.2,'#3f8f3f')),
()=>pg('M20 9Q22 16 29 21Q34 29 28 35Q20 39 12 35Q6 29 11 21Q18 16 20 9Z','#3a2a24','stroke="#1d1612" stroke-width="1.2"')+ln('M20 11Q15 22 14 35M20 11Q25 22 26 35M20 11V37','#5a4a40',1.2)+ln('M20 9V2','#8a7a6a',2.4)+el(15,27,2,3,'#5a463c'),
()=>jar('#4fa04a',ln('M16 28L24 24M17 27L21 23','#4fa04a',1.6)),
()=>[[13,30,20],[22,31,-15],[29,29,30],[17,24,-30],[25,23,10]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="5.5" ry="3.6" fill="#8a5236" stroke="#5a3222" stroke-width=".8"/><path d="M-4 0Q0 1 4 0" stroke="#5a3222" stroke-width=".9" fill="none"/></g>`).join(''),
()=>rc(7,11,26,19,'#5a3222',2)+[15.5,24].map(x=>ln(`M${x} 11V30`,'#7a4a32',1.2)).join('')+ln('M7 20.5H33','#7a4a32',1.2)+pg('M33 22L33 30Q33 32 31 32L19 32L24 24Z','#d9dee0')+ln('M24 24L33 22','#b9c4c8',1),
()=>tray([[11,28],[15,26.5],[19,28.5],[24,27],[28,28.5],[14,31],[20,31.5],[26,31],[30,30],[17,29]].map(([x,y],i)=>ci(x,y,2.1,i%2?'#5f7f3a':'#7f9d4c')+ci(x-.6,y-.7,.6,'#a9c07a')).join('')),
()=>rc(11,11,18,26,'#8a5a2a',3)+rc(10,8,20,5,'#5a3a1c',2)+rc(13,18,14,12,'#fff6e6',1.5)+lf(20,28,0,8,5,'#3e8a45',L,'#6fb06a')];

/* ---------- 主角：小狐狸，戴綠色鴨舌帽 ---------- */
const FOX=()=>pg('M7 30Q0 26 3 17Q7 22 12 24Z','#f08a3a')+pg('M3 17Q1 13 4 12Q5 15 6 18Z','#fff')+el(17,29,8,7,'#f08a3a')+el(18,31,4.5,5,'#fff4e3')+ln('M13 35V39M21 35V39','#3b2a1a',2.4)+pg('M15 19L14 8L20 14Z','#f08a3a')+pg('M27 19L30 8L24 14Z','#f08a3a')+pg('M16 15L15.5 11L18 14Z','#3b2a1a')+el(22,20,8,7,'#f08a3a')+pg('M22 22Q26 27 33 22Q29 19 22 22Z','#fff4e3')+ci(33,22,1.6,'#1d1d1d')+ci(20,19,1.3,'#1d1d1d')+ci(26,19,1.3,'#1d1d1d')+pg('M14 15Q22 7 30 15Z','#2c7a4b')+pg('M28 14H35Q35 16 30 16Z','#2c7a4b')+ci(17.5,21.5,1.8,'#ffb3a0','opacity=".7"');

/* ---------- 店：攤車（25 級）和店面（100 級），招牌上是那種菜 ---------- */
const HUE=['#e4532b','#2f86c9','#2c7a4b','#c0623a','#7a5bb5','#d4a017','#d8312b','#b86a28','#8a5f9e','#3f8f3f','#8a5f42','#2c6e5a'];
const stall=(c,t)=>{const h=HUE[c];return t?pg('M4 37V16H36V37Z','#fff6e6')+pg('M2 17L8 6H32L38 17Z',h)+rc(9,22,22,15,'#cbe7f2')+ln('M20 22V37','#fff',1.4)+rc(12,8,16,8,'#fff',2)+`<use href="#cr${c}" x="15" y="6.5" width="10" height="10"/>`
 :rc(7,20,26,11,'#c99a66',1)+ln('M9 31V24M31 31V24','#8a5a3b',2)+ci(11,34,3.2,'#3b2a1a')+ci(29,34,3.2,'#3b2a1a')+pg('M4 18L8 8H32L36 18Z',h)+pg('M8 8H14L12 18H4ZM20 8H26L28 18H20Z','#fff','opacity=".85"')+`<use href="#cr${c}" x="13" y="16" width="14" height="14"/>`};

/* ---------- 挑菜時的瑕疵：照壞掉的說明畫 ---------- */
const FLAW=t=>{const f=[];if(/黃/.test(t))f.push('y');if(/破洞|蟲|咬|坑/.test(t))f.push('h');if(/斑|褐|傷|爛|汙|黑/.test(t)&&!/破洞/.test(t))f.push('s');if(/芽/.test(t))f.push('p');if(/鬚根/.test(t))f.push('r');if(/軟|垂|皺|乾|癟|枯|萎/.test(t))f.push('w');if(/裂|歪/.test(t))f.push('c');if(/散|外翻/.test(t))f.push('x');if(/太長|過長|老|粗|硬|長/.test(t))f.push('o');if(/淺|白|短/.test(t))f.push('l');if(/只有老葉/.test(t))f.push('o');return f.length?f:['w']};
const FX={s:'<g fill="#7a4c30" opacity=".9"><circle cx="15" cy="24" r="2"/><circle cx="24" cy="29" r="2.4"/><circle cx="23" cy="19" r="1.5"/><circle cx="13" cy="31" r="1.3"/></g>',h:'<g fill="#fff6e6" stroke="#7a5b3a" stroke-width=".6"><circle cx="16" cy="22" r="2"/><circle cx="25" cy="27" r="2.6"/><circle cx="19" cy="31" r="1.4"/></g>',p:'<path d="M20 9Q18 2 22 0M20 9Q23 3 26 4" stroke="#7cc455" stroke-width="2" fill="none" stroke-linecap="round"/>',r:'<path d="M13 37L11 40M17 38L16 40M20 38V40M23 38L24 40M27 37L29 40" stroke="#e7d3a6" stroke-width="1.4" fill="none"/>',c:'<path d="M18 14L22 21L18 26L22 33" stroke="#5a2e1a" stroke-width="1.4" fill="none"/>'};

let mounted=false;
const ART=window.ART={
 mount(){if(mounted)return;mounted=true;const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('aria-hidden','true');s.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  s.innerHTML='<defs>'+CROP.map((f,i)=>`<symbol id="cr${i}" viewBox="0 0 40 40" overflow="visible">${f()}</symbol>`).join('')+`<symbol id="sprout" viewBox="0 0 40 40" overflow="visible">${SPROUT()}</symbol><symbol id="fox" viewBox="0 0 40 40" overflow="visible">${FOX()}</symbol>`
  +Object.entries(AN).map(([k,f])=>`<symbol id="an_${k}" viewBox="0 0 40 40" overflow="visible">${f()}</symbol>`).join('')
  +'<filter id="fy"><feColorMatrix type="matrix" values=".75 .45 0 0 0  .25 .62 0 0 0  .05 .1 .25 0 0  0 0 0 1 0"/></filter><filter id="fo"><feColorMatrix type="saturate" values=".35"/><feComponentTransfer><feFuncR type="linear" slope=".82"/><feFuncG type="linear" slope=".8"/><feFuncB type="linear" slope=".78"/></feComponentTransfer></filter><filter id="fl"><feColorMatrix type="saturate" values=".3"/><feComponentTransfer><feFuncR type="linear" slope=".7" intercept=".3"/><feFuncG type="linear" slope=".7" intercept=".3"/><feFuncB type="linear" slope=".7" intercept=".3"/></feComponentTransfer></filter></defs>';
  document.body.prepend(s)},
 /* 一種菜的圖。bad 是壞掉的說明文字，挑菜用 */
 veg(c,k='',bad=''){if(!bad)return`<svg class="sp ${k}" viewBox="0 0 40 40" aria-hidden="true"><use href="#cr${c}" width="40" height="40"/></svg>`;
  const f=FLAW(bad),flt=f.includes('y')?'fy':f.includes('l')?'fl':f.some(x=>x==='o'||x==='w')?'fo':'',tf=(f.includes('w')?'translate(20 38) rotate(-14) scale(1 .82) translate(-20 -38) ':'')+(f.includes('x')?'translate(20 38) scale(1.18 .9) translate(-20 -38) ':'')+(f.includes('o')&&!f.includes('w')?'translate(20 38) scale(.92 1.16) translate(-20 -38)':'');
  return`<svg class="sp ${k}" viewBox="0 0 40 40" aria-hidden="true"><g transform="${tf}" ${flt?`filter="url(#${flt})"`:''}><use href="#cr${c}" width="40" height="40"/>${f.map(x=>FX[x]||'').join('')}</g></svg>`},
 thing:(k,c='')=>`<svg class="ob ${c}" viewBox="0 0 40 40" aria-hidden="true">${TH[k]()}</svg>`,
 shop:(c,t,k='')=>`<svg class="ob ${k}" viewBox="0 0 40 40" aria-hidden="true">${stall(c,t)}</svg>`,
 animal:(id,k='')=>`<svg class="ob ${k}" viewBox="0 0 40 40" aria-hidden="true"><use href="#an_${id}" width="40" height="40"/></svg>`,
 fox:(k='')=>`<svg class="ob ${k}" viewBox="0 0 40 40" aria-hidden="true"><use href="#fox" width="40" height="40"/></svg>`,
 good:(g,k='')=>`<svg class="ob ${k}" viewBox="0 0 40 40" aria-hidden="true">${GD[g]()}</svg>`,
 stall,TH,HUE};
}
