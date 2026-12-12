// Two original line drawings of 直 and 指. Reuse the same geometry on
// paper and on the reversed faces so even the smallest stroke changes sides.
// These are modern teaching shapes, not traced characters from Coréen 109.
const pair=(en,zh)=>({en,zh});
const step=(en,zh,body,translation)=>({label:pair(en,zh),caption:pair(body,translation)});
const source=(title,publisher,url,evidenceNote,evidenceNoteZh)=>({title,publisher,url,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot=(x,y,r,c,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${extra}/>`;
const line=(d,c,w=2,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`;
const group=(t,e,extra='')=>`<g transform="${t}" ${extra}>${e}</g>`;
const transform=(x,y,k=1,a=0)=>`translate(${x} ${y}) rotate(${a}) scale(${k})`;
const grad=(u,a,b,c)=>`<linearGradient id="${u}" x1="0" y1="0" x2="0.5" y2="1"><stop stop-color="${a}"/><stop offset=".58" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
const paint=u=>'url(#'+u+')';
const trace='class="fx-trace" pathLength="1"';
const ink='#1c242b';

function stage(u){
 return `<defs>
 ${grad(u+'wood','#69402e','#a4603e','#753928')}
 ${grad(u+'metal','#d8b784','#b98857','#665342')}
 ${grad(u+'body','#68452f','#764c32','#4a372b')}
 ${grad(u+'rim','#fee2a4','#ca8c52','#9b633b')}
 ${grad(u+'stock','#f6e3b5','#fff1d4','#ebd4a8')}
 <pattern id="${u}grain" width="29" height="23" patternUnits="userSpaceOnUse">
 ${line('M1 2l4 1M17 9h2M7 18h2M27 1h1','#f9e7bc',1.2,'opacity=".33"')}
 ${line('M7 7l2-1M13 15l4 1M26 20h1','#402131',1.3,'opacity=".2"')}
 </pattern>
 </defs>`+
 rect(0,0,640,360,paint(u+'wood'))+
 many(23,j=>line(`M-5 ${j*16+3}Q129 ${j*16-12} 274 ${j*16+7}T648 ${j*16-1}`,
   j%3?'#593226':'#e5a261',j%5===0?4:2,'opacity=".32"'))+
 line('M0 92Q185 84 394 95T643 91M-1 241Q238 251 642 239','#522e23',4,'opacity=".5"')+
 line('M0 95Q185 87 394 98T643 94M-1 244Q238 254 642 242','#da9462',1.6,'opacity=".78"');
}

// Coordinate origin is the centre of the type face. The left-hand radical
// in 指 gives a reader who does not read Chinese a landmark for the reversal.
function glyph(index,colour,width){
 if(index===0)return line('M-36-29Q-12-27 37-31M2-43L-2-15M-25 35L-26-15L25-17L25 34M-24-3L24-4M-23 9H24M-24 22L24 21M-41 35Q0 34 41 35',colour,width);
 return line('M-42-19L-12-22M-26-42L-26 30Q-25 43-39 32M-41 9L-11-4',colour,width)+
  line('M0-39V-17Q-1-10 7-10H31Q40-10 40-22M2-25Q17-28 33-38M1 39V2L36 0V39M3 18L35 17M3 34L35 33',colour,width*.94);
}
function sort(u,index,black){
 return rect(-53,-44,120,121,'#301d1b',7)+
  rect(-56,-49,120,122,paint(u+'body'),7)+
  rect(-59,-60,118,120,'#4d3429',5)+rect(-57,-57,113,114,paint(u+'metal'),4)+
  line('M-54 50V-54H52','#efd09c',2)+line('M54-48V54H-55','#57442e',3)+
  group('translate(2 3) scale(-1 1)',glyph(index,'#463024',9))+
  group('translate(0 -1) scale(-1 1)',glyph(index,'#ffe6a4',8))+
  group('translate(0 -2) scale(-1 1)',glyph(index,black?ink:'#ffcf78',6.25),black?'class="fx-rise"':'');
}
function caseAndType(u,k){
 const rack=rect(4,13,92,269,'#492621',5)+rect(7,11,86,259,paint(u+'rim'),5)+
  rect(12,16,75,246,'#322327',4)+
  many(3,j=>group(transform(49,59+78*j,.56),sort(u,[1,0,1][j],false)));
 if(k===0)return rack+group(transform(185,81,.91,-9),sort(u,0,false))+
  group(transform(233,215,1.03,6),sort(u,1,false),'class="fx-rise"');
 return rack+rect(137,13,171,279,'#432824',8)+rect(132,7,171,277,'#bb7648',6)+
  rect(138,13,159,265,'#58382d',6)+rect(147,18,140,255,'#37282a',5)+
  many(2,j=>group(transform(215,82+j*119,.96),sort(u,j,true)))+
  line('M151 28V265M282 27V265','#d19b60',4)+
  line('M151 26H282M151 267H282','#d19b60',4)+
  many(4,j=>dot(j%2?143:292,j<2?19:272,4,'#f4c987'));
}
function sheet(u,k){
 const border='M-96-111V111H96V-111Z';
 return group(transform(472,146,1,2),
  rect(-112,-131,244,273,'#562e24',4)+
  rect(-115,-130,242,266,'#c3a67d',3)+
  rect(-119,-132,241,263,'#e8ca92',3)+
  rect(-121,-136,242,263,paint(u+'stock'),3)+
  line(border,'#c79760',1.6)+line('M-43-109V109M43-109V108','#d9b783',1.5)+
  (k===2?
   group(transform(0,-52,.84),glyph(0,ink,7),'class="fx-rise"')+
   group(transform(0,45,.84),glyph(1,ink,7),'class="fx-rise" style="animation-delay:180ms"')+
   line('M-35 52L-10 41','#a35230',1.4,'opacity=".45"'):
   many(2,j=>line(`M-33 ${-93+j*99}H33v78H-33Z`,'#b99264',2,'stroke-dasharray="4 8" opacity=".64"'))));
}
function magnifier(u){
 return line('M276 158L391 64M289 239L406 251','#ffd999',2,'stroke-dasharray="4 7"')+
  dot(475,157,127,'#603a2a')+dot(471,149,124,'#ffdea6')+dot(471,149,117,'#543e2c')+
  dot(471,149,113,paint(u+'metal'))+
  group('translate(474 155) scale(-1.93 1.93)',glyph(1,'#553629',9))+
  group('translate(470 147) scale(-1.93 1.93)',glyph(1,'#ffeaac',8))+
  group('translate(469 145) scale(-1.93 1.93)',glyph(1,'#ffca72',5.8))+
  line('M392 106A92 92 0 0 1 511 68','#fff3c2',4,trace);
}
function focusMark(x,y,w,h){
 const frame=`M${x-w/2} ${y-h/2}h${w}v${h}h-${w}Z`;
 return line(frame,'#fef6cb',7)+line(frame,'#bd442f',3.5,trace);
}
function draw(k,u,lang){
 const zh=lang==='zh';
 const tag=(x,w,en,cn)=>rect(x-w/2,301,w,44,'#142d42',22)+
  `<text x="${x}" y="331" class="fx-rise" text-anchor="middle" font-size="24" font-weight="600" font-family="system-ui,sans-serif" fill="#fff8df">${zh?cn:en}</text>`;
 const sides=[
  [tag(171,228,'Loose type','独立的活字'),tag(473,241,'Reversed face','反向字面')],
  [tag(171,237,'Inked type','着墨的活字'),tag(473,222,'Paper','纸张')],
  [tag(171,240,'Metal · right','字面 · 右侧'),tag(473,222,'Print · left','印迹 · 左侧')]
 ][k];
 const emphasis=[
  focusMark(521,145,76,178),
  line('M148 23H284V267H148Z','#ffde8f',4,trace)+
   line('M316 87H351M316 207H351','#ffedb5',4,'stroke-dasharray="8 5" class="fx-flow"'),
  focusMark(241,200,40,96)+focusMark(449,190,38,83)
 ][k];
 return stage(u)+caseAndType(u,k)+(k===0?magnifier(u):sheet(u,k))+
  rect(0,0,640,360,paint(u+'grain'))+emphasis+sides.join('');
}
export const printPlates={
 'jikji-metal-type':{
  draw,
  steps:[
   step('Pick two characters','选出两个字',
    'Printers at Heungdeoksa in Cheongju used separate cast metal characters for Jikji in 1377. Here two enlarged pieces spell its short title, 直指. Their shapes are our reconstruction.',
    '1377 年，清州兴德寺用一枚枚铸造的金属活字印制《直指》。图中放大了书名中的两个字。字形由我们绘制，仅作示意。'),
   step('Set the line and add ink','排字，着墨',
    'The printer arranged pieces in a frame and inked the raised faces. Find the narrow part on the right of the lower type. On which side will it appear when the paper is lifted and turned over?',
    '印工将活字排入版框，在凸起的字面上着墨。看看下方活字右边狭长的偏旁。揭纸翻面后，它会出现在哪一侧？'),
   step('Read the impression','读一读印迹',
    'The narrow strokes of 指 now sit on the left. After printing, the pieces could be rearranged. The surviving second volume shows variations in the ink and the same type shapes appearing on different pages.',
    '“指”字的提手旁现在位于左边。印完后，活字还可以重新排列。现存的下卷中，印迹有浓淡之别，也有相同的字形出现在不同页上。')
  ],
  sources:[
   source('“Jikji”, a treasure of the world of printing','Bibliothèque nationale de France',
    'https://www.bnf.fr/en/jikji-treasure-world-printing',
    'The custodian identifies the surviving book as Coréen 109 and dates its production with cast metal characters at Heungdeoksa to 1377.',
    '收藏机构介绍了馆藏编号为 Coréen 109 的书，并指出兴德寺在 1377 年以铸造的金属活字印制此书。'),
   source('Jikji (vol. II) · nomination, bibliographical characteristics','UNESCO Memory of the World Register',
    'https://media.unesco.org/sites/default/files/webform/mow001/korea_buljo_jikj_simch_yo_jeol.pdf',
    'The nomination describes differences in ink density and repeated type shapes across sheets. The illustration makes no claim about the mould or alloy used.',
    '申报书介绍了印迹的浓淡变化和不同纸页上重现的字形。图解未推定当年的铸模工艺或合金成分。'),
   source('Inferring typesetting board counts in early Korean metal-type printing via character-structure similarity · figure 1','npj Heritage Science, 2025',
    'https://www.nature.com/articles/s40494-025-02251-3.pdf#page=2',
    'The overview explains type selection, arrangement, inking and transfer to paper. This two-character demonstration simplifies the equipment and page layout.',
    '示意图介绍拣字、排版、着墨和印到纸上的过程。这里用两个字演示原理，简化了设备和版面。')
  ]
 }
};
