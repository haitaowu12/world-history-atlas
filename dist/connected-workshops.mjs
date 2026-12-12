// Connected World · original sectional drawings and object studies.
// All coordinates are local to a 640 × 360 canvas. The host supplies a
// distinct, trusted SVG id prefix plus playback, pan and magnification.
const pair=(en,zh)=>({en,zh});
const step=(en,zh,body,translation)=>({label:pair(en,zh),caption:pair(body,translation)});
const cite=(title,publisher,url,evidenceNote,evidenceNoteZh)=>({title,publisher,url,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const path=(d,c,attr='')=>`<path d="${d}" fill="${c}" ${attr}/>`;
const line=(d,c,w=2,attr='')=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${attr}`);
const circle=(x,y,r,c,attr='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`;
const oval=(x,y,a,b,c,attr='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${attr}/>`;
const box=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const group=(t,s,attr='')=>`<g transform="${t}" ${attr}>${s}</g>`;
const pos=(x,y,k=1,rot=0)=>`translate(${x} ${y}) rotate(${rot}) scale(${k})`;
const use=(id,x,y,k=1,a=0)=>`<use href="#${id}" transform="${pos(x,y,k,a)}"/>`;
const url=id=>`url(#${id})`;
const grad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const words=(s,x,y,c='#fff9e9',size=25)=>`<text x="${x}" y="${y}" text-anchor="middle" font-weight="600" font-size="${size}" fill="${c}">${s}</text>`;
const label=(lang,x,y,w,en,zh)=>`<g class="fx-rise">${box(x-w/2,y-30,w,44,'#152c40',22)}${words(lang==='zh'?zh:en,x,y+1)}</g>`;
const trace='class="fx-trace" pathLength="1"';
const dash='class="fx-flow" stroke-dasharray="12 14"';
const base=(u,top,bottom,defs='')=>`<defs>${grad(u+'bg',top,bottom)}
 <pattern id="${u}ink" width="19" height="17" patternUnits="userSpaceOnUse">
 ${line('M1 1h2M12 10h1M5 13h1','#ffeed8',1.6,'opacity=".23"')}
 ${line('M8 7h1M15 3h1M1 10h.5','#1e2944',1.6,'opacity=".17"')}</pattern>
 ${defs}</defs>${box(0,0,640,360,url(u+'bg'))}`;
const texture=u=>box(0,0,640,360,url(u+'ink'));
function pin(lang,x,y,tx,w,en,zh){
 const leader=`M${x} ${y}V270L${tx} 299V307`;
 return line(leader,'#26334a',5)+line(leader,'#fff8df',2.6,trace)+
  circle(x,y,17,'#ffce6d','class="fx-pulse" opacity=".6"')+
  circle(x,y,9,'#b0432b','stroke="#fff8df" stroke-width="3"')+label(lang,tx,330,w,en,zh);
}

export const workshopCSS=`
@media(prefers-reduced-motion:no-preference){
 .connected-playing .cw-wheel {animation:cw-wheel 8s linear infinite;transform-origin:0 0;}
 .connected-playing .cw-winding {animation:cw-winding 1.8s linear infinite;}
 .connected-playing .cw-mask {animation:cw-mask 3.2s ease-in-out both;}
}
@keyframes cw-wheel {to{transform:rotate(360deg)}}
@keyframes cw-winding {to{stroke-dashoffset:-36}}
@keyframes cw-mask {0%{opacity:0}100%{opacity:1}}
`;

// Landscape symbols. Each plate draws its own defs to support isolated export.
function hills(u){
 return base(u,'#75b7c8','#ffe3b0',grad(u+'rock','#de9765','#78384b')+
  grad(u+'water','#65ced3','#20709b')+
  `<g id="${u}house">
   ${path('M0 0V-23L28-40L52-23V1Z','#f8d992')}
   ${path('M52-23L78-29V-5L52 1Z','#a75239')}
   ${path('M-5-23L27-45L54-26L84-30L55-50L25-46Z','#be5935')}
   ${line('M-3-22L27-43L54-24L83-30','#7d3933',3)}
   ${path('M20 0V-12Q20-20 26-20T32-12V0ZM6-16h7v8H6zM39-16h7v8h-7zM61-21h6v10h-6z','#482e31')}
  </g>`)+
  circle(526,74,48,'#ffda90')+circle(526,74,39,'#ffefbf')+
  line('M-2 40H67M31 49H152M275 63H323M378 25H466M449 33H505M530 91H601','#ffeccc',4,'opacity=".65"')+
  path('M0 121L41 83L80 104L178 62L232 82L268 67L341 110L410 56L454 101L478 80L522 112L576 93L640 52V360H0Z','#9d838a')+
  path('M0 121L41 83L33 111L81 105L178 62L139 112L268 67L264 89L341 110L410 56L388 104L422 117L478 80L464 114L576 93L640 52L614 105L640 125V226L0 215Z','#6e627a')+
  path('M0 143L116 110L196 133L313 103L420 132L561 115L640 147V360H0Z','#c08567');
}
function peak(u){
 return path('M-214 8L-149-46L-119-76L-67-112L-22-173L-12-181L7-183L27-155L62-124L85-88L116-72L145-35L198 2Z',url(u+'rock'))+
  path('M-213 7L-151-47L-118-76L-67-112L-21-174L-10-179L-49-85L-111-42L-75-52L-117-6ZM-35-20L1-160L22-107L13-55L6-107Z','#f1b872')+
  path('M-5-182L6-183L26-154L61-123L85-88L116-72L145-35L199 2H73L32-82L64-59L30-114L29-92L2-169L-11-118Z','#783e52')+
  path('M-110-40L-62-81L-76-50L-50-73L-99-9ZM3-41L23-107L34-57L57-31L41-36L76 9H-15Z','#9c4e44')+
  line('M-137-45l39-23m-32 53l43-23m100-104l10 17m14 3l32 40m9 8l38 34','#fbd293',2,'opacity=".55"');
}

function mountain(k,u,lang){
 const road='M114 202L148 169L198 151L163 143L218 119L195 114L225 90';
 return hills(u)+group(pos(236,214),peak(u))+
  path('M0 188L65 196L168 184L292 172L358 177L478 143L640 142V360H0Z','#be7558')+
  line(road,'#643c36',9)+line(road,'#e8aa6b',5)+
  [[152,168],[198,151],[219,119],[226,92]].map(([x,y])=>group(pos(x,y),
   path('M-8 0V-7Q0-21 8-7V0Z','#492b36')+line('M-9 0V-9H9V0','#78422e',2.5))).join('')+
  (k===1?line(road,'#fff8c1',3,dash):'')+
  repeat(10,j=>use(u+'house',315+34*j,182-2*j,.42+.026*(j%3)))+
  repeat(9,j=>use(u+'house',262+46*j,200-1.6*j,.64))+
  path('M0 212L147 187L267 204L518 183L640 190V360H0Z','#d79964')+
  path('M0 224L160 202Q320 223 500 211L640 236V360H0Z','#a04e3c')+
  path('M-2 239Q186 205 381 242L640 250V360H0Z','#633847')+
  path('M0 276L96 219L172 225L240 271L367 253L443 273L509 228L640 251V360H0Z','#805253')+
  line('M57 221L92 241L155 234L222 266L251 285L326 281L375 298M95 240L142 263L154 277L206 265M149 266L160 294L199 317','#994c49',10)+
  line('M57 221L92 241L155 234L222 266L251 285L326 281L375 298M95 240L142 263L154 277L206 265M149 266L160 294L199 317','#fce1ac',2.5,'opacity=".65"')+
  repeat(6,j=>use(u+'house',265+64*j,226+j%2*5,.82))+
  group(pos(410,215),box(-19,-78,41,78,'#ffe1a4')+box(8,-78,16,78,'#c27448')+
   path('M-19-76Q-22-100-3-107Q12-111 16-99L23-76Z','#975235')+
   path('M-19-77Q-21-99-3-107Q7-99 6-76Z','#f0a555')+
   line('M-3-106V-121M-10-115H4','#694334',3)+
   path('M-11-43V-61Q-7-75 0-61V-43ZM11-45V-59Q15-71 19-59V-45Z','#543a3e')+
   line('M-23-76H26M-23-39H26','#e2a262',4))+
  repeat(5,j=>use(u+'house',248+78*j,249+j%2*4,1.05))+
  (k===2?line('M263 252L341 258L474 250L542 256H613','#f8ce82',4,trace):'')+
  texture(u)+pin(lang,...[[236,60,175,195,'Cerro Rico','里科山'],[199,147,211,217,'Mine workings','矿区'],[408,170,466,172,'Potosí','波托西']][k]);
}

function draft(k,u,lang){
 const road='M144 184C246 143 308 192 361 153S411 151 475 125';
 const support=group(pos(129,232,k===2?1:.83),
   oval(0,37,89,12,'#714634')+
   path('M-59 0Q-72-25-46-42Q-28-46-29-54L-41-67L-32-76L-14-65L2-73L14-65L0-51Q44-28 32 4L20 34H-51Z','#f0c387')+
   path('M-36 33Q0 17-10-12L-6-43Q29-41 35-2L25 34Z','#b77b4c')+
   line('M-31-54L5-50M-32-49L7-46','#655039',4)+
   path('M-7-1Q21-21 68-9L56 31Q30 49 2 33Z','#cc7a3f')+
   repeat(6,j=>line(`M${j*11} -4l${9-j*3} 37`,'#f5bd6d',3))+
   repeat(5,j=>line(`M${-6+j*2} ${j*8-3}q37 10 ${72-j*4} 0`,'#844738',3))+
   repeat(13,j=>oval(0+j*5.4,-10-j%4*4,9,6,j%2?'#f2ce7e':'#deb263'))+
   line('M-7-7Q21-1 68-10','#703b31',5),'class="fx-rise"');
 return hills(u)+group(pos(500,133,.59),peak(u))+
  repeat(7,j=>use(u+'house',394+29*j,136+j%2*3,.41))+
  path('M0 141Q128 95 269 134T482 136L640 120V360H0Z','#956445')+
  path('M0 150Q118 126 279 145L358 155L476 129L640 136V360H0Z','#dbab68')+
  line(road,'#915d42',14)+line(road,'#f6cb85',9)+
  (k===1?line(road,'#903e31',4,dash):'')+
  path('M0 179Q173 194 313 178L397 212L536 164L640 177V360H0Z','#8a593c')+
  repeat(3,j=>group(pos(0,j*32),
   path('M187 183Q309 204 461 171T655 162V177Q588 163 467 190T187 198Z',j===2?'#88a267':'#999e5f')+
   line('M187 184Q309 205 461 172T655 163','#e8c177',5)+
   repeat(17,a=>line(`M${221+25*a} ${190-a*.45-12*Math.cos(a*.32+1.45)}l5-7`,'#706142',2))))+
  path('M0 197L182 189L295 235L355 293L407 305L640 246V360H0Z','#956342')+
  path('M0 242L111 189L220 206L242 259L377 360H0Z','#c78a54')+
  repeat(4,j=>use(u+'house',31+52*j,166+j%2*7,.78))+
  use(u+'house',-15,206,1.12)+use(u+'house',73,210,1.11)+use(u+'house',173,221,1.25)+
  repeat(9,j=>group(pos(425+j*26,282-j*3),line('M0 0L-2-20','#c8bb73',3)+path('M-1-9Q-9-22-12-14Q-7-8-1-7Q12-6 13-18Q4-15-1-9Z','#e6b457')))+
  (k===2?support:'')+texture(u)+
  pin(lang,...[[112,181,202,210,'Community','安第斯村社'],[352,158,418,174,'Mita','米塔劳役'],[141,235,182,206,'Provisions','生活补给']][k]);
}

function water(k,u,lang){
 const channel='M133 105H186L279 127L336 135Q364 140 383 159';
 const exit='M385 274L530 274Q565 275 587 288L644 302';
 const mill=group(pos(349,210),
  `<g${k===2?' class="cw-wheel"':''}>
  ${circle(0,0,67,'none','stroke="#50322d" stroke-width="14"')}
  ${repeat(12,j=>group('rotate('+30*j+')',line('M0-4V-64','#62382d',11)+
    line('M-2-4V-64','#daa064',3)+path('M-13-69L-9-81H10L6-64Z','#62362b')+line('M-11-79H9','#f9c17d',4)))}
  ${circle(0,0,66,'none','stroke="#cb8452" stroke-width="8"')}
  ${circle(0,0,64,'none','stroke="#eeb670" stroke-width="2"')}
  ${repeat(12,j=>group('rotate('+30*j+')',circle(0,-68,3,'#342e36')))}
  ${circle(0,0,16,'#7b422e','stroke="#f6bb77" stroke-width="4"')}
  ${circle(0,0,7,'#452b30')}</g>`);
 return hills(u)+
  path('M-1 71L58 95L164 84L205 94L245 176L312 224L456 184L466 146L511 131L642 129V361H-1Z','#d9945a')+
  path('M0 125L107 178L201 147L232 211L334 253L449 231L539 216L640 199V360H0Z',url(u+'rock'))+
  path('M0 198L147 252L199 212L316 263L489 258L565 269L640 265V360H0Z','#76404a')+
  path('M0 101H173L185 164L120 174L48 142L0 135Z',url(u+'water'))+
  line('M0 101H178M39 117H90M120 121H165M100 139H134M70 153H130','#b1efe4',3)+
  path('M144 89H186L223 211L152 208Z','#553546')+
  repeat(6,j=>box(153+j*1.9,90+j*20,31+j*4,17,'#b78c71',2))+
  box(137,83,52,11,'#deb076',2)+
  path('M211 152L232 157L233 233H202ZM297 139V257L275 269V139Z','#613a31')+
  line('M205 198L277 155L219 232M276 152L294 228','#814433',8)+
  group(pos(433,166),
   box(2,0,185,89,'#e8b774')+
   path('M-14 0L12-59L135-61L189-8L198 8Z','#a94f31')+
   path('M12-59H138L197 6L50 1Z','#cc663a')+
   repeat(9,j=>line(`M${16+j*15}-55l${35+j*2} 53`,'#873d32',3))+
   line('M-12 0L197 5','#643528',7)+
   box(10,15,118,79,'#603736')+
   box(143,18,29,34,'#643328')+
   repeat(3,j=>line(`M${149+j*9} 20v31`,'#fab880',3))+
   repeat(4,j=>group(pos(24+j*28,j%2?19:3),box(-4,7,11,46,'#c9935d')+
    box(-8,49,19,21,'#e7b672')+line('M-6 66H9','#41323c',6)))+
   line('M2 95H187','#513344',9))+
  line('M185 101L310 125L334 132','#603932',26)+
  line('M185 97L310 121L334 128','#dc9258',11)+
  line('M348 210H538','#4c3430',17)+line('M351 207H534','#ad6740',4)+mill+
  line(channel,'#338daa',14)+line(channel,'#78d4db',7)+
  line('M385 149Q468 205 413 266L442 270','#6dd1ce',10)+
  line('M398 159Q451 218 409 253','#eff7d1',3,dash)+
  line(exit,'#309bb3',15)+line(exit,'#7bd2dc',7)+
  (k===0?line('M6 108H123','#fff9db',3,dash):line(channel,'#fff9db',3,dash))+
  (k===2?line(exit,'#fff9db',3,dash):'')+texture(u)+
  pin(lang,...[[81,124,154,191,'Reservoir','蓄水库'],[263,124,215,220,'Watercourse','引水渠'],[347,210,423,211,'Mill wheel','水轮']][k]);
}

function balance(){
 const pan=(x,content)=>group(pos(x,0),
  line('M-82 203L0 75L83 203M0 75V207','#ffc278',2.7)+
  content+path('M-86 201Q-64 256 0 255Q64 256 86 201Z','#8d542c')+
  path('M-83 205Q-35 266 49 234L82 204Z','#dfa65f')+
  line('M-88 202Q0 217 88 202','#fed891',6)+line('M-65 210Q0 227 65 210','#efbe6b',2));
 return path('M256 283L279 267H361L384 283V292H256Z','#8c522f')+
  line('M266 281H374M287 269H353','#f5c273',5)+
  box(310,45,20,222,'#a16939')+box(314,45,5,222,'#f1c576')+
  path('M122 74L190 67L307 60L320 40L334 60L448 67L518 74V79H122Z','#df9a54')+
  line('M128 74H510','#ffe0a8',3)+line('M320 66V127','#f5bf73',3)+
  circle(320,70,14,'#925328','stroke="#ffdd9c" stroke-width="4"')+circle(320,70,4,'#ffe2a5')+
  circle(320,33,10,'#eba15c')+
  pan(133,group('translate(0 191) rotate(-5)',oval(1,9,50,9,'#827d7e')+oval(-1,3,52,10,'#b9b8b5')+oval(-2,0,50,9,'#dcdac6')+oval(0,0,41,6,'none','stroke="#877f70" stroke-width="2"')))+
  pan(507,path('M-41 202L-26 163L-9 158L-8 147H8L9 158L26 163L41 202Z','#bf8143')+
   line('M-39 199H37M-24 165H24M-15 145H15','#f6d48e',5)+path('M-33 197L-22 167H-7L-13 197Z','#fcd58e'));
}

function mint(k,u,lang){
 const coin='M-68-116L-18-131L34-124L90-119L113-79L132-11L117 58L81 98L33 126L-32 122L-74 99L-112 67L-125 12L-113-59Z';
 const face=group(pos(310,159,.99,-8),
  line(coin,'#101f2b',16)+line(coin,'#786f67',11)+path(coin,url(u+'metal'))+
  circle(0,0,104,'none','stroke="#686a6c" stroke-dasharray="2 8" stroke-linecap="round" stroke-width="5"')+
  circle(0,0,96,'none','stroke="#f4ecdc" stroke-width="4"')+
  line('M-67 2H70M0-68V71','#565b65',19)+line('M-67 1H69M-1-68V70','#bcbdba',12)+
  line('M-77 23Q-94-22-58-46Q-27-80 13-82Q59-76 80-24Q92 13 65 49Q44 82-11 83Q-58 78-77 23Z','#6b6a69',3)+
  repeat(4,j=>group('rotate('+j*90+')',circle(34,35,12,'#98968f','stroke="#f0e8d8" stroke-width="3"')+
   line('M27 36H41M34 29V42','#6b6b69',3)))+
  line('M-65-106l45-14M40-113l46 6M111-31l7 42M93 69l-17 13M52 103l-25 9M-36 107l-35-17M-97 62l-13-50','#85827f',5));
 const baseArt=base(u,'#315451','#102938',grad(u+'metal','#e9e8db','#9d9da1'))+
  repeat(13,j=>line(`M0 ${16+j*28}H640M${j*52} 0V360`,'#e1ce9d',1,'opacity=".1"'));
 if(!k)return baseArt+balance()+texture(u)+label(lang,320,329,194,'26.89 g','26.89 克');
 if(k===1)return baseArt+face+texture(u)+
  line('M179 73V252M446 74V252M181 239H444','#ffce73',3,trace)+
  path('M182 239l14-8v16ZM444 239l-14-8v16Z','#ffce73')+
  label(lang,312,329,239,'35.4 mm','35.4 毫米');
 return baseArt+
  line('M152 164H493','#efc071',4,dash)+
  group(pos(170,156,.92),path(coin,url(u+'metal'))+
   circle(0,0,103,'none','stroke="#666568" stroke-dasharray="3 9" stroke-width="5"')+
   words('1659',0,-42,'#414349',30)+words('E',2,58,'#fcf2df',110)+words('E',-2,54,'#414752',110))+
  circle(463,154,107,'#25373b','stroke="#e3b871" stroke-width="7"')+
  circle(463,154,94,'none','stroke="#c48d53" stroke-width="2"')+
  words('E',463,189,'#fce8bb',105)+texture(u)+
  label(lang,320,329,384,'1659  ·  Assayer’s mark','1659 年 · 验银师标记');
}

// Cotton botany and spinning. The enlargements separate a seed, a strand
// and finished yarn so that each can be examined without motion.
function study(u){
 return base(u,'#144058','#0e253c',
  grad(u+'cotton','#fffbe8','#e3cdae')+
  grad(u+'vein','#94aa67','#397464')+
  `<g id="${u}tuft">
  ${path('M-39 6Q-55-14-40-34Q-32-45-18-43Q-1-57 20-45Q45-42 44-13Q58 5 38 23Q25 49 1 40Q-19 49-37 31Q-48 23-39 6Z',url(u+'cotton'))}
  ${path('M-39 7Q-42-19-25-25Q-15-46 6-37Q31-36 29-16Q50 4 30 17Q24 36 8 31Q-19 39-23 19Q-32 27-39 7Z','#fffbe9')}
  ${line('M-32-9Q-23-28-13-22M11-28Q31-19 19 0M-22 13Q-9 30-1 19','#e4d4b5',2)}
  </g>
  <g id="${u}leaf">
  ${path('M0 0Q-62-3-78-57Q-48-44-29-52Q-24-67-15-111Q-4-98 17-57Q34-54 70-72Q61-42 50-23Q30-4 0 0Z',url(u+'vein'))}
  ${line('M0 0L-14-94M-1-5L-65-49M0 0L59-62M-8-46L3-69M-4-37L-18-57M22-25L39-28M-22-20L-30-41','#d8c985',2,'opacity=".75"')}</g>`)+
  repeat(7,j=>circle(449,159,60+j*31,'none','stroke="#d6bb82" stroke-width="1.2" opacity=".2"'));
}
const halo=(x,y,r)=>circle(x,y,r,'#365968','stroke="#f8dea0" stroke-width="4"')+
 circle(x,y,r-8,'none','stroke="#c2b285" stroke-width="1.4"');
const seed=(x,y,k=1,a=0)=>group(pos(x,y,k,a),path('M-31 2Q-37-20-10-23Q14-25 37-1Q6 28-19 19Q-29 17-31 2Z','#74412f')+
 path('M-31 2Q-31-20-9-22Q11-22 31-3Q0-17-22 8Z','#cf8955')+
 line('M-23-7Q-16-16-7-15','#ffd691',3));
const strands=(n,x,y,len,shift,gap)=>repeat(n,j=>line(`M${x} ${y+j*gap}q${len*.25} ${-18+Math.sin(j*6.8)*14} ${len*.47} ${6*Math.cos(j*3)}t${len*.53} ${shift+15*Math.cos(j*5)}`,
 j%3===0?'#ebd1a3':'#fffbe7',j%2?2:3,'opacity=".82"'));
function fibre(k,u,lang){
 const plant=line('M0 360Q159 266 142 139M128 224Q72 217 62 172M133 208Q140 247 243 239','#a8834f',11)+
  line('M0 356Q151 260 138 134','#efd08b',3)+
  use(u+'leaf',121,221,.94,-65)+use(u+'leaf',144,230,.95,65)+
  path('M144 211Q121 144 34 120Q56 202 144 211Z','#a35e3c')+
  use(u+'tuft',86,125,1.08,-32)+use(u+'tuft',128,86,1.28)+
  use(u+'tuft',196,100,1.19,43)+use(u+'tuft',168,149,1.1,-32)+
  path('M131 208Q138 149 107 108Q121 171 51 174Q86 172 107 211L142 230Q146 204 189 201Q232 194 248 124Q208 194 159 183L120 151Z','#935234')+
  line('M130 207L110 138M143 207Q179 195 200 193T234 156M123 207L68 176','#e2aa68',4);
 const detail=[
  use(u+'tuft',415,127,1.36)+use(u+'tuft',497,139,1.34)+
   use(u+'tuft',450,203,1.52)+seed(421,132,.65,22)+seed(476,169,.63,-58)+seed(431,206,.57,147),
  strands(22,395,133,118,-30,3)+seed(406,167,.96,-20)+line('M432 159Q503 121 540 150','#f9cd70',3,trace),
  strands(23,375,109,147,4,2.7)+seed(418,218,.64,-21)+seed(475,224,.56,158)+line('M377 192H509','#e9cb8a',2,trace)
 ][k];
 return study(u)+plant+
  line('M186 124L340 80M180 136L337 235','#f7d7a2',1.8,'stroke-dasharray="4 7"')+
  halo(448,159,125)+group('translate(0 0)',detail,'class="fx-rise"')+texture(u)+
  label(lang,431,331,302,['The open boll','Fibres on a seed','Fibre and seed'][k],['裂开的棉铃','棉籽表面的纤维','棉纤维与棉籽'][k]);
}

function thread(k,u,lang){
 const bundle=group(pos(102,79,1,-5),use(u+'tuft',0,0,.99)+use(u+'tuft',48,4,.88)+
  use(u+'tuft',92,6,.66)+strands(12,93,-8,117,4,2.4));
 const twist=repeat(5,j=>line(`M182 ${76+8*j}Q241 ${93+j*5} 280 86T360 ${75+j*2}L386 78`,'#fee9be',2.4));
 const spindle=
  path('M414 73H426L424 296L420 312L416 296Z','#cd995d')+
  line('M417 286V86Q417 65 425 62Q435 58 433 69Q432 75 423 77','#f6d693',3)+
  oval(420,251,86,20,'#622f24')+oval(420,243,86,22,'#cf7d44')+
  oval(420,240,72,16,'#96503c')+oval(420,240,53,13,'#dc9963')+
  oval(420,245,79,23,'none','stroke="#ffe6ac" class="cw-winding" stroke-width="4" stroke-dasharray="8 10"')+
  oval(420,235,20,7,'#653d36')+
  (k===2?path('M390 212Q392 144 414 109L425 109Q444 141 451 211L444 227H397Z',url(u+'cotton'))+
   repeat(19,j=>line(`M${389+Math.pow((18-j)/18,1.33)*23} ${112+j*6}q${11+j} 11 ${15+j*2.5} 1`,'#e7c99c',3)):'')+
  line('M425 69Q427 56 423 52L405 40','#ffecd1',4);
 const under=k===0?line('M220 81Q325 115 416 73','#ffeecc',5):
  twist+line('M250 86Q308 87 354 80L419 71','#ffedc5',8)+line('M250 85Q308 86 354 79L419 70','#c78f60',6,'stroke-dasharray="1 8" style="stroke-linecap:butt" class="cw-winding"');
 const inset=halo(187,211,88)+
  group(pos(187,211,.93,-21),
   k===0?strands(18,-65,-23,126,0,3):
   k===1?repeat(4,j=>line(`M-75 ${-20+j*12}q17 41 41 0t41 0t41 0t29 0`,
     j%2?'#f6ce90':'#fff3cd',6,'class="cw-mask"')):
   line('M-70 0H70','#ffeabc',28)+line('M-70 0H70','#c88c5c',24,'stroke-dasharray="2 10" style="stroke-linecap:butt" class="cw-winding"'));
 return study(u)+under+bundle+spindle+
  (k>0?line('M322 191C288 241 294 280 422 280Q546 280 527 213','#edb559',4,trace)+path('M517 221L524 199L540 213Z','#edb559'):'')+
  inset+texture(u)+label(lang,242,332,316,['Draw out fibres','Add twist','Wind the yarn'][k],['牵伸棉纤维','加捻','卷绕成纱'][k]);
}

// The active pass alternates its visible over/under crossings. Separate
// short threads form a motif in stage 3, rather than dye on a finished surface.
function loom(k,u,lang){
 const weft=(j,active=false)=>{
  const y=267-j*14;
  return line(`M77 ${y}H562`,active?'#fd9f63':'#e2d6b8',active?11:7,active?trace:'')+
   repeat(13,i=>line(`M${92+i*36+j%2*18} ${y-5}v10`,'#fcf2d7',7));
 };
 const motif=(x,y,r)=>group(pos(x,y,r),repeat(7,j=>{
  const width=12*(4-Math.abs(3-j));
  return line(`M${-width} ${j*7}h${2*width}`,j===3?'#c23f27':'#c55931',5,trace)+
   repeat(3-Math.abs(3-j),i=>line(`M${-width+23+i*24} ${j*7-2}v5`,'#f1d4ae',3));
 }));
 const beams=repeat(2,j=>group(pos(j?578:20,0),
  box(0,-20,42,396,'#804029',7)+box(4,-10,28,387,'#b7643e',6)+
  line('M11 2V114M23 133V266M17 240V342','#eeae70',3)+
  repeat(4,i=>circle(20,39+i*87,6,'#492f2b','stroke="#db9b5f" stroke-width="3"'))));
 const shuttle=group(pos(437,117,.98,-3),path('M-113 0Q-77-35-35-30H30Q73-32 111 0Q77 24 36 25H-38Q-87 23-113 0Z','#c57a48','stroke="#753c2c" stroke-width="4"')+
  box(-74,-15,144,26,'#633a2c',12)+line('M-80-4H78','#d18d59',5)+
  box(-44,-14,73,23,'#f4c381',7)+repeat(8,j=>line(`M${-39+j*9}-11l3 18`,'#c46839',4)));
 return base(u,'#152d41','#36787c',grad(u+'beam','#e5a16b','#6b382f'))+beams+
  box(4,21,632,38,url(u+'beam'),12)+box(4,274,632,40,url(u+'beam'),12)+
  repeat(26,i=>line(`M${92+i*18} 33V301`,k===0&&i%2===0?'#ffc15b':'#fff0d8',k===0&&i%2===0?8:6,k===0&&i%2===0?trace:''))+
  repeat(k===2?13:9,j=>weft(j,k===1&&j===8))+
  (k===1?line('M561 155Q590 131 529 116','#fc9156',6,trace)+shuttle:'')+
  (k===2?motif(169,156,1.3)+motif(320,119,1.45)+motif(470,156,1.3)+motif(320,203,1.08):'')+
  texture(u)+label(lang,320,333,345,['Warp  ·  lengthwise','Weft  ·  across','Extra weft  ·  pattern'][k],['经线 · 纵向','纬线 · 横向','补纬 · 织出花纹'][k]);
}

// Freehand Coromandel-inspired design. The view switches between colour
// separations on a single teaching swatch, not a fixed workshop recipe.
function pattern(k,u,lang){
 const cream='#ffedce',red='#b74230',ink='#673437',blue='#1d496a';
 const petal=k?red:cream,leaf=k===2?blue:cream;
 const flower=(x,y,size,n=8)=>group(pos(x,y,size),
  repeat(n,j=>group('rotate('+j*360/n+')',
   path('M0-7Q-23-17-16-33L-12-40L-7-39L0-51L6-39L13-42L17-32Q16-12 0-7Z',petal,`stroke="${ink}" stroke-width="2"`)+
   line('M0-11Q-9-16 0-34Q8-21 0-11',k?cream:ink,3)+circle(0,-37,2,cream)))+
  circle(0,0,15,leaf,`stroke="${ink}" stroke-width="3"`)+circle(0,0,7,cream)+circle(0,0,3,red));
 const bud=(x,y,a,k)=>group(pos(x,y,k,a),
   path('M0 0Q-34-14-25-56Q-4-49 4-77Q8-53 24-61Q34-12 0 0Z',leaf,`stroke="${ink}" stroke-width="2.5"`)+
   line('M0-3L2-60M0-12l-13-20M1-19L14-41M1-30L-12-43',leaf===cream?ink:cream,3));
 const hem=(y)=>box(0,y-19,640,38,petal)+
  line(`M0 ${y-21}H640M0 ${y+21}H640`,ink,3)+
  repeat(17,j=>group(pos(20+j*38,y,.9),
   path('M-15 0L0-14L15 0L0 14Z',cream)+circle(0,0,7,leaf,`stroke="${ink}" stroke-width="2"`)+circle(0,0,3,petal)));
 const branch='M32 265Q173 248 186 191T247 66M32 265Q133 174 107 99M168 224Q274 236 306 157M221 215Q319 276 398 225T497 143';
 return base(u,'#ffeeca','#e3bf90',
  `<pattern id="${u}linen" width="7" height="7" patternUnits="userSpaceOnUse">${line('M2 0V7M0 4H7','#7f4335',1,'opacity=".15"')}</pattern>`)+
  hem(26)+hem(285)+line(branch,ink,9)+line(branch,leaf,4,trace)+
  bud(74,218,-39,1.06)+bud(120,238,64,.87)+bud(170,214,-37,.81)+bud(184,180,32,.86)+
  bud(340,250,37,.77)+bud(360,232,-16,.99)+
  flower(110,103,1.01)+flower(264,99,.92)+flower(306,167,.67)+flower(28,99,.39,6)+
  circle(498,151,111,'#523f33')+circle(498,151,105,cream)+
  circle(498,151,98,leaf,`stroke="${ink}" stroke-width="1.5"`)+
  flower(498,151,1.9)+
  (k===2?line('M471 121l9 5l-7 12l11 6l-5 18l11 6M473 136l-15 5l-4-6',blue,2.2,trace):'')+
  box(0,0,640,306,url(u+'linen'))+
  label(lang,320,334,331,['Draw the pattern','Where red takes hold','Reserve the white'][k],['勾出纹样','红色在哪里留下？','防染留白'][k]);
}

const heritage=cite('City of Potosí','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/420/',
 'The listing links Cerro Rico with a town, mint, workers’ neighbourhoods, artificial lakes, aqueducts and mills.',
 '世界遗产条目把里科山与城镇、铸币厂、矿工街区、人工湖、引水道及水磨联系在一起。');
const hydraulics=cite('Proactive mining system in Potosí silver mines · Figures 3–5',
 'Shoji Anezaki and Emako Miyoshi · Osaka Human Sciences, 2016',
 'https://ir.library.osaka-u.ac.jp/repo/ouka/all/56912/ohs_02_171.pdf#page=9',
 'The authors interpret historical views of the dams, La Ribera and successive water wheels driving crushing mills. The drawing compresses the distances.',
 '研究者从历史图像解读水坝、里韦拉水道和逐级带动碎矿机的水轮。图解缩短了各处之间的距离。');
const khadi=cite('Khadi · Ginning, spinning and the takli','Central Board of Secondary Education, India',
 'https://cbseacademic.nic.in/web_material/Curriculum24/publication/Khadi6.pdf#page=25',
 'This modern teaching guide illustrates how fibre is separated from seeds, drawn out, twisted and wound on a hand spindle. It supplies a working principle, not a date for the technique.',
 '这份现代教材图解棉纤维与籽的分离、牵伸、加捻和手纺锤卷绕。它说明的是原理，不能据此确定这门手艺的起源年代。');

export const workshopPlates={
 'silver-mountain':{
  draw:mountain,
  steps:[
   step('Start above the town','从城镇上方看起',
    'Find the peak of Cerro Rico. Silver ore in this mountain helped draw a city to this high part of the Andes.',
    '先找到里科山的山顶。山中蕴藏的银矿，促使人们在安第斯高地建起一座城市。'),
   step('Trace the slope','沿山坡寻找矿口',
    'Look for the dark openings. They stand for mine workings. The path links them in this drawing, but the position of each entrance is illustrative.',
    '坡上的深色洞口代表矿区。图中的小路把矿口连起来，各个入口的位置只作示意。'),
   step('Look downhill','沿坡往下看',
    'Below the mines, Potosí had a mint and neighbourhoods where drafted workers lived. Which parts of that economy disappear if you look only at the mountain?',
    '矿区下方的波托西城里有铸币厂，也有被征调的工人居住的街区。若眼里只有山，还会漏掉哪些人与事？')
  ],sources:[heritage,hydraulics]
 },
 'silver-draft':{
  draw:draft,
  steps:[
   step('Who had to go?','谁必须离乡？',
    'Colonial authorities required Andean communities to supply workers for Potosí. Start in the village, where that obligation fell.',
    '殖民当局要求安第斯地区的村社为波托西提供劳工。先从承担征调义务的村庄看起。'),
   step('A compulsory turn','轮到谁服劳役？',
    'Under the colonial mita, men were called up in turns. Trace the obligation from a community to the mines. The line represents a relationship, not a recorded road.',
    '在殖民时期的米塔制度下，男子被轮流征调。沿线追踪从村社到矿区的劳役关系。这条线仅作示意，实际道路另需考证。'),
   step('Who carried the cost?','谁承担了代价？',
    'Communities helped sustain the workers. The basket stands for support from home. What would a record of wages alone leave out?',
    '村社分担了供养劳工的成本。篮子象征来自家乡的补给。只看工钱记录，会遗漏什么？')
  ],
  sources:[cite('La mita colonial','Carmen Medeiros and Radek Sánchez Patzy · University of Pennsylvania',
   'https://dia.upenn.edu/es/content/TL005Mita/',
   'The account describes the compulsory rotation, its colonial reorganisation in the 1570s and the costs borne by Indigenous communities.',
   '文中讲述了强制轮役制度、殖民当局在 1570 年代的改组，以及原住民村社承担的成本。'),heritage]
 },
 'silver-water':{
  draw:water,
  steps:[
   step('Store water above the city','在城市上方蓄水',
    'Dams in the mountains held back water. One reservoir stands here for a larger group of connected lakes.',
    '山中的水坝拦蓄水流。这里用一座水库代表相互连通的湖群。'),
   step('Use the fall','利用高差',
    'The Ribera waterway served mills downstream. Follow the blue line. Where does the water lose height?',
    '里韦拉水道为下游的工场供水。沿蓝线看，水流在哪里下降？'),
   step('One stream, several mills','一股水带动几座工场',
    'A turning wheel powered machinery that crushed ore. Water leaving one mill could drive another farther downhill. The section shows the principle with a single wheel.',
    '转动的水轮为碎矿机提供动力。流出一座工场的水还能带动下游的另一座。剖面图用一个水轮展示这个原理。')
  ],sources:[hydraulics,heritage]
 },
 'silver-mint':{
  draw:mint,
  steps:[
   step('Weigh a piece of eight','称一枚八里亚尔银币',
    'A Madrid catalogue gives 26.89 grams for one Potosí coin worth eight reales. This is the recorded weight of one surviving piece.',
    '马德里一份藏品图录记载，一枚波托西铸造的八里亚尔银币重 26.89 克。这是这件存世银币的实测重量。'),
   step('What can a measurement tell us?','尺寸能说明什么？',
    'The same entry gives 35.4 mm across and a broad date of about 1574–1650. An exact size can sit beside an uncertain year. The drawing simplifies the coin.',
    '同一条目录记载直径为 35.4 毫米，年代则约为 1574 至 1650 年。即便尺寸确切，铸造年份也可能难以确定。图为简化示意。'),
   step('Switch to another coin','换一枚银币',
    'A different entry identifies the assayer Antonio de Ergueta by the letter E on a one-real coin of 1659. That mark belongs to the later example. Can it identify the earlier coin’s assayer?',
    '在另一条记录中，1659 年一枚一里亚尔银币上的字母 E 指向验银师安东尼奥·德·埃尔格塔。这一标记属于后面的例子。它能确定前一枚银币的验银师吗？')
  ],
  sources:[cite('Expositor 1 · items 2 and 5','Universidad Complutense de Madrid',
   'https://www.ucm.es/poderosocaballeroesdondinero/file/expositor-1-en-vitrina?ver=#page=1',
   'No. 2 gives the denomination, mint, mass, module and date range. No. 5 separately gives the 1659 date and assayer E. Letters are enlarged for comparison and their position is schematic.',
   '第 2 号列有面额、铸造地、重量、直径和年代范围。第 5 号另列 1659 年与验银师标记 E。图中的字母经放大，位置为示意。'),
   cite('The Potosi Mint · historical coin plates','Central Reserve Bank of Peru, Annual Report 2009',
    'https://www.bcrp.gob.pe/eng-docs/Publications/Annual-Reports/2009/Annual-Report-BCRP-2009.pdf#page=6',
    'The illustrated coins show irregular blanks, cross and shield types, and the practice of using initials for assayers.',
    '银币图版展示了不规则的币坯、十字与盾徽图案，以及用姓名首字母标记验银师的做法。')]
 },
 'cotton-fibre':{
  draw:fibre,
  steps:[
   step('Look inside a boll','看看棉铃里面',
    'When the boll opens, tufts of cotton show through the dry shell. Enlarge the drawing to find the seeds inside.',
    '棉铃裂开，成团的棉絮从干壳里露出来。放大图解，在棉絮里找找棉籽。'),
   step('Follow a single fibre','追踪一根纤维',
    'A cotton fibre grows from the surface of a seed. The strands in the circle are enlarged so you can see where they begin.',
    '棉纤维从种子表面生长出来。圆圈中放大了纤维，可以看清它们从哪里长出。'),
   step('Separate seed from lint','分开棉籽和皮棉',
    'Ginning separates fibres from seeds. Compare the two groups. What still has to happen before these short fibres can make a continuous thread?',
    '轧棉把棉纤维和棉籽分开。比较一下两边的变化。这些短纤维还要经过哪道工序，才能连成一根长纱？')
  ],
  sources:[cite('How to Think About Cotton · Fibre quality','Alabama Cooperative Extension System',
   'https://www.aces.edu/wp-content/uploads/2020/08/ANR-2637-HowToThinkCotton_FiberQuality_052022L-G.pdf#page=2',
   'The diagrams and photographs show where fibres grow on seeds inside a boll. The enlarged study illustrates cotton anatomy without identifying a historical cultivar.',
   '图文展示了棉铃内纤维从棉籽表面长出的位置。放大图说明植物结构，未指定某一历史品种。'),khadi]
 },
 'cotton-thread':{
  draw:thread,
  steps:[
   step('Start with a loose bundle','从一束松散的棉纤维开始',
    'A spinner draws fibres out of a loose roll of cotton. Look at the thin end where a few fibres overlap.',
    '纺纱者从松软的棉条里牵出纤维。看看逐渐变细的一端，几根纤维在那里交叠。'),
   step('Let the spindle turn','让纺锤转起来',
    'A hand spindle called a takli adds twist. The overlapping fibres wind around one another and begin to hold together.',
    '一种叫塔克利的手纺锤转动时给纤维加捻。相互交叠的纤维缠绕起来，靠在一起形成纱线。'),
   step('Wind on the yarn','把纱线绕上锤杆',
    'Find the yarn wrapped around the shaft above the disc. The spinner can draw out more fibre and repeat the movement.',
    '看看圆盘上方，纱线已经缠上锤杆。纺纱者可以继续牵出纤维，重复这一动作。')
  ],sources:[khadi]
 },
 'cotton-loom':{
  draw:loom,
  steps:[
   step('Find the warp','找到经线',
    'Look along the long threads stretched on the loom. The drawing separates them so you can trace where other threads cross.',
    '顺着织机上绷紧的长线看。这些经线在图里拉开了间距，方便追踪其他线在哪里与它们交叉。'),
   step('Pass the shuttle','投梭过经',
    'A shuttle carries a weft thread across the warp. Follow the highlighted pass as it goes over and under the lengthwise threads.',
    '梭子带着纬线横穿经线。沿着醒目的这一行看，纬线如何与纵向经线上下交错。'),
   step('Weave a motif','织出花纹',
    'In Dhaka’s jamdani weaving, short extra weft threads form motifs as the cloth grows. Find where the red ends and the ground weave continues.',
    '在达卡的贾姆达尼织造中，短段的补纬线随着织物的延伸形成花纹。找找红线在哪里停下，而底布的经纬还在继续。')
  ],
  sources:[cite('Living Traditions · Jamdani, pp. 353–354','Asiatic Society of Bangladesh · UNESCO archive',
   'https://ich.unesco.org/doc/src/18731-EN.pdf?v=1357808770#page=7',
   'The discussion distinguishes shuttle passes from the placement of short extra threads where a pattern is wanted. The colours and diamond shapes isolate those functions.',
   '文中区分了通梭织底与用短线局部补纬起花。图中用颜色和菱形纹样标示两种作用。')]
 },
 'cotton-pattern':{
  draw:pattern,
  steps:[
   step('See the outline','看清轮廓',
    'Follow one stem into the flower. This invented motif separates parts of a Coromandel painted cotton design. The views compare colours, without prescribing a dyeing sequence.',
    '顺着枝茎看向花朵。这幅为图解设计的纹样借鉴科罗曼德尔海岸的彩绘棉布。各幅图用来比较颜色，染制顺序因工艺而异。'),
   step('Find the red','找出红色',
    'Painters could mark selected areas with a mordant to help dye bind to the cotton. Where does the red stop at a petal’s edge?',
    '画工可以在选定区域涂上媒染剂，帮助染料附着在棉纤维上。看看花瓣边缘的红色在哪里收住。'),
   step('Look for a hairline','寻找细如发丝的线',
    'Wax could keep indigo away from pale areas. A museum researcher spotted fine blue traces where dye seeped through. Find a similar trace in the enlarged flower.',
    '蜡能让浅色区域避开靛蓝染料。博物馆研究人员注意到，染料渗过蜡层时留下了细细的蓝线。在放大的花朵里找一条类似的痕迹。')
  ],
  sources:[cite('Painting with Dyes in Early Modern South Asia','The Metropolitan Museum of Art',
   'https://www.metmuseum.org/perspectives/painting-with-dyes-early-modern-south-asia',
   'The author describes painted cottons from the Coromandel Coast and fine blue lines visible under magnification where indigo penetrated wax.',
   '作者介绍了科罗曼德尔海岸彩绘棉布，并描述了放大观察时可见的蓝色细线，来自渗入蜡层的靛蓝。'),
   cite('Petticoat panel · 1992.82','The Metropolitan Museum of Art',
    'https://www.metmuseum.org/art/collection/search/229993',
    'This Coromandel panel is an example of repeated painting with mordants and resist dyeing for different colours.',
    '这块科罗曼德尔海岸的裙片展示了反复描绘媒染剂和防染以形成不同颜色的做法。')]
 }
};
