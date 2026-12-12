// Original, conjectural illustrations. The pattern and the ships are teaching
// models. Repeated motifs and a shared hull keep the visual comparison legible.
const b=(en,zh)=>({en,zh});
const step=(en,zh,text,translation)=>({label:b(en,zh),caption:b(text,translation)});
const source=(publisher,title,url,evidenceNote,evidenceNoteZh)=>({url,title,publisher,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const path=(d,c,extra='')=>`<path d="${d}" fill="${c}" ${extra}/>`;
const line=(d,c,w=2,extra='')=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}`);
const circle=(x,y,r,c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const group=(trans,child,extra='')=>`<g transform="${trans}" ${extra}>${child}</g>`;
const anim=(name,child)=>`<g class="${name}">${child}</g>`;
const gen=(id,inner)=>`<g id="${id}">${inner}</g>`;
const use=(id,x=0,y=0,k=1,deg=0)=>`<use href="#${id}" transform="translate(${x} ${y}) rotate(${deg}) scale(${k})"/>`;
const grad=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const ink=id=>'url(#'+id+')';
const trace='pathLength="1" class="fx-trace"';
const flow='class="fx-flow" stroke-dasharray="16 10"';
function ground(u,sky,defs){
 return `<defs>
 ${grad(u+'sky',...sky)}
 <linearGradient id="${u}veil" x2="0" y2="1">
 <stop stop-color="#0e2536" stop-opacity="0"/><stop offset="1" stop-color="#091c30" stop-opacity=".96"/></linearGradient>
 <pattern id="${u}paper" width="31" height="23" patternUnits="userSpaceOnUse">
 ${line('M2 1h1m13 3h2m-7 6h2m13 6h1M3 20h2M20 22h1','#fff8e3',1.4,'opacity=".28"')}
 ${line('M7 5h2m15 5h1M4 13h2m11 4h2M27 1h1','#092643',1.3,'opacity=".21"')}</pattern>
 ${defs}</defs>`+rect(0,0,640,360,ink(u+'sky'));
}
function point(u,lang,[x,y,tx,en,zh]){
 const d=`M${x} ${y}L${x} ${Math.max(270,y)}L${tx} 302V308`;
 return rect(0,0,640,360,ink(u+'paper'))+rect(0,245,640,115,ink(u+'veil'))+
  line(d,'#082942',5,'opacity=".7"')+line(d,'#ffefca',2.3,trace)+
  circle(x,y,17,'#ffc45e','opacity=".5" class="fx-pulse"')+
  circle(x,y,8.5,'#b93824','stroke="#fff9dc" stroke-width="3.5"')+
  `<text x="${tx}" y="338" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600" font-size="25" fill="#fff9ed" class="fx-rise">${lang==='zh'?zh:en}</text>`;
}
const blue='#184789',pale='#fff8e4';
const ring=(r,w,c=blue)=>circle(0,0,r,'none',`stroke="${c}" stroke-width="${w}"`);
function ornament(u){
 const slice=`M-47-160Q-23-146 0-159Q23-171 47-160`;
 return gen(u+'sprig',line(slice,'#396d9d',2.6)+
  path('M-39-133Q-36-153-18-149Q-24-134-39-133M16-140Q20-155 36-148Q36-133 16-140','#5d87ac')+
  line('M-43-129Q-33-143-18-149M16-140Q24-144 38-149M-9-132Q-32-127-33-113Q-16-112-9-132M8-133Q16-118 35-121Q29-135 8-133',blue,2.8)+
  path('M0-118Q-12-124-19-142Q-8-140-6-136Q-11-147 0-158Q11-147 6-136Q8-140 19-142Q12-124 0-118Z','#4776ad',`stroke="${blue}" stroke-width="2.8"`)+
  line('M0-129V-151M-9-133L-2-127L8-134','#c0dbe0',2.1)+circle(0,-119,3.3,blue))+
 gen(u+'china',circle(0,0,185,ink(u+'glaze'))+
  ring(181,3)+ring(174,5)+ring(168,1.9)+ring(108,3.5)+ring(102,1.8)+
  repeat(12,k=>use(u+'sprig',0,0,1,k*30))+
  repeat(12,k=>group(`rotate(${k*30})`,path('M0-94C18-84 23-52 0-29C-19-48-23-79 0-94Z','#487eb1',`stroke="${blue}" stroke-width="3"`)+
   path('M0-90Q-19-65 0-39Q18-65 0-90','#b8d7dc')+line('M0-83V-42M-6-64L0-54L7-67',blue,2.6)))+
  circle(0,0,32,'#e7f0eb')+ring(29,3)+ring(22,1.7)+
  repeat(8,k=>group(`rotate(${45*k})`,path('M0-20Q-11-12 0 0Q11-12 0-20',blue)))+
  circle(0,0,6,pale)+
  path('M-165-72A180 180 0 0 1 146-105Q10-199-165-72','#fff','opacity=".24"'));
}
function fragments(i,u,lang){
 // The same arc is cut from, then returned to, one explicitly invented dish.
 const edge='M-155-101A184.9 184.9 0 0 1 155-101L148-91L123-86L111-69L74-62L55-39L51-28L36-33L17-14L-14-18L-30-33L-55-38L-61-49L-82-44L-119-59L-129-78L-148-79Z';
 const transform=['translate(324 276) rotate(-12) scale(1.25)','translate(317 277) rotate(9) scale(1.24)','translate(320 162) scale(.784)'][i];
 return ground(u,['#103b57','#19516a','#0d2c45'],
  grad(u+'glaze','#fffdf1','#dcebea','#a5c7d7')+
  `<clipPath id="${u}piece">${path(edge,'white')}</clipPath>`+ornament(u))+
  repeat(11,k=>line(`M${30+k*58} 18V297 M15 ${8+29*k}H625`,'#9dcbd0',1,'opacity=".13"'))+
  group('translate(320 162)',ring(144,1.5,'#84b4be')+ring(152,1,'#6293a1')+
   repeat(48,k=>group(`rotate(${k*7.5})`,line(`M0-145v${k%3?-4:-8}`,'#9fcad0',1.8))))+
  '<g data-fragment="">'+group(transform,
   (i===2?`<g opacity=".47">${use(u+'china')}</g>`+circle(0,0,185,'none','stroke="#ffdda5" stroke-width="3.5" stroke-dasharray="8 8"'):'')+
   (i!==2?group('translate(4 14)',path(edge,'#092337','opacity=".65"'))+
    group('translate(2 8)',path(edge,'#b4a593','stroke="#937561" stroke-width="1"')):'')+
   `<g clip-path="${ink(u+'piece')}">${use(u+'china')}</g>`+
   path(edge,'none',`stroke="${i===2?'#ffce76':'#fbf4da'}" stroke-width="${i===2?4:1.6}"`)+
   (i===1?line('M-158-106A191 191 0 0 1 158-106','#ffe19a',5,trace):
     i===0?line('M-34-143Q-14-164 0-158T38-145','#fff5ce',2.5,trace):
      line('M150-107A185 185 0 1 1-150-107','#ffe4a9',3.5,trace)))+
  '</g><g data-callout="">'+point(u,lang,[[289,107,202,'Cobalt pattern','钴蓝纹饰'],[445,82,470,'Curved rim','弧形口沿'],[394,94,452,'One possible fit','一种复原假设']][i])+'</g>';
}

const bowl=(u)=>gen(u+'bowl',
 path('M-35-6Q-32 11-13 13V17H13V13Q32 11 35-6Z',ink(u+'celadon'))+
 line('M-32 0Q0 11 32 0M-13 13H13',blue,1.7)+
 `<ellipse cx="0" cy="-6" rx="35" ry="6" fill="#e6e6d6" stroke="#fff5d8" stroke-width="2"/>`+
 `<ellipse cx="0" cy="-5.5" rx="29" ry="3.8" fill="#a8c3cd" stroke="${blue}" stroke-width="1.4"/>`+
 repeat(5,k=>circle(-19+k*9.5,8.5-(k-2)**2*.64,1.65,blue)));
const celadon=u=>grad(u+'celadon','#fffff5','#eff0d8','#86aab3')+bowl(u);
function kiln(i,u,lang){
 const fire=i===2;
 const arch='M54 272V192Q51 79 201 61Q281 42 459 80Q541 104 555 245V272Z';
 const draught='M127 246Q122 124 222 113Q312 87 441 122Q504 134 497 205L591 185V69';
 const pots=(x,n)=>repeat(n,j=>use(u+'case',x,236-j*43));
 return ground(u,fire?['#303c58','#a47065','#eaa469']:['#5999b1','#f9dfa5','#e8a45a'],
  celadon(u)+grad(u+'clay','#d98342','#9a472c','#612e26')+
  grad(u+'bricks','#f0b970','#ce7345','#8c4937')+
  grad(u+'firebox',...(fire?['#86281d','#fd7623','#fac75e']:['#302438','#543335','#8b5240']))+
  `<pattern id="${u}brick" width="49" height="31" patternUnits="userSpaceOnUse">
    ${line('M0 0H49M0 15.5H49M12 0V15.5M37 15.5V31','#502b33',2.5,'opacity=".47"')}
    ${line('M2 2H10M19 2H47M0 17H30M39 17H46','#ffe4a5',1.6,'opacity=".45"')}</pattern>`+
  gen(u+'case',rect(-44,-21,88,43,ink(u+'bricks'),5)+rect(-38,-20,76,35,'#552d2e',3)+
   line('M-41 19H41M-39-19H39','#ffcf79',2)+use(u+'bowl',0,0,.88))+
  gen(u+'flame',path('M-26 3Q-44-22-30-48L-19-36Q-18-68 4-93Q-6-60 16-28L24-47Q36-29 23 3Z','#ff7a1d')+
   path('M-17 2Q-28-14-18-26L-10-15Q-18-41 3-50Q1-27 16-21Q26-12 12 2Z','#ffec8c')+
   path('M-9 2Q-6-24 2-29L11 2Z','#fff8ce')))+
  circle(110,54,31,fire?'#f5cd97':'#ffeec0')+
  path('M0 91L33 66L72 77L115 69L203 104L395 74L435 52L462 55L513 32L574 60L640 38V261H0Z','#5b7376')+
  path('M0 95Q98 119 210 98T422 105T640 90V282H0Z','#3e5557')+
  line('M8 36H63M29 43H80M371 24H458M453 33H518M180 25H257','#fff2c7',3,'opacity=".6"')+
  rect(0,249,640,111,'#924734')+rect(0,278,640,82,'#512d28')+
  path('M498 242L530 172L566 166L573 49H613L625 265H490Z',ink(u+'clay'))+
  path('M498 242L530 172L566 166L573 49H613L625 265H490Z',ink(u+'brick'))+
  rect(566,45,54,10,'#6c3932')+rect(574,45,38,6,'#462733')+
  (fire?anim('cc-drift',path('M587 42Q527 41 532 30Q502 32 509 14Q487 11 492-2H569Q554 14 574 18Q606 23 601 42Z','#cba48c','opacity=".62"')):'')+
  path(arch,ink(u+'bricks'),'stroke="#683a34" stroke-width="4"')+path(arch,ink(u+'brick'))+
  path('M88 263V202Q84 113 202 96Q311 71 440 110Q500 127 512 192L581 179L585 54H601L602 202L520 228V263Z',ink(u+'firebox'),'stroke="#6a3834" stroke-width="4"')+
  line('M78 261V193Q80 98 201 82Q312 60 452 100Q504 115 525 182','#ffdd8e',4,'opacity=".65"')+
  line('M42 268H562','#edaa5b',7)+
  (fire?anim('cc-burn',use(u+'flame',129,252,1.07)+use(u+'flame',164,252,.68)+use(u+'flame',103,252,.52))+
    line(draught,'#ffe39a',4,flow)+line('M113 183Q142 101 240 104T422 114','#ffb356',3,flow):'')+
  line('M84 256L172 247M104 248L167 258M39 259L110 254','#48292e',7)+
  pots(224,3)+pots(315,3)+pots(406,3)+
  (fire?`<g opacity=".28" class="fx-pulse">${rect(181,128,269,130,'#ffa640',10)}</g>`:'')+
  (i===1?line('M269 129H355V257H270Z','#ffe389',4,trace):'')+
  (i===0?group('translate(124 218)',
    circle(0,0,88,'#132639','opacity=".43"')+circle(0,0,83,'#fff0c4')+ring(79,2.5,'#c6914c')+
    path('M-70-2Q-5 15 66-3L61 22Q-14 49-68 19Z','#c1ad95')+
    path('M-68 0Q0 20 66-2L64 13Q-8 34-67 10Z','#f6f5d9')+
    line('M-63 1Q-42 20-13 6T36 3L62-1',blue,5,trace)+
    path('M-66-10Q-29-2-10-5T66-15L66-2Q21 15-66 2Z','#9dcacc','opacity=".72"')+
    line('M-63-10Q-18 0 60-15','#fff',3)+
    line('M-54-32H-19M-54-24H-33M32 42H49','#d9ac6f',2.7)):'')+
  point(u,lang,[[113,223,137,'Blue under glaze','釉下的青花'],[354,169,357,'Stacked saggars','层叠的匣钵'],[454,137,476,'Heat around the cases','匣钵周围的热流']][i]);
}

// A composite hull shared between a harbour diagram and the storm scene.
// The rig changes with conditions. No dimensions or precise rig are inferred.
function galleon(u,furled){
 const mast=(x,y,h,w,tilt)=>{
  const spar=(top,width,height)=>{
   const z=width/2;
   return group(`translate(${x} ${top}) rotate(${tilt})`,
    line(`M${-z-4} 0H${z+4}`,'#432e2c',3.5)+
    (furled?line(`M${-z+4} 4Q0 11 ${z-4} 4`,'#eed8ae',7)+
     repeat(5,k=>line(`M${-z+6+k*(width-12)/4} 0v10`,'#543d33',1.5)):
      path(`M${-z} 1H${z}Q${z-20} ${height/2} ${z-4} ${height}Q0 ${height-8} ${-z-9} ${height}Q${-z-25} ${height/2} ${-z} 1Z`,ink(u+'sail'),'stroke="#764e3d" stroke-width="1"')+
      repeat(4,k=>line(`M${-z+(k+1)*width/5} 2q-16 ${height*.45}-4 ${height-5}`,'#8a6753',1.5,'opacity=".33"'))));
  };
  return line(`M${x} ${y}v${h}`,'#4a312c',5)+
    line(`M${x-44} ${y+h-3}L${x} ${y+14}L${x+44} ${y+h-3}M${x-20} ${y+h}L${x} ${y+42}L${x+22} ${y+h}`,'#49313a',1.45)+
    path(`M${x} ${y}q-16-5-27-2l-18 7q21-4 45 3Z`,'#b7482c')+
    spar(y+23,w*.66,h*.25)+spar(y+h*.46,w,h*.38)+
    path(`M${x-11} ${y+h*.43}h22l-5 6h-12Z`,'#693932');
 };
 return path('M-129 10L-100-14L92-9L124 10L83 21L-114 17Z','#183749','opacity=".45"')+
  line('M-161-45L-109-15M-159-44L-69-119L21-164L99-105L125-45','#503034',1.6)+
  line('M-161-45L-97-10','#643e30',4)+
  mast(-69,-144,131,83,4)+mast(17,-177,157,94,-5)+
  line('M97-112L100-22M64-123L123-64','#543535',3.2)+
  (furled?line('M68-117L119-64','#f9e6b9',5):path('M64-119L121-63L67-39Z',ink(u+'sail')))+
  path('M-128-35L-73-35L-67-24H41V-33H76V-51H123L114-1Q7 24-108 5Z',ink(u+'deck'),'stroke="#452d2b" stroke-width="2"')+
  path('M-126-28L-72-27L-68-19H48V-28H78V-43H122L120-32H89V-20H55V-11H-74Z','#98603c')+
  line('M-117-20Q-8 0 116-20M-110 0Q0 17 114-3M81-44H122M-65-18H47','#ebbb6c',2.2)+
  repeat(6,k=>rect(83+k*6,-40,3.5,6,'#352633'))+
  repeat(10,k=>line(`M${-87+k*20} -9l2 10`,'#392634',2.5,'opacity=".75"'))+
  line('M-140 6Q-110 2-73 8T80 7L132 2','#ffefc8',3,'opacity=".73"');
}
const shipDefs=u=>grad(u+'deck','#996137','#714231','#382739')+grad(u+'sail','#fceac0','#f4cb83','#ce8663');
const ripples=(start,colour)=>repeat(13,k=>line(`M-60 ${start+k*12}q46-6 92 0t92 0t92 0t92 0t92 0t92 0t92 0t92 0`,colour,1.8,`stroke-dasharray="${10+k*2} 24 6 5" opacity=".56"`));
const birds=(x,y,c)=>group(`translate(${x} ${y})`,line('M-28-4Q-21-7-16 0Q-10-10 0-11M10 12Q16 10 22 15Q28 8 33 8M24-9Q30-11 36-6Q41-14 52-13',c,2.1));

function harbour(i,u,lang){
 const junk=path('M-80-10L-62-18Q-21-2 57-13L68-26H82L74-3Q5 10-62 3Z','#623134')+
  line('M-43-14V-101M19-9V-137','#452d30',4)+
  [[-42,-100,.67],[19,-135,.97]].map(([x,y,k])=>group(`translate(${x} ${y}) scale(${k})`,
   path('M-18 16L39-3Q69 42 64 95Q49 104-15 108Z','#b44f2e')+
   path('M0 11L38 0L50 25L56 50L56 69L45 91L0 104Z','#da753c')+
   repeat(6,k=>line(`M-19 ${18+k*18}L${[43,53,60,65,67,67][k]} ${k*19}`,'#76332e',2.7))+
   line('M0 0L5 112M40 1L38 99','#f1b45a',2.3))).join('')+
  line('M-58-9Q0 2 60-12','#f2ae67',2.8);
 const bundle=gen(u+'bundle',rect(0,0,51,25,'#ae5535',3)+
  path('M0 0L10-7H61L51 0H0M51 0L61-7V16L51 25Z','#e5aa5a')+
  line('M0 10H51M10-7H61M0 20H51','#702f2c',1.8)+line('M10 25V0L18-7M41 25V0L49-7','#fce6a5',3));
 const lighter=path('M-54-12Q-5-5 50-17L39 2Q8 9-42 4Z','#542f27')+line('M-48-6Q0 4 45-10','#df924d',2.5)+
  use(u+'bundle',-39,-24,.62)+use(u+'bundle',-9,-28,.66)+line('M-57 5H42M30 11H66','#b8e2d2',2);
 return ground(u,['#7eb9c5','#ffdb95','#efa96f'],shipDefs(u)+celadon(u)+bundle+grad(u+'bay','#63b2ae','#1c7f8b','#154669'))+
  circle(311,86,52,'#fff0b5')+
  line('M-2 43H57M103 23H237M191 32H260M286 104H397M217 61H344M417 49H549','#fff3d2',3,'opacity=".75"')+
  path('M-5 138L53 91L145 135L190 96L265 140L312 116L392 148L446 129L470 141L580 72L640 82V186H0Z','#628480')+
  path('M0 110L84 139L119 130L204 158L265 137L336 156L491 148L574 96L640 87V182H0Z','#3a6264')+
  repeat(12,k=>group(`translate(${k*58-26} ${153-(k*17)%22})`,
    rect(0,4,54,35,'#e9b875')+path('M0 4L39 5V37H0Z','#a86b47')+
    path('M-5 7L8-12H49L61 7Z',k%2?'#684339':'#a94f3a')+
    line('M6 12V26M18 12V26M30 12V26','#533b34',4)))+
  rect(0,175,640,185,ink(u+'bay'))+ripples(177,'#a6ded1')+
  repeat(7,k=>line(`M${273+((k*21)%23)} ${180+10*k}h${56-6*k}m7 0h4`,'#ffe6a1',4,'opacity=".72"'))+
  birds(257,56,'#325468')+
  anim('cc-float',group('translate(114 198) scale(.99)',junk))+
  group('translate(490 205) scale(.98)',galleon(u,false))+
  (i===0?line('M14 209Q101 227 182 206','#ffefc0',3,flow):'')+
  anim(i===2?'cc-transfer':'cc-float',group(`translate(${i===2?421:325} ${i===2?237:245})`,lighter))+
  (i===2?line('M305 266Q413 268 492 228','#ffe4a0',3,flow):'')+
  path('M0 237L232 256L357 360H0Z','#8c4d37')+
  path('M0 234L232 251L357 360H0Z','#c78348')+
  repeat(8,k=>line(`M0 ${238+k*15}L${236+k*18} ${255+k*15}`,'#6d3832',2.8))+
  line('M230 253L350 357','#fdce84',4)+
  use(u+'bundle',144,214,1.22)+use(u+'bundle',177,245,1.2)+use(u+'bundle',184,209,1.02)+
  rect(20,259,110,49,'#9e6033')+path('M20 259L42 244H152L130 259Z','#e6b26a')+
  path('M130 259L152 244V296L130 308Z','#754134')+line('M30 265L120 301M30 301L120 265','#643432',3)+
  repeat(4,k=>use(u+'bowl',83,237-k*9,1.18))+
  (i===1?line('M34 193Q62 176 134 200','#fff3bb',4,trace):'')+
  point(u,lang,[[143,119,178,'Incoming trade','驶入港湾'],[108,225,150,'Porcelain and silk','瓷器与丝绸'],[450,188,495,'Pacific crossing','横渡太平洋']][i]);
}
function bay(i,u,lang){
 const storm=i===1,lost=i===2;
 const breaker=(x,y,k)=>group(`translate(${x} ${y}) scale(${k})`,
   path('M-118 40Q-46 29-10 0Q34-40 63-17Q20-7 33 8Q47 26 98 40Z','#2e7e8c')+
   path('M-62 33Q19-42 62-17Q94 0 62 15Q75-7 52-4Q32-9 17 1Q9 19-62 33Z','#cfe5d8')+
   line('M-49 41Q-5 21 3 13M-43 29Q-21 25 9 0M55-29L61-24M77-14L82-10','#d3eddb',3.2));
 const cliff='M0 93L51 79L83 90L131 108L158 102L189 127L211 135L243 172H0Z';
 const ship=group(storm?'translate(338 211) rotate(14) scale(.96)':'translate(348 217) scale(1.04)',galleon(u,true));
 const launch=path('M-50 3L-63-12Q-33-3 55-10L43 3Z','#623828')+
   line('M0-7V-54M-57-9L0-46L45-10','#54312c',2.1)+path('M-2-49L-34-17H-2Z','#f2dfb2')+
   line('M-77 6H45M-39 10H66','#fff0c4',2.3);
 return ground(u,storm?['#1c2c48','#61828e','#b3ccbd']:lost?['#508ca4','#facc89','#e5a666']:['#829ea6','#f9deb0','#d39163'],
   shipDefs(u)+grad(u+'water',...(storm?['#1d495f','#1e596d','#112a47']:['#528c9b','#286980','#123c58'])))+
  (storm?'':circle(486,94,44,'#ffe8ae'))+
  path('M0 31Q66-37 133 12Q177 2 208 28Q275 11 290 45H0ZM422 70Q455 57 492 66Q531 13 603 39Q628 28 650 34V73Z',storm?'#344461':'#f0dec5')+
  line('M27 62H153M102 54H241M51 70H106M401 81H572M538 90H606',storm?'#799caa':'#f7ecd2',2.5)+
  path('M0 165L166 141L242 155L281 146L325 160L400 123L422 121L488 146L575 151L602 140L652 145V178H0Z',storm?'#405b69':'#788e85')+
  path(cliff,storm?'#323b50':'#94604b')+
  path('M0 93L51 79L83 90L131 108L158 102L189 127L133 118L63 106L40 119L0 115Z',storm?'#536760':'#95894e')+
  path('M-4 118L41 119L54 150L44 124L95 113L111 158L105 115L147 122L172 149L156 118L189 133L216 164H0Z',storm?'#5a6064':'#dda169')+
  rect(0,164,640,196,ink(u+'water'))+ripples(170,storm?'#69a1ad':'#afded6')+
  (lost?anim('cc-float',group('translate(485 194)',launch))+
    birds(245,88,'#345365')+birds(365,56,'#345365'):
    anim(storm?'cc-list':'cc-float',ship))+
  (storm?anim('cc-wash',breaker(67,180,.92)+breaker(185,229,1.29)+breaker(470,230,1.8)+breaker(344,247,.89)+breaker(623,245,1.22))+
    anim('cc-rain',repeat(64,k=>line(`M${(k*79)%710-30} ${(k*47)%300-57}l-19 43`,'#bbd1d9',1.2,'opacity=".53"'))):
    line('M108 174Q205 184 221 178M492 226q53 8 114-10M244 242Q290 234 339 241','#b8e1da',2.7,flow))+
  path('M0 178Q55 167 94 188Q69 203 34 207Q99 231 128 226L227 248Q189 258 160 254Q335 308 640 241V360H0Z',storm?'#566069':'#d99c66')+
  path('M0 237Q85 239 176 273T409 297L640 271V360H0Z',storm?'#433c41':'#efbf7d')+
  anim('cc-wash',line('M0 171Q63 172 99 188Q75 201 40 207Q99 231 128 226L227 248Q189 258 160 254Q335 308 640 241','#f7f2d0',6,'opacity=".8"'))+
  (lost?group('translate(143 256) rotate(-8)',rect(-47,-13,190,15,'#633933',4)+line('M-40-8H109M48-3H140','#b57240',2.6))+
    group('translate(313 290)',path('M-34 1L-15-17L18-21L26-6L7 1Z','#fff6dc')+line('M-24-4Q8-20 22-14',blue,3)):'')+
  point(u,lang,[[316,178,311,'November 1595','1595 年 11 月'],[400,202,401,'Driven ashore','风暴中搁浅'],[482,191,480,'A smaller boat','换乘小船']][i]);
}

// Motion is decorative. All relationships remain visible in the still state.
export const ceramicCSS=`
@media(prefers-reduced-motion:no-preference){
 .connected-playing .cc-float { animation:cc-float 4.6s ease-in-out infinite alternate }
 .connected-playing .cc-transfer { animation:cc-transfer 4.4s ease-in-out both }
 .connected-playing .cc-burn { animation:cc-burn .86s ease-in-out infinite alternate }
 .connected-playing .cc-drift { animation:cc-drift 4s ease-in-out infinite alternate }
 .connected-playing .cc-wash { animation:cc-wash 2.6s ease-in-out infinite alternate }
 .connected-playing .cc-list { animation:cc-list 4.8s ease-in-out both }
 .connected-playing .cc-rain { animation:cc-rain 1.4s linear infinite }
}
@keyframes cc-float{from{transform:translateY(-3px)}to{transform:translateY(3px)}}
@keyframes cc-transfer{from{transform:translate(-105px,13px)}to{transform:translate(0,0)}}
@keyframes cc-burn{from{transform:translateY(2px);opacity:.86}to{transform:translateY(-5px);opacity:1}}
@keyframes cc-drift{to{transform:translate(-9px,-4px);opacity:.65}}
@keyframes cc-wash{from{transform:translate(-5px,-4px)}to{transform:translate(5px,3px)}}
@keyframes cc-list{from{transform:translate(48px,-14px)}to{transform:translate(0,0)}}
@keyframes cc-rain{0%{opacity:0}20%,80%{opacity:1}100%{opacity:0;transform:translate(-27px,55px)}}
`;

const nps='https://www.nps.gov/articles/cross-cultural-encounters-in-point-reyes-national-seashore.htm';
const project=(en,zh)=>source('US National Park Service','The Archeology of Sixteenth-Century Cross-Cultural Encounters in Point Reyes National Seashore',nps,en,zh);
const porcelain=source('The Metropolitan Museum of Art','Dish with Dragons and Lotuses · 63.155.1',
 'https://www.metmuseum.org/art/collection/search/50021',
 'The catalogue identifies a Ming Jingdezhen dish painted in cobalt under transparent glaze. It provides a material comparison. The drawings use invented motifs.',
 '馆藏说明将这件明代青花盘归于景德镇，指出钴料位于透明釉下。它提供工艺参照，图中纹样为教学创作。');
export const ceramicPlates={
 'pacific-porcelain-fragments':{
  draw:fragments,
  steps:[
   step('Inspect the blue','观察蓝色纹样',
    'Turn the fragment and look for blue lines that stop at a break. The pattern is invented. Archaeologists at Point Reyes recovered real pieces of Chinese bowls and plates.',
    '转动瓷片，找找哪些蓝线在断口处突然中止。图中纹样为教学创作。考古人员在雷耶斯角确实发现过中国瓷碗和瓷盘的残片。'),
   step('Find the rim','辨认口沿',
    'Follow the smooth arc past the flower. A rim preserves part of a circle. Compare it with the jagged edges made when the vessel broke.',
    '沿着花纹外侧的平滑弧线看过去。口沿保留了圆周的一部分。再看看器物破裂后留下的锯齿状边缘。'),
   step('Try a reconstruction','试着复原',
    'The faint design fills the missing area with one possibility. What could confirm the rest of the pattern? The curve alone cannot identify a workshop or ship.',
    '浅色图案只是补全缺失部分的一种设想。还需要什么证据才能确认其余花纹？单凭这道弧线，无法认定是哪家窑场或哪艘船。')
  ],
  sources:[project('The project describes fragments of Chinese plates, bowls and other vessels and the role of archaeological context in interpreting them.',
   '研究介绍了中国瓷盘、瓷碗等器物的残片，并说明出土背景如何帮助解释这些发现。'),porcelain]
 },
 'pacific-kiln':{
  draw:kiln,
  steps:[
   step('Look through the glaze','透过釉面',
    'Look at the enlarged edge. A painter worked in cobalt on a pale body. Transparent glaze covers the design. Can you trace the blue line under it?',
    '看放大的断面。画工在浅色瓷胎上以钴料绘画，透明釉覆盖着纹样。你能沿着釉下的蓝线看过去吗？'),
   step('Stack the cases','叠放匣钵',
    'Each bowl sits inside a clay case called a saggar. The cases carry the weight of the stack, leaving space above each painted surface.',
    '每只碗都放在一个叫作匣钵的耐火容器里。叠放时由匣钵承重，每个彩绘表面上方都留有空隙。'),
   step('Follow the heat','追踪热流',
    'The cases shield the bowls from direct flame while heat reaches the clay. This cutaway combines workshop descriptions across periods. The arrows show a possible flow.',
    '匣钵让碗避开直扑而来的火焰，热量仍能传到瓷胎。这幅剖面图综合了不同时期的作坊记载，线条示意一种可能的热流方向。')
  ],
  sources:[porcelain,source('University of California Press','Robert Finlay · The Pilgrim Art, ch. 1, The Porcelain City',
   'https://content.ucpress.edu/chapters/10381.ch01.pdf#page=15',
   'Finlay explains the protective and stacking functions of saggars using sources including seventeenth- and eighteenth-century accounts. The diagram supplies no measurements of a specific kiln.',
   '芬利结合十七、十八世纪等时期的记载，解释了匣钵的保护和叠烧作用。图中没有采用某座窑的实测尺寸。')]
 },
 'pacific-manila':{
  draw:harbour,
  steps:[
   step('Watch the harbour','看港口',
    'Start at the red sails. Merchant accounts describe Chinese ships arriving in the Philippines to sell goods. A transpacific shipment could begin on a different vessel.',
    '先看红帆。商人的记述提到中国船只抵达菲律宾销售货物。一批横渡太平洋的货物，最初可能搭乘的是另一艘船。'),
   step('Examine the cargo','看看货物',
    'Porcelain could travel alongside silk. Imagine packing these bowls beside a bundle of cloth. What would a broken pot leave behind that cloth might lose?',
    '瓷器和丝绸可以同船远行。想象一下，把这些碗放在一捆布旁装运。瓷器破碎后可能留下哪些布料难以保存的线索？'),
   step('Change ships','换船出海',
    'Manila linked shorter voyages with the crossing to Acapulco. Follow the small boat toward the galleon. This harbour scene illustrates a transfer. Its boats and wharf are imagined.',
    '马尼拉把区域航程与前往阿卡普尔科的远洋航程连接起来。跟着小船靠近大帆船。此图演示货物转运，船只和码头均为想象绘制。')
  ],
  sources:[source('Asian Civilisations Museum, Singapore','William R. Sargent · Chinese arts for the Spanish market',
   'https://www.nhb.gov.sg/acm/-/media/acm/acm2022/whats-on/lectures/acm-conversations/mgconferencebooklet.pdf#page=14',
   'The conference abstract quotes Francesco Carletti on Chinese suppliers bringing silk, porcelain and other goods to the Philippines for sale to Spaniards trading with Mexico.',
   '会议摘要引用弗朗切斯科·卡莱蒂的记载，提到中国商船把丝绸、瓷器等运到菲律宾，卖给与墨西哥贸易的西班牙人。'),
   source('The Metropolitan Museum of Art','Johanna Hecht · The Manila Galleon Trade (1565–1815)',
   'https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815',
   'The essay describes the general trade and the journey via the Philippines to Acapulco. An individual ship’s cargo could vary.',
   '文章介绍一般贸易情况，以及经菲律宾前往阿卡普尔科的航程。各船货物可能有所不同。')]
 },
 'pacific-san-agustin':{
  draw:bay,
  steps:[
   step('Reach the bay','驶入海湾',
    'In November 1595 the San Agustín reached tamál-húye, known today as Drakes Bay. The ship carried Chinese porcelain and silk. Its silhouette here is conjectural.',
    '1595 年 11 月，圣奥古斯丁号来到今天称作德雷克斯湾的 tamál-húye。船上装有中国瓷器和丝绸。图中的船形为推想。'),
   step('A storm intervenes','风暴突至',
    'A storm drove the ship ashore and wrecked it. The ship’s journey ended in the bay. This scene imagines the weather and coastline without locating the wreck.',
    '风暴把船推向岸边，船只失事，航程就此在湾内结束。图中的天气和海岸为想象绘制，未标明沉船位置。'),
   step('Separate ship from crew','船与人的不同去向',
    'The crew adapted a smaller boat to continue to Mexico. The cargo left behind entered another story as Coast Miwok people and the crew sought goods from the wreck.',
    '船员改装了一艘小船，继续前往墨西哥。海岸米沃克人和船员都曾尝试从失事船只中取回物品，遗留货物由此有了另一段故事。')
  ],
  sources:[project('The historical background records the November 1595 storm, cargo, salvage disputes and the altered launch used for the onward voyage.',
   '历史背景部分记述了 1595 年 11 月的风暴、船上货物、打捞争端和船员继续航行时使用的改装小船。')]
 }
};
