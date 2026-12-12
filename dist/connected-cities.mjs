// Two original diagrams. A place can stay fixed while its role changes.
// Roofs, city gates and waterways are pictorial symbols, never site outlines.
const b=(en,zh)=>({en,zh});
const step=(en,zh,text,translation)=>({label:b(en,zh),caption:b(text,translation)});
const src=(title,publisher,url,evidenceNote,evidenceNoteZh)=>({title,publisher,url,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const path=(d,c,extra='')=>`<path d="${d}" fill="${c}" ${extra}/>`;
const line=(d,c,w=2,extra='')=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}`);
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const group=(transform,s)=>`<g transform="${transform}">${s}</g>`;
const repeat=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const use=(id,x,y,s=1)=>`<use href="#${id}" transform="translate(${x} ${y}) scale(${s})"/>`;
const gen=(id,body)=>`<g id="${id}">${body}</g>`;
const anim=(name,s)=>`<g class="${name}">${s}</g>`;
const txt=(x,y,t,c,s=22)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-size="${s}" font-weight="600" fill="${c}" text-anchor="middle">${t}</text>`;
const gradient=(id,from,to)=>`<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
const ink=id=>'url(#'+id+')';
const trace='pathLength="1" class="fx-trace"';
const wave='stroke-dasharray="14 12" class="fx-flow"';
const ivory='#fff7db', dark='#122e44';
function backdrop(u,sky,defs){
 return `<defs>${gradient(u+'sky',...sky)}${defs}
 <linearGradient id="${u}fade" x2="0" y2="1">
 <stop stop-color="#051931" stop-opacity="0"/><stop offset="1" stop-color="#051931" stop-opacity=".96"/></linearGradient>
 <pattern id="${u}paper" width="27" height="21" patternUnits="userSpaceOnUse">
 ${line('M3 4h1m9 1h1m8 9h1M3 12h1M9 18h2','#f9e9c6',1.5,'opacity=".21"')}
 ${line('M17 8h2m-12 0h1m7 6h1m8 4h1M3 20h1','#0d364d',1.35,'opacity=".17"')}</pattern></defs>`+
  rect(0,0,640,360,ink(u+'sky'));
}
function roof(base,edge){
 return path('M-20-21Q-20-16-11-16H11Q20-16 20-21Q24-12 39-9Q36-2 29 0H-29Q-38-3-39-9Q-23-12-20-21Z',base)+
  repeat(7,k=>line(`M${-15+k*5} -15L${Math.round((k-3)*8.67)} -4`,edge,1.1,'opacity=".6"'))+
  line('M-38-9Q-34-3-22-4H22Q34-3 38-9M-19-20Q-18-16-11-16H11Q18-16 19-20',edge,2.4);
}
function court(light){
 return path('M-50 0L-37-7H36L50 0V6H-50Z','#d7c5a3')+
  rect(-35,-28,70,28,'#90362a')+
  repeat(5,j=>rect(-31+j*13,-20,10,17,light))+
  repeat(6,j=>rect(-34+j*13,-27,3,27,'#d76b37'))+
  line('M-38-24H38M-40-2H40','#f5c363',2.6)+
  rect(-25,-40,50,16,'#a5452e')+repeat(5,k=>rect(-21+9*k,-40,6,11,light))+
  group('translate(0 -39) scale(.95)',roof('#29505a','#e1b26d'))+
  group('translate(0 -24) scale(1.27 .9)',roof('#345969','#fdcd7b'))+
  rect(-10,-25,20,6,'#204450',.8)+rect(-7,-24,14,3,'#f6b760');
}
function city(i,u,lang){
 const zh=lang==='zh',late=i===2,sun=late?'#fff0b6':'#ffe7a8';
 const windows=late?'#ffbd61':'#75513b';
 const roofColor=late?'#1d384a':'#3b5863';
 const wall=late?'#64535b':'#c89b67';
 const canal='M423 54L433 102L449 154L445 195Q451 220 460 225L488 277L548 339';
 const lane='M350 73L389 95L390 156L355 178L355 254';
 const base=backdrop(u,late?['#192c54','#d88570']:['#77adb6','#fff5d7'],
  gradient(u+'lake',...(late?['#43677a','#1a3b59']:['#98cbbb','#256d8a']))+
  gen(u+'house',path('M-30-3L-17-11H33V13H-30Z',late?'#755361':'#fbdfa4')+
   rect(22,-3,10,16,wall)+rect(-26,-3,47,16,late?'#995948':'#dcaa7c')+
   repeat(4,j=>rect(-23+j*11,0,8,11,windows))+
   line('M-27 12H22M22-5V12','#663a32',2.7)+
   roof(roofColor,late?'#927265':'#7b8d87'))+
  gen(u+'hall',court(windows))+
  gen(u+'tree',line('M0-13V6','#633626',3)+
   path('M-12-12Q-14-20-4-23Q4-36 12-17Q20-2-6-5Q-16-4-12-12Z',late?'#163741':'#41705a')+
   path('M-11-12Q-15-20-5-23Q0-29 4-25L0-17Z',late?'#3a5960':'#94ad67'))+
  gen(u+'boat',path('M-22-6Q0-2 22-6L14 1H-14Z','#69372c')+
   path('M-12-5V-9Q-1-19 10-9V-5Z','#e1a253')+line('M-26 2H23',ivory,1.6))+
  gen(u+'bridge',path('M-29 5Q-4-19 29 5V13H19Q-1-9-18 13H-29Z','#e9c390')+
   line('M-29 4Q0-19 29 4M-29-1V11M29-1V11','#743c2f',2.4))+
  gen(u+'light',dot(0,0,8,'#f7772b','opacity=".35"')+dot(0,0,4,'#ffe066')+line('M0-7V-4M0 4V8','#e8853e',1.5)));
 const homes=(x,y,n,k)=>repeat(n,j=>use(u+'house',x+j*k*69,y+(j%2)*4,k));
 const forest=(x,y,n,k)=>repeat(n,j=>use(u+'tree',x+j*k*16,y+((j*31)%11)-6,k));
 const nightLights=late?anim('ct-light',repeat(7,j=>use(u+'light',371-j*2,120+14*j,.88)+
   use(u+'light',401+(j%3)*6,118+j*14,.82)))+anim('ct-light',
    repeat(4,j=>use(u+'light',239+j*26,137+j*10,.92))):'';
 const buildings=(i>0?anim('ct-build',homes(227,88,6,.4)+homes(246,105,5,.4)+homes(292,127,3,.42)+homes(477,113,4,.47)+homes(489,147,4,.49)):'')+
  homes(252,152,4,.42)+homes(266,174,3,.54)+homes(518,182,3,.57)+homes(503,206,4,.59)+
  homes(534,251,3,.71)+homes(566,286,2,.83)+homes(249,199,3,.59)+
  (late?homes(346,115,1,.54)+homes(340,136,1,.6)+homes(332,158,1,.6)+homes(417,128,1,.4)+homes(416,158,1,.4)+homes(396,189,2,.47)+
    homes(401,216,2,.45)+homes(410,246,2,.5)+homes(176,258,3,.72):'');
 const panel=zh?['北宋后期 · 疏浚河道','1138 年 · 临安宫城','1235 年 · 街市灯火'][i]:['Late 11th century · Canals','1138 · The court','1235 · Market streets'][i];
 const [px,py]=[[440,126],[309,244],[364,176]][i];
 const wire=`M${px} ${py}V277L320 303`;
 return base+dot(508,41,27,sun)+
  line('M0 36H82M86 29H153M268 21H380M328 30H404M463 51H623',ivory,2.5,'opacity=".6"')+
  path('M0 16L28 7L92 33L133 21L210 55L312 39L393 62L469 41L548 60L599 28L640 38V140H0Z',late?'#3f5367':'#6e9791')+
  path('M0 31L58 62L105 50L139 68L199 55L233 73L322 55L409 65L465 75L532 62L612 79L640 53V135H0Z',late?'#233f56':'#4f7b70')+
  path('M0 89Q121 108 220 78L385 56L640 89V360H0Z',late?'#45464d':'#caa77a')+
  path('M0 88Q133 83 196 99L217 176L204 246L102 332H0Z',ink(u+'lake'))+
  repeat(13,k=>line(`M${(k*59)%47} ${111+11*k}h112`,late?'#81a0b2':'#f8e7b6',1.6,'opacity=".65" stroke-dasharray="27 16 3 11"'))+
  line('M53 91L79 164L51 247','#415958',9)+line('M53 91L79 164L51 247','#c8955a',5)+
  repeat(6,k=>use(u+'tree',51+Math.min(k,6-k)*8,97+22*k,.5))+
  anim('ct-boat',use(u+'boat',145,173,.74))+
  line('M228 340L210 237L230 183L209 82L417 62L617 91L642 236',wall,14)+
  line('M228 333L210 230L230 176L209 75L417 55L617 84L642 229',late?'#b88c67':'#f7d4a2',7)+
  forest(228,65,13,.44)+forest(444,69,15,.49)+
  use(u+'hall',222,151,.5)+use(u+'hall',215,221,.54)+
  forest(179,256,9,.69)+
  line(canal,'#654538',40)+line(canal,late?'#be8a56':'#f2d593',34)+
  line(canal,late?'#25576c':'#308595',28)+line(canal,'#89c2c7',3.5,wave)+
  (i>0?line(lane,late?'#de894b':'#f6ce8a',16)+line(lane,ivory,2.8,trace):'')+
  buildings+use(u+'bridge',448,154,.89)+use(u+'bridge',472,247,1.2)+
  group('translate(437 118) rotate(72)',anim('ct-boat',use(u+'boat',0,0,.86)))+
  group('translate(455 208) rotate(68)',anim('ct-boat',use(u+'boat',0,0,.91)))+
  nightLights+
  path('M0 281Q64 204 146 238Q179 202 233 227Q266 183 323 232L435 279L504 360H0Z',late?'#1d3944':'#66794d')+
  forest(3,290,13,1.15)+forest(88,259,7,1)+
  (i>0?anim('ct-build',path('M213 244H354L416 283H189Z','#c19163')+
   use(u+'hall',295,251,.99)+use(u+'hall',244,272,.72)+use(u+'hall',359,276,.72)+use(u+'hall',304,284,1.14)):
   homes(239,250,3,.6)+forest(270,275,7,1.06))+
  forest(114,299,9,1.19)+forest(384,295,7,1.04)+
  rect(0,0,640,360,ink(u+'paper'))+rect(0,247,640,113,ink(u+'fade'))+
  line(wire,dark,5)+line(wire,ivory,2.5,trace)+dot(px,py,15,'#ffc761','opacity=".52" class="fx-pulse"')+
  dot(px,py,8,'#b03e2b','stroke="#fff7d8" stroke-width="3"')+
  anim('fx-rise',txt(320,336,panel,ivory,26));
}

// Locations are intentionally separated for legibility. Nanjing is a title.
// Changing the colour of the plaque leaves the site symbols in place.
function capitals(i,u,lang){
 const zh=lang==='zh',late=i===2;
 const canvas=backdrop(u,['#9ec3be','#f3ddac'],
  gen(u+'gate',rect(-55,-22,110,27,'#644337')+
   path('M-55-21H55V3H11V-7Q0-19-11-7V3H-55Z','#c89665')+
   rect(-60,-22,120,7,'#efc886')+repeat(11,k=>rect(-58+k*11,-27,7,6,'#f7d3a4'))+
   group('translate(0 -27) scale(.76)',court('#563c37'))+
   path('M-9 3V-6Q0-17 9-6V3Z',dark))+
  gen(u+'pine',line('M0 3V-14','#573734',2.4)+path('M0-29L-9-14L-6-15L-13-5L-1-6L13-6L5-16L10-15Z','#3e6860')))+
  dot(503,46,33,'#fff2b2')+
  path('M0 71L64 35L127 62L229 25L332 51L391 82L467 38L530 71L604 27L640 48V352H0Z','#81a39b')+
  path('M0 109L101 70L190 91L314 50L366 83L461 63L503 88L581 59L640 88V360H0Z','#638979')+
  path('M0 84Q56 81 150 116T286 92Q351 68 426 95T640 93V360H0Z','#d7ba79')+
  path('M0 161Q58 129 127 153T264 142Q372 112 445 153T640 109V360H0Z','#a6a66a')+
  path('M0 234Q72 145 202 184T455 188T640 213V360H0Z','#d7c693')+
  path('M276 337L300 302L271 284L281 256L325 241L355 202L390 192L410 218Q439 207 447 164L468 144L462 196L424 252L478 284L640 319V360H276Z','#619ca2')+
  line('M272 282L282 255L323 243L353 204L390 191L410 218Q439 207 447 164L466 145','#f4dfae',4)+
  repeat(6,k=>line(`M303 ${260+k*8}h91`,'#d7ead0',1.5,'stroke-dasharray="17 5 6 16"'))+
  repeat(10,k=>use(u+'pine',43+k*20,121+(k*31)%19,.69+(k%3)/13))+
  repeat(6,k=>use(u+'pine',455+k*25,98+(k*17)%20,.78))+
  repeat(7,k=>use(u+'pine',171+k*14,282+(k*41)%18,.99))+
  repeat(9,k=>use(u+'pine',522+k*16,287+(k*23)%13,1.24))+
  rect(0,0,640,360,ink(u+'paper'))+rect(0,248,640,112,ink(u+'fade'));
 const banner=(x,y,title,highlight=false)=>rect(x-99,y,198,39,highlight?'#a03724':dark,5)+
  txt(x,y+27,title,ivory,25);
 const site=(x,y,modern,title,active=false)=>group(`translate(${x} ${y})`,
   path('M-67 0H67L73 6H-73Z','#634532','opacity=".54"')+
   use(u+'gate',0,0,.89)+rect(-98,5,196,36,'#f9e9c7',4)+txt(0,30,modern,dark,21)+
   anim(active&&i===1?'ct-change':'fx-rise',banner(0,38,title,active)));
 const stamp=(year)=>rect(18,15,105,42,'#fdf3d3',4)+txt(70,45,year,dark,27);
 const strip=(en,cn)=>txt(320,335,zh?cn:en,ivory,26);
 if(late){
  return canvas+rect(18,26,604,258,'#fdf3d9',11)+
   rect(27,35,586,240,'#e8cd96',8)+rect(30,38,580,234,'#f7e5c1',7)+
   group('translate(320 114)',use(u+'gate',0,0,1.04))+
   rect(136,127,368,41,'#a03724',4)+txt(320,156,zh?'南京 · 幽州故地':'Nanjing · Beijing area',ivory,25)+
   txt(164,211,'938',dark,28)+txt(476,211,'1012',dark,28)+
   banner(164,222,zh?'幽都府':'Youdu Fu')+banner(476,222,zh?'析津府':'Xijin Fu')+
   line('M280 242H359M343 232L359 242L343 252','#a03724',4,trace)+
   strip('A new prefecture name','府名的变化');
 }
 return canvas+stamp(i===0?'936':'938')+
  site(310,75,zh?'今林东一带':'Lindong area',i===0?(zh?'皇都':'Huangdu'):(zh?'上京':'Shangjing'))+
  site(526,166,zh?'今辽阳':'Liaoyang',i===0?(zh?'南京':'Nanjing'):(zh?'东京':'Dongjing'),i===0)+
  site(128,187,zh?'今北京一带':'Beijing area',i===0?(zh?'幽州':'Youzhou'):(zh?'南京':'Nanjing'),i===1)+
  strip('Nanjing · Southern Capital','红色匾额 · 南京');
}

export const cityCSS=`
@media(prefers-reduced-motion:no-preference){
 .connected-playing .ct-light{animation:ct-light 1.82s ease-in-out infinite alternate}
 .connected-playing .ct-boat{animation:ct-boat 5.8s ease-in-out alternate infinite}
 .connected-playing .ct-build{animation:ct-build .98s ease-out both}
 .connected-playing .ct-change{animation:ct-change 2.1s ease-in-out both}
}
@keyframes ct-light{from{opacity:.52}to{opacity:1}}
@keyframes ct-boat{from{transform:translate(-7px,0)}to{transform:translate(6px,0)}}
@keyframes ct-build{from{opacity:.12;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes ct-change{0%{transform:translate(398px,-21px)}42%{transform:translate(199px,20px)}100%{transform:translate(0,0)}}
`;

export const cityPlates={
 'china-song-urban-markets':{
  draw:city,
  steps:[
   step('Water before the court','朝廷南迁之前的水路',
    'West Lake lies to the left. In the late 11th century, shallow canals hindered travel. Su Shi called for dredging the Maoshan and Yanqiao channels. The drawing combines the waterways into one schematic corridor.',
    '左侧是西湖。11 世纪末，河道淤浅，出行不便。苏轼主张疏浚茅山河、盐桥河。图中将多条城内水道合并为一条示意水路。'),
   step('Find the palace','找到宫城',
    'In 1138 the Southern Song court settled in Hangzhou, then called Lin’an. Look for the palace on Phoenix Hill in the south. Follow the imperial street north from its gate.',
    '1138 年，南宋朝廷定都临安，也就是今天的杭州。先找城南凤凰山上的宫城，再从宫门沿着御街向北看。'),
   step('Who ran the restaurants?','谁在经营餐馆？',
    'A 1235 observer describes morning markets at the palace gate and migrants from the old capital, Kaifeng, running restaurants that served lamb and rice. The lights suggest evening trade beyond the square. They cannot give us a population count.',
    '1235 年的一份记载描写了宫门前的早市，还提到从旧都开封来临安经营羊饭店的人。图中的灯火表示宫前广场以外的夜市仍在营业，不能用来推算人口。')
  ],
  sources:[
   src('苏轼在杭州','中国矿业大学人文与艺术学院',
    'https://rwxy.cumt.edu.cn/info/1161/6047.htm',
    'A lecture report quotes Su Shi on shallow canals and describes his proposals for two channels. The diagram generalizes routes, water depth and building locations.',
    '讲座纪要引用苏轼对运河干浅的叙述，并介绍他关于两条河道的建议。图中的水路、水深与建筑位置均为示意。'),
   src('West Lake Cultural Landscape of Hangzhou · nomination dossier','UNESCO World Heritage Centre',
    'https://whc.unesco.org/uploads/nominations/1334.pdf#page=194',
    'The dossier dates the capital decision to 1138 and places the western city wall by West Lake. The lake and wall serve as orientation points.',
    '申报文本将定都时间记为 1138 年，并指出临安西城墙紧邻西湖。图中以湖岸和城墙提示方位。'),
   src('浙江城市考古漫谈','中国社会科学网',
    'https://www.cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431396.shtml',
    'The archaeological discussion links the palace district with Phoenix Hill and traces the imperial street from the northern palace gate. The drawing simplifies its bends.',
    '考古论述介绍凤凰山宫城区，并从皇城北门起梳理御街走向。图中简化了街道的转折。'),
   src('The Attractions of the Capital · Hangzhou, 1235','Columbia University · Asia for Educators',
    'https://afe.easia.columbia.edu/ps/china/attractions_song_capital.pdf',
    'The excerpt describes the morning market, food sellers and operators from the former capital. It records an observer’s impression of the city.',
    '节选描述早市、饮食业与来自旧都的经营者，反映作者对城市生活的观察。'),
   src('The Attractions of the Capital · Markets','Chinese Civilization, ed. Patricia Buckley Ebrey · copy at Bucknell University',
    'https://www.digitalmethodschina.blogs.bucknell.edu/files/2017/02/The-Attractions-of-the-Capital.pdf',
    'A longer extract of the same account reports lively evening trading away from the palace square. It supplies context for the lights in this imagined street view.',
    '同一记载的较长节选说明，宫前广场以外的集市入夜后仍很热闹。这是图中描绘市街灯火的依据。')
  ]
 },
 'china-landmark-058':{
  draw:capitals,
  steps:[
   step('Find the Southern Capital','找到当时的南京',
    'In 936 the Khitan gained control of Youzhou in today’s Beijing area. At that point Nanjing, meaning Southern Capital, referred to Liaoyang. Watch the red title as the dates change.',
    '936 年，契丹取得今北京一带的幽州。当时，“南京”这一都城称号指的是辽阳。留意红色匾额怎样随年代变化。'),
   step('Three cities, three titles','三座城，三个京号',
    'In 938 Youzhou became Nanjing, Liaoyang became Dongjing, the Eastern Capital, and Huangdu became Shangjing, the Upper Capital. The sites stay put. The court itself travelled.',
    '938 年，幽州升为南京，原来的南京辽阳改为东京，皇都改为上京。改变的是京号，城址仍在原地。朝廷本身则常在各地巡行。'),
   step('Check the prefecture name','再看府名',
    'The Southern Capital at Youzhou had a second label for its administration. Read Youdu Fu for 938 and Xijin Fu from 1012. The schematic locates titles only. It cannot establish borders or the reach of authority.',
    '幽州升为南京，还有一个表示行政建置的府名。938 年是幽都府，到 1012 年才改称析津府。示意图只标出称号所在之地，不能据此划定疆界或推断实际控制范围。')
  ],
  sources:[
   src('Chih-Jung Huang · Territory, Sovereignty, and Empire/State, pp. 129–130','University of Virginia',
    'https://libraetd.lib.virginia.edu/downloads/h415pb10b?filename=1_Huang_Chih-Jung_2019_SJD.pdf#page=139',
    'Huang distinguishes control in 936 from formal cession in 938 and describes the change in title at Liaoyang and the new Southern Capital. The graphic draws no jurisdiction boundaries.',
    '黄氏区分 936 年取得控制和 938 年正式割让，并说明辽阳京号的变化与新南京的设立。图中未绘辖区边界。'),
   src('巴林左旗历史文化','巴林左旗人民政府',
    'https://www.blzq.gov.cn/zjzq/lswh/202002/t20200229_1915627.html',
    'The local history identifies the site south of Lindong and dates the change from Huangdu to Shangjing to 938. The site had an earlier history as a capital.',
    '地方沿革说明遗址位于今林东镇南，并把皇都改称上京的时间记为 938 年。该地此前已是都城。'),
   src('历史沿革 · 大兴','北京市大兴区人民政府',
    'https://www.bjdx.gov.cn/bjsdxqrmzf/zjdx/2050197/lsyg/595092/index.html',
    'The administrative history places Jibei County under Youdu Fu in 938 and Xijin County under Xijin Fu in 1012. Prefecture names need their own dates.',
    '建置沿革记载 938 年蓟北县隶属幽都府，1012 年析津县隶属析津府。使用府名时需另行核对年代。'),
   src('Lance Pursey · Courting Capitals','British Journal of Chinese Studies, 2023',
    'https://bjocs.site/index.php/bjocs/article/download/152/247',
    'The paper compares urban titles and sites and discusses the itinerant court. A capital title alone cannot tell us where the court stayed.',
    '论文对照京号和城址，讨论朝廷巡行。仅凭都城称号，无法确定朝廷驻跸地点。')
  ]
 }
};
