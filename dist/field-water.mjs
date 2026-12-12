// Original editorial diagrams. Each frame stands alone without animation.
// The reader supplies a per-SVG uid and turns on motion only during playback.
const b=(en,zh)=>({en,zh});
const source=(publisher,title,url,evidenceNote,evidenceNoteZh)=>({publisher,title,url,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const stage=(en,zh,body,translation)=>({title:b(en,zh),text:b(body,translation)});
const many=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const p=(d,fill,extra='')=>`<path d="${d}" fill="${fill}" ${extra}/>`;
const line=(d,stroke,width,extra='')=>p(d,'none',`stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}`);
const group=(transform,shapes,extra='')=>`<g transform="${transform}" ${extra}>${shapes}</g>`;
const dot=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const gradient=(id,a,z)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${z}"/></linearGradient>`;
const fill=id=>'url(#'+id+')';
const use=(id,x,y,k=1,rotation=0)=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${rotation}) scale(${k})"/>`;
const backdrop=(u,sky,definitions)=>`<defs>
 ${gradient(u+'sky',...sky)}
 <linearGradient id="${u}shade" x1="0" y1="0" x2="0" y2="1">
 <stop stop-color="#102839" stop-opacity="0"/><stop offset="1" stop-color="#102839" stop-opacity=".94"/></linearGradient>
 <pattern id="${u}grain" width="21" height="17" patternUnits="userSpaceOnUse">
 ${line('M1 3h1m6 1h.5m5 7h2M6 12h1m12 3h.5','#fff9d9',1,'opacity=".32"')}
 ${line('M2 8h2m8-6h.7M10 15h1m6-9h1','#1c3543',1,'opacity=".28"')}</pattern>
 ${definitions}
 </defs><rect width="640" height="360" fill="${fill(u+'sky')}"/>`;
const flow=(d,width=3)=>line(d,'#fffce1',width,'class="fx-flow" stroke-dasharray="10 13"');
function caption(u,lang,[x,y,tx,en,zh]){
 const wire=`M${x} ${y} L${x} 273 L${tx} 300 V307`;
 return `<rect width="640" height="360" fill="${fill(u+'grain')}" opacity=".48"/>
 <rect y="242" width="640" height="118" fill="${fill(u+'shade')}"/>
 ${line(wire,'#153045',5,'opacity=".55"')}${line(wire,'#fff5d5',2,'pathLength="1" class="fx-trace"')}
 ${dot(x,y,16,'#ffcf73','opacity=".42" class="fx-pulse"')}${dot(x,y,9,'#a94222','stroke="#fffcdd" stroke-width="3"')}
 <text x="${tx}" y="337" text-anchor="middle" style="font:600 25px var(--sans, sans-serif);fill:#fff9e8;letter-spacing:.01em" class="fx-rise">${lang==='zh'?zh:en}</text>`;
}

// The shaft tops follow the surface. Their feet meet the same shallow gallery.
// Steps follow a parcel of water, not the order of excavation.
function qanat(i,u,lang){
 const ground='M0 83L78 104L155 126L232 151L309 176L386 202L457 229L520 254L640 273';
 const tunnel='M78 204L520 254';
 const farm='M520 254L640 273';
 const wells=[[78,104],[155,126],[232,151],[309,176],[386,202]];
 const tree=(x,y,k)=>use(u+'fruit',x,y,k);
 const building=(x,y,k)=>use(u+'home',x,y,k);
 return backdrop(u,['#93c2cb','#fff0cd'],
   gradient(u+'soil','#e8ad70','#8b473c')+gradient(u+'rock','#92534f','#422c37')+
   gradient(u+'water','#61c2cb','#226189')+
   `<g id="${u}fruit">
   ${line('M0 1V-32M0-10L-9-19M0-13L10-24','#583e34',4)}
   ${p('M-4-12Q-24-9-17-26Q-19-36-9-37Q-4-49 6-41Q18-43 15-30Q25-15 9-15Z','#254e45')}
   ${p('M-17-21Q-20-33-10-37Q-4-49 6-41Q16-42 14-33L4-35L-4-27Z','#8c9953')}
   ${dot(-7,-31,2.8,'#e38d47')}${dot(10,-24,3,'#edb254')}${dot(-12,-22,2,'#ffd07c')}</g>
   <g id="${u}home">${p('M0 4V-28H40V6Z','#f3cc88')}${p('M40-28L54-22V8L40 6Z','#a0553b')}
   ${p('M5-28Q5-47 21-48Q35-46 35-28Z','#ffdd94')}${p('M21-48Q35-45 35-28H25Z','#c97445')}
   ${p('M11 2V-12Q16-22 21-12V3ZM29-12V-19H34V-12Z','#70443c')}
   ${line('M0-27H40','#b05b3d',3)}</g>`)+
   dot(496,72,45,'#ffefa9')+
   p('M0 116L79 4L117 38L149 30L209 80L263 54L310 84L351 61L398 93L426 104L464 85L495 104L573 63L640 93V225H0Z','#c88870')+
   p('M0 116L79 4L75 42L107 76L92 51L149 30L138 59L169 82L154 81L193 116L263 54L244 92L296 140L351 61L347 86L388 121L400 123L464 85L451 107L469 124L495 104L573 63L558 106L595 96L640 123V249H0Z','#996370')+
   p('M0 74L47 59L115 90L169 81L238 124L262 123L314 103L411 139L483 116L535 127L575 117L640 114V273H0Z','#b67863')+
   p('M0 82Q88 94 207 126T374 163Q464 169 512 143T640 146V283H0Z','#e6a366')+
   line('M232 39h61m59 1h53M462 60h-59m104 40h63m-15-84h70M157 17h36','#fff6dc',3,'opacity=".55"')+
   building(470,204,.92)+building(534,215,1.13)+building(591,220,.8)+
   p('M502 183V122L513 118L526 123V194Z','#efbe79')+
   p('M513 119L526 123V194L513 188Z','#af623f')+
   line('M505 129V144M510 128V143M518 128V144M523 130V146','#673c3a',2.6)+
   p('M497 123L513 116L531 123L526 126L512 122L500 126Z','#97533c')+
   building(430,213,.7)+building(481,223,1.1)+building(539,225,.8)+
   p('M376 198L459 195L477 205L530 198L552 211L640 195V290H374Z','#ce8449')+
   p('M447 219L547 211L617 217L640 206V290L542 274Z',i===2?'#a99f50':'#d4a454')+
   many(9,j=>line(`M${474+j*18} 219l56 46`,'#755537',2,'opacity=".45"'))+
   [[539,233,.65],[568,229,.75],[612,227,.8],[589,240,1],[631,251,1],[552,252,.9],[610,266,.87]].map(a=>tree(...a)).join('')+
   p(ground+'V360H0Z',fill(u+'soil'))+
   p('M0 113Q120 157 187 158T359 206L495 251Q203 186 0 154Z','#c9744d')+
   p('M0 199Q220 221 377 253L640 296V360H0Z',fill(u+'rock'))+
   p('M0 171Q107 176 195 230T364 291L516 328L640 346V360H193L0 313Z',fill(u+'water'))+
   line('M0 171Q107 176 195 230T364 291L516 328L640 346','#9ae0db',3)+
   many(5,j=>line(`M0 ${209+j*11}Q115 ${210+j*15} 190 ${252+j*15}T364 ${305+j*15}`,'#d4f5dd',2,'stroke-dasharray="2 6" opacity=".5"'))+
   line('M0 131Q128 169 204 171T349 209M354 266L520 286L639 310','#f1bb85',2,'opacity=".66"')+
   line(ground,'#f5c374',6)+
   wells.map(([x,y],j)=>{
     const bottom=204+(x-78)*50/442;
     const shaft=`M${x} ${y}V${bottom}`;
     return `<g opacity="${i===0&&j>0 ? .59 : 1}">`+
       line(shaft,'#e8af71',19)+line(shaft,'#54333c',13)+
       p(`M${x-20} ${y-4}l9-7 6 7 1 7ZM${x+3} ${y+6}l7-11 13 13Z`,'#99593d')+
       `<ellipse cx="${x}" cy="${y+1}" rx="10" ry="4" fill="#352a36" stroke="#f2c281" stroke-width="2"/></g>`;
   }).join('')+
   (i===1?
     line('M209 143L229 115L253 156M224 122H236','#553932',5)+
     dot(231,120,7,'#bb7d42','stroke="#4f382c" stroke-width="3"')+
     line('M231 121V166','#f9d586',2)+
     group('translate(231 169)',line('M-6 0L0-7L6 0','#f6d191',2)+
       p('M-7 0L-4 10H5L7 0L2-4L-2-2Z','#d38d42','stroke="#f6d191" stroke-width="1.5"')):'')+
   line(tunnel,'#f8cf8e',24)+line(tunnel,'#4d343a',18)+
   line('M78 186V205','#7cd3db',11)+
   line(tunnel,'#429dc1',10)+line(farm,'#4198bd',8)+
   (i===0?flow('M7 190Q59 190 78 203L158 213'):i===1?flow(tunnel):flow(tunnel)+flow(farm))+
   (i===2?line('M542 257L566 243M594 265L608 251M624 270L640 254','#88dde6',4,'pathLength="1" class="fx-trace"'):'')+
   caption(u,lang,[[78,202,138,'Mother well','母井'],[309,229,310,'Sloping tunnel','有坡度的暗渠'],[534,256,505,'Orchard channel','果园水渠']][i]);
}

// Overhead view. The inlet, pond and basket illustrate functions described
// at different places and dates in the Budj Bim landscape.
function wetlands(i,u,lang){
 const rush=(x,y,s=1)=>use(u+'rush',x,y,s);
 const rock=(x,y,s=1,r=0)=>use(u+'rock',x,y,s,r);
 const pool='M-15 51Q21 45 62 93C123 171 159 103 238 77C321 48 371 65 395 103C413 135 417 148 459 134S550 78 663 103V239C564 254 513 191 447 194C392 189 405 279 305 279C211 279 207 227 143 217C75 205 36 242-15 222Z';
 const inlet='M-12 150Q44 161 100 165T212 148';
 const out='M344 162Q387 156 427 165';
 const eel=(x,y,k,a)=>use(u+'eel',x,y,k,a);
 return backdrop(u,['#caa15e','#85935b'],
   gradient(u+'pool','#3b8197','#125472')+
   `<g id="${u}rush">${p('M0 0Q-22-12-19-31L-5-16L-8-43L1-18L13-42L7-12L24-29L19-14Z','#314d42')}
     ${p('M-1 0L-18-21L-6-13L-4-32L3-8L15-28L9-9Z','#718346')}
     ${line('M2-4L0-40M9-11L18-36','#d6b651',2)}${line('M0-40l-1-11M18-36l4-8','#8d4d32',4)}</g>
   <g id="${u}rock">
    ${p('M-18-4L-5-11L12-9L19 1L10 11L-12 10Z','#293a43')}
    ${p('M-18-5L-9-14L6-15L16-9L10 4L-9 5Z','#56616a')}
    ${p('M-18-5L-9-14L6-15L16-9L-4-9Z','#939185')}
    ${line('M-13-3L-9 2H-3','#aaa390',1.4)}</g>
   <g id="${u}eel">
    ${p('M-6 6C12-25 37 21 57 0S98-9 97-2C97 6 82 0 66 11C36 36 16-9-6 6Z','#183440','stroke="#9cbdb1" stroke-width="1"')}
    ${line('M6 0C25-9 40 27 62 6Q79-7 92-4','#7e9569',3)}
    ${p('M76 4Q72 15 64 14L72 4Z','#b79457')}${dot(90,-3,2,'#fff2b7')}</g>
   <clipPath id="${u}shore">${p(pool,'white')}</clipPath>`)+
   p('M0 65L0 0H640V52Q489 50 433 88C412 99 388 50 296 46S163 123 106 100Z','#657344')+
   p('M0 281Q71 228 155 247S208 310 287 310Q392 305 432 243Q450 210 516 253Q580 296 640 255V360H0Z','#44644c')+
   line(pool,'#f2c078',34)+line(pool,'#5b705e',18)+line(pool,'#80c9bc',9)+p(pool,fill(u+'pool'))+
   `<g clip-path="${fill(u+'shore')}">
   ${line(pool,'#60b4b8',26,'opacity=".52"')}
   ${line(pool,'#a7d6bd',5,'opacity=".82"')}
   ${many(12,j=>line(`M-10 ${66+j*19}q43-14 75 0t73 0t78 0t82 0t74 0t104 0t58 0t133 0`,'#b7e4d9',1.7,'stroke-dasharray="27 5 5 24 3 8" opacity=".4"'))}
   </g>`+
   [[124,24,1.4,11],[202,51,.72,50],[494,62,1.25,32],[566,46,.75,10],[60,281,1.3,-9],[178,257,1.17,15],[263,307,.66,44],[572,272,.94,10],[618,266,.66,-45],[388,253,.93,11],[100,106,.74,10],[123,110,.82,8],[148,108,.75,-5],[176,96,.8,-28],[97,217,.86,-6],[123,224,.8,0],[155,229,1,15]].map(a=>rock(...a)).join('')+
   [[31,67,1.1],[76,103,1.5],[96,91,.79],[174,63,1.1],[271,49,1.25],[299,49,1],[357,55,1.4],[378,62,.83],[459,110,1.4],[519,81,.9],[592,86,1.1],[629,94,1.6],[17,270,1.4],[99,266,.8],[126,290,1.2],[193,274,1],[382,306,1],[409,284,1.5],[446,278,.9],[545,283,1],[612,291,1.17]].map(a=>rush(...a)).join('')+
   many(5,j=>rock(409+j*4,53+18*j,.82+j*.04,36+j*28))+
   many(5,j=>rock(434-j*5,204+18*j,.82+j*.04,52+j*33))+
   line('M424 127L429 141M433 186L435 201','#624427',8)+
   (i===0?flow(inlet,4):flow(inlet)+flow('M224 148Q253 130 294 133Q319 134 341 158',3))+
   eel(71,177,.9,-11)+
   (i>=1?`<g class="fx-rise">${eel(228,118,.92,-18)}${eel(314,198,.86,-157)}${eel(273,225,.65,-5)}</g>`:'')+
   (i===2?flow(out)+eel(354,176,.66,-9):'')+
   `<g opacity="${i===2?1:.63}">`+
   p('M430 136Q486 130 550 146L551 179Q502 192 431 190Z','#986334','stroke="#3d3124" stroke-width="3"')+
   many(8,j=>line(`M434 ${138+j*7}Q484 ${130+j*8} 550 ${147+j*4.4}`,'#edbd69',2.4))+
   many(15,j=>line(`M${438+j*7.7} ${135+(j*j*.048)}q14 21 0 ${54-(j*j*.09)}`,'#ffdd8b',2.1))+
   '<ellipse cx="431" cy="163" rx="10" ry="27" fill="#3d3732" stroke="#f3c26d" stroke-width="4"/>'+
   line('M550 146L551 179','#58352a',6)+line('M550 146L551 179','#f0bd68',3)+'</g>'+
   caption(u,lang,[[154,163,151,'Stone channel','石渠'],[312,162,320,'Holding pond','暂养池'],[482,164,493,'Woven basket','编织鳗篓']][i]);
}

// Oblique landscape. Patches at different growing stages make timing visible.
function terraces(i,u,lang){
 const palm=(x,y,s)=>use(u+'palm',x,y,s);
 const shrine=(x,y,s)=>use(u+'shrine',x,y,s);
 const channel='M-10 102Q202 103 249 124T335 166';
 const left='M333 169Q258 196 179 184T-12 209';
 const right='M335 169Q409 212 485 220T659 254';
 const water=(d,w)=>line(d,'#3d5042',w+8)+line(d,'#e9ba71',w+4)+line(d,'#468baa',w);
 const shelves=[
   'M-5 109Q87 84 216 132T675 126',
   'M-5 140Q101 116 210 157T450 162T670 162',
   'M-5 172Q77 149 163 165T354 164Q465 143 532 171T688 187',
   'M-5 211Q93 166 219 193T477 202Q565 179 662 205',
   'M-5 267Q86 224 209 240T434 235Q586 194 663 248',
   'M-5 327Q69 281 251 287T472 275Q590 257 663 290',
   'M-5 381Q147 309 319 333T480 328T680 334'
 ];
 const dry=['#608468','#bbc266','#89a64b','#caca69','#9aa958','#cab662','#677c45'];
 const planted=['#70a47b','#d6bf61','#92ac4c','#8ac2bb','#bbc457','#80b0a3','#96b94d'];
 return backdrop(u,['#79b6c5','#ffe5aa'],
   gradient(u+'mountain','#37536a','#80a6a0')+
   `<g id="${u}palm">${p('M-3 1Q7-56-7-91L-2-91Q12-48 3 1Z','#624938')}
   ${many(6,k=>group('translate(-4 -87) rotate('+(-62+k*26)+')',p('M0 1C-12-34 10-45 26-47L11-32L11-38L7-25L6-31L4-16Z',k%2?'#386759':'#294b42')))}
   ${dot(-6,-86,4,'#503c30')}${dot(1,-84,3,'#7f5b35')}</g>
   <g id="${u}shrine">
   ${p('M-15 0V-49H15V0Z','#a05332')}${line('M0-53V-94','#4c3936',3)}
   ${p('M-6 0V-18Q0-24 6-18V0Z','#2a3640')}${line('M-20-2H20M-24 4H24','#765043',5)}
   ${many(5,k=>group(`translate(0 ${-24-k*13}) scale(${1-k*.13})`,
      p('M-31 1Q-23 1-9-15H9Q20 0 31 1L20 6H-20Z','#273e43')+line('M-29 1Q0 7 29 1','#dda965',2)))}</g>
   <pattern id="${u}rice" patternUnits="userSpaceOnUse" width="23" height="14" patternTransform="skewX(-19)">
    ${line('M4 8l-2-5m2 5 4-6m8 9 1-4m-1 4-3-5','#3f5f3e',1.9)}${line('M4 8l1-6m10 10 5-7','#fff5a5',1.35)}</pattern>`)+
   dot(191,54,36,'#fff1b2')+
   p('M0 52L48 34L103 68L142 61L217 107L445 104L538 47L575 45L640 12V188H0Z','#71979d')+
   p('M75 109L212 74L249 55L299 23L313 26L337 17L378 51L415 67L438 72L511 107Z',fill(u+'mountain'))+
   p('M197 103L270 52L299 23L313 26L337 17L317 47L318 42L304 77L292 83L298 55L265 88L266 78L241 94Z','#9ac0b5')+
   p('M0 63Q66 57 140 85T309 86Q383 64 429 92T640 57V161H0Z','#3c7568')+
   line('M93 43h86m9 0h24M48 67h129m210-27h90M434 57h81','#e7f3df',3,'opacity=".66"')+
   many(50,j=>dot(13*j,87+Math.round(Math.sin(j*.64)*5),5+(j*9%8),'#2d594e'))+
   shelves.map((d,k)=>{
     const area=d+'V402H-5Z',wet=i===2&&(k===3||k===5);
     return p(area,(i===2?planted:dry)[k])+p(area,fill(u+'rice'),`opacity="${wet ? .17 : .6}"`)+
        line(d,'#405542',10)+line(d,'#b29e59',4)+line(d,'#ecd786',2,'transform="translate(0 2)"');
   }).join('')+
   p('M401 120Q457 106 482 114T576 114L591 142Q505 123 407 144Z','#725138')+
   p('M401 118Q443 125 559 117L589 132Q508 120 407 138Z','#dfb65d')+
   shrine(466,119,.68)+shrine(514,118,1.03)+shrine(554,118,.54)+
   palm(421,122,.61)+palm(596,129,.72)+palm(43,110,.71)+palm(109,119,.44)+
   water(channel,10)+water(left,7)+water(right,7)+
   line('M312 166L331 155L346 162L351 175','#443936',7)+
   line('M314 166L331 155L346 162L351 175','#e8b65f',3)+
   line('M331 168L334 186','#603b27',11)+line('M331 167L334 181','#f1ac50',6)+
   (i>=1?flow(channel)+flow(left)+flow(right):'')+
   (i===2?line('M193 186L175 214M277 181L261 205M473 219L459 258M574 230L560 258','#c0f7ea',5,'class="fx-trace" pathLength="1"')+
    many(5,j=>line(`M${36+j*45} ${222-(j%2)*7}h23M${395+j*45} ${252-(j%2)*7}h28`,'#dcffff',2.3,'opacity=".8"')):'')+
   palm(63,287,.76)+palm(21,307,1.24)+palm(624,325,.84)+
   caption(u,lang,[[514,90,493,'Water temple','水庙'],[333,167,319,'Water divider','分水口'],[213,215,196,'Flooded terrace','灌水的梯田']][i]);
}

export const waterScenes=[
 {
  id:'qanat-water-communities',title:b('How water crosses the desert','水如何穿过沙漠'),
  place:b('Iranian plateau','伊朗高原'),
  scope:b('The slopes are exaggerated. The orchard draws on Kashan, while the map pin represents the Yazd region.','图中坡度经过放大。果园以卡尚为例，地图标记则代表亚兹德地区。'),
  steps:[
   stage('Find the water table','找到地下水位',
    'At the foot of a mountain, a shaft reaches wet ground. Water seeps in through its sides and base. Qanat builders call this uphill shaft the mother well.',
    '在山脚，竖井一直挖到含水层。地下水沿井壁和井底渗入。修建坎儿井的工人把这口位于高处的井叫作母井。'),
   stage('Let gravity do the work','让水顺坡流动',
    'Trace the tunnel to the right. The ground falls faster than the tunnel, so water reaches daylight. The line of shafts above lets workers lift out spoil.',
    '顺着暗渠往右看。地面下降得比渠底快，水便能自行流到地表。工人从沿途的一排竖井把挖出的土石运上来。'),
   stage('Share the flow','分水灌园',
    'Who gets water at the outlet? Around Kashan, communities developed arrangements over centuries to share the flow among farms growing crops such as pomegranates, roses and almonds.',
    '暗渠出水后，谁来用水？几个世纪里，卡尚一带的村社逐渐形成分水办法，把水分给种植石榴、玫瑰和扁桃等作物的农户。')
  ],
  sources:[
   source('Encyclopaedia Iranica','Kāriz ii. Technology','https://www.iranicaonline.org/articles/kariz_2/',
    'The construction account describes seepage in the mother well, surveying a gradient and raising debris through shafts.',
    '建造过程的记述涉及母井渗水、测定坡度和通过竖井运出土石。'),
   source('Food and Agriculture Organization of the United Nations','Land evaluation · Box A3-3','https://www.fao.org/fileadmin/templates/nr/images/resources/pdf_documents/lman_070601_en.pdf#page=101',
    'The general explanation of tunnel and ground slopes precedes a case in Syria. The illustration uses the principle only.',
    '书中先讲暗渠坡度小于地面坡度的一般原理，再介绍叙利亚实例。图中仅取其原理。'),
   source('Food and Agriculture Organization of the United Nations','Qanat Irrigated Agricultural Heritage Systems, Kashan, Iran','https://www.fao.org/giahs/giahs-around-the-world/iran-qanat-irrigated-systems/en',
    'The account of Kashan connects gravity flow with crops and long-established local water-sharing arrangements.',
    '卡尚案例记述了水的重力自流、当地作物以及长期形成的社区分水制度。')
  ],draw:qanat
 },
 {
  id:'budj-bim',title:b('A wetland for eels','为鳗鱼营造的湿地'),
  place:b('Budj Bim, Australia','澳大利亚布吉必姆'),
  scope:b('An overhead view combining examples from several sites. The eels and basket are enlarged. The structures belong to different periods.','俯视示意图综合了多处实例。鳗鱼和鳗篓经过放大，各处设施的建造年代不同。'),
  steps:[
   stage('Cut a channel in basalt','在玄武岩间开渠',
    'The Gunditjmara reshaped waterways among old lava flows. At Muldoons, one channel dates back at least 6,600 years. Builders added a dam wall there thousands of years later.',
    '贡第杰马拉人在古老的熔岩地貌中改造水道。穆尔敦斯有一条至少在六千六百年前开凿的水渠。又过了数千年，人们才在这里增筑坝墙。'),
   stage('Hold the floodwater','留住洪水',
    'Heavy winter rain in 1977 let researchers see channels feeding water and kooyang, or short-finned eels, into low places. There the eels could grow in sheltered ponds.',
    '1977年冬季大雨后，研究人员看到水和短鳍鳗沿渠道进入洼地。贡第杰马拉人称这种鳗鱼为 kooyang。水留在池中，鳗鱼有了生长的庇护所。'),
   stage('Leave a gap in the weir','石堰上留个缺口',
    'Why leave an opening between the stones? Gunditjmara fishers fitted a woven basket, called a gnarraban, into the gap. The narrow passage guided eels into the trap.',
    '为什么石块之间要留一道口子？贡第杰马拉人把编好的鳗篓嵌在缺口里，狭窄的通道把鳗鱼引向篓口。当地人把这种篓子叫作 gnarraban。')
  ],
  sources:[
   source('Ian J. McNiven · Monash University','The detective work behind the Budj Bim eel traps World Heritage bid','https://www.monash.edu/arts/monash-indigenous-studies/news-and-events/articles/2017/the-detective-work-behind-the-budj-bim-eel-traps-world-heritage-bid',
    'The excavator distinguishes the channel and later dam at Muldoons, and recounts what the 1977 rains revealed at Tae Rak.',
    '发掘者区分了穆尔敦斯的早期水渠和后建坝墙，并记述了1977年雨后在 Tae Rak 的观察。'),
   source('Australian Government · World Heritage nomination','Budj Bim Cultural Landscape','https://www.dcceew.gov.au/sites/default/files/env/pages/b42e9c8e-370d-4094-8cef-37ce503e81a3/files/budj-bim-nomination-dossier.pdf#page=35',
    'The dossier draws on Gunditjmara knowledge to describe holding ponds and woven baskets fitted into openings in basalt weirs.',
    '申遗档案依据贡第杰马拉人的知识，记载了暂养池和嵌入玄武岩石堰缺口的编织鳗篓。')
  ],draw:wetlands
 },
 {
  id:'bali-subak-water-institutions',title:b('Who waters the rice first?','谁家的稻田先灌水？'),
  place:b('Bali, Indonesia','印度尼西亚巴厘岛'),
  scope:b('A composite of living practices. The two branches simplify a network of canals. Field colours show different stages of cultivation.','示意图取材于延续至今的做法，用两条支渠简化水网。田块的颜色表示不同的耕作阶段。'),
  steps:[
   stage('Meet at a water temple','相聚水庙',
    'On Bali, farmers organize irrigation through associations called subaks. Their history reaches back at least to the twelfth century. Representatives of groups sharing water meet at regional water temples.',
    '在巴厘岛，农户通过名为苏巴克的组织协调灌溉。这一传统至少可以追溯到十二世纪。共用水源的各个苏巴克派代表到当地水庙议事。'),
   stage('Divide the stream','把水分到各处',
    'An agreement takes physical shape at a water divider. Gates called tembuku split the supply into smaller channels. Larger plots can receive water through larger inlets.',
    '分水口让各方商定的份额落到了实处。名为 tembuku 的水闸把水分到较小的渠道。田块面积较大，进水口也可以开得大些。'),
   stage('Take turns across the hillside','让整片山坡错时用水',
    'Look for blue among the gold. By negotiating different irrigation dates, neighbouring subaks can spread out demand. One terrace may be filling while rice ripens elsewhere.',
    '看金黄色的田野间有哪些蓝色的田块。相邻的苏巴克商定错开的灌溉日期，便能分散用水需求。一块梯田刚刚灌水，另一处的稻谷可能已经快熟了。')
  ],
  sources:[
   source('Stockholm Environment Institute','Managing a living cultural landscape','https://www.sei.org/publications/managing-a-living-cultural-landscape-balis-subaks-and-the-unesco-world-heritage-site/',
    'The report gives a conservative historical minimum for the subaks and describes their continuing work and rituals.',
    '报告提供了苏巴克历史的保守年代下限，介绍了今天仍在延续的协作和仪式。'),
   source('Heliyon · PubMed Central','Built environment from the ancient Bali','https://pmc.ncbi.nlm.nih.gov/articles/PMC10637936/',
    'The distribution sequence includes tembuku gates, smaller channels and field inlets sized in relation to the plots served.',
    '分水过程涉及 tembuku 水闸、各级渠道和按田块大小分配的进水口。'),
   source('PNAS · PubMed Central','Adaptive self-organization of Bali’s ancient rice terraces','https://pmc.ncbi.nlm.nih.gov/articles/PMC5488911/',
    'The authors describe representatives meeting at regional temples to negotiate staggered irrigation. The coloured fields are illustrative.',
    '作者记述了各方代表如何在地区水庙协商错时灌溉。田块色彩仅作示意。')
  ],draw:terraces
 }
];
