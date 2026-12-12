// Original explanatory drawings. Distances and reconstructed forms are
// schematic except for the labelled measurements in the footprint plot.
const b=(en,zh)=>({en,zh});
const step=(en,zh,text,translation)=>({title:b(en,zh),text:b(text,translation)});
const cite=(title,publisher,url,evidenceNote,evidenceNoteZh)=>({title,publisher,url,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const n=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
const text=(x,y,value,size=22,color='#183249',anchor='middle')=>
  `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}" font-weight="600">${String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const paper=(c)=>rect(0,0,640,360,c);
const vignette=(id,a,z)=>`<defs><linearGradient id="${id}bg" x1="0" y1="0" x2="0.7" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${z}"/></linearGradient></defs>${paper('url(#'+id+'bg)')}`;
const tag=(x,y,label,w=140,c='#142e44')=>`<g class="fx-rise">${rect(x-w/2,y-26,w,40,c,20)}${text(x,y+1,label,21,'#fff9ee')}</g>`;

// Zhang et al., Nature 401, p.367. Approximate pitch labels normalized
// against hole 5. MIDI indices here synthesize modern comparison tones.
export const flutePitches=['A6','F♯6','E6','D6','C6','B5','A5'];
export const fluteHz=i=>440*2**(([93,90,88,86,84,83,81][i]-69)/12);
function flute(s,id,lang,{hole=[4,2,6][s]}={}){
 const zh=lang==='zh',x=136+hole*64,cycles=fluteHz(hole)/150;
 const wave=n(161,i=>`${i?'L':'M'}${40+i*3.5},${(268-Math.sin(i/160*2*Math.PI*cycles)*Math.sin(i*Math.PI/160)*32).toFixed(1)}`);
 return `${vignette(id,'#254c59','#112033')}
 <defs><linearGradient id="${id}bone" x2="0" y2="1"><stop stop-color="#d5ae78"/><stop offset=".22" stop-color="#fff4cf"/><stop offset=".54" stop-color="#edcf99"/><stop offset="1" stop-color="#966541"/></linearGradient></defs>
 <g stroke="#9ec8cc" stroke-width=".9" opacity=".17">${n(11,i=>`<path d="M0 ${i*36}H640 M${i*60} 0V360"/>`)}</g>
 ${text(34,47,'M282:20',24,'#edd7ab','start')}

 <path d="M51 134 Q48 108 75 113 C144 131 495 132 562 107 Q602 95 607 125 L605 175 Q607 204 569 188 C471 175 201 184 82 192 Q47 202 46 177Z" fill="#0a1a29" transform="translate(2 9)"/>
 <path d="M51 134 Q48 108 75 113 C144 131 495 132 562 107 Q602 95 607 125 L605 175 Q607 204 569 188 C471 175 201 184 82 192 Q47 202 46 177Z" fill="url(#${id}bone)" stroke="#775438" stroke-width="2"/>
 <ellipse cx="60" cy="152" rx="12" ry="33" fill="#463632" stroke="#e6c496" stroke-width="5"/>
 <g fill="none" opacity=".36" stroke="#835638">${n(9,i=>`<path d="M${84+i*7} ${139+i*5} Q300 ${131+i*6} ${572-i*8} ${127+i*6}"/>`)}</g>
 ${n(7,i=>`<g transform="translate(${136+64*i} 152)"><circle r="14" fill="#ffe6b1" stroke="#a7824f"/><circle cy="-2" r="12" fill="#392c2a"/><path d="M-8 -7Q0 -12 8 -7" fill="none" stroke="#191827" stroke-width="3"/>${text(0,69,i+1,19,'#d9e9ed')}</g>`)}
 <circle cx="544" cy="145" r="4" fill="#402f27"/>
 <circle class="fx-pulse" cx="${x}" cy="152" r="23" fill="none" stroke="#ff7859" stroke-width="6"/>
 <path d="M${x} 125V82" stroke="#ffb38a" stroke-width="2"/>
 ${tag(x,67,flutePitches[hole],82,'#b93d2c')}
 <path d="${wave}" pathLength="1" class="fx-trace" fill="none" stroke="#61cdc8" stroke-width="3.8"/>
 ${text(320,331,zh?'合成音高示意':'Synthesized reference tone',22,'#c3dee2')}`;
}

export const cordExamples=[243,201,329];
export const digits=value=>[Math.floor(value/100),Math.floor(value/10)%10,value%10];
function cord(s,id,lang,{amount=243}={}){
 const zh=lang==='zh',places=digits(amount);
 function strand(x,values,ink,active=false){
  const knots=values.map((digit,i)=>{
   const single=i!==2,dy=single?20:7,span=(digit-1)*dy;
   const stitch=`<ellipse rx="16" ry="${single?9:4.5}" transform="rotate(-13)" fill="${ink}" stroke="#60362c" stroke-width="1.5"/><path d="M-12 2L12 -4" stroke="#ffdfb0" stroke-width="2.3" opacity=".68"/>`;
   const one=`<path d="M0 -24C35 -26 12 -5 0 1S-29 25 0 23C29 21 14 4 0 -2S-29 -24 0 -24" fill="none" stroke="${ink}" stroke-width="9"/>`;
   return `<g transform="translate(0 ${103+91*i})" class="${active&&i===s?'fx-rise':''}">${!single&&digit===1?one:n(digit,k=>`<g transform="translate(0 ${k*dy-span/2})"><g class="${active&&i===s?'fx-rise':''}" style="animation-delay:${k*180}ms">${stitch}</g></g>`)}</g>`;
  }).join('');
  return `<g transform="translate(${x} 0)" opacity="${active?1:.35}"><path d="M0 31V324" stroke="${ink}" stroke-width="10"/><path d="M-2 32V322" stroke="#f6d39b" stroke-width="2.8" stroke-dasharray="6 4"/><path d="M-9 24Q-13 54 0 56Q14 52 9 24" fill="none" stroke="${ink}" stroke-width="6"/>${knots}<path d="M-3 320l-5 19M0 320l2 21M3 320l7 16" stroke="${ink}" stroke-width="3"/></g>`;
 }
 return `${vignette(id,'#fcf3de','#ebcda8')}
 ${rect(14,63+s*91,612,80,'#fffaf0',10)}
 <path d="M-5 30H645" stroke="#885b36" stroke-width="17"/><path d="M-5 28H645" stroke="#d5995b" stroke-width="14" stroke-dasharray="7 3"/>
 ${strand(56,[1,3,6],'#9e613d')+strand(111,[2,2,1],'#114663')+strand(171,places,'#b0432f',true)}
 ${n(3,i=>`<path d="M204 ${102+i*91}H263" stroke="#b36742" stroke-width="2" stroke-dasharray="5 4"/>
 ${text(285,111+i*91,(zh?['百位','十位','个位']:['Hundreds','Tens','Units'])[i],24,'#5e4e43','start')}
 ${text(572,114+i*91,places[i]*[100,10,1][i],36,i===s?'#a43227':'#1f4058','end')}`)}
 ${tag(525,32,String(amount),109)}`;
}

function printBlock(s,id,lang){
 const zh=lang==='zh';
 const stamp=(color)=>`<g stroke="${color}" fill="none" stroke-width="6" stroke-linejoin="round">
  <rect x="-81" y="-92" width="162" height="184" rx="4"/><path d="M-71 36L-35 -20L-9 12L28 -50L71 38 M-70 54 Q-38 43 0 56T70 52 M-70 73 Q-38 62 0 73T70 70"/><circle cx="-34" cy="-53" r="18" fill="${color}"/></g>`;
 return `${vignette(id,'#db9c65','#9e502e')}
 <g stroke="#813c21" fill="none" opacity=".4">${n(19,i=>`<path d="M-6 ${18*i+4}Q110 ${i*18+25} 220 ${18*i+3}T550 ${18*i+12}L650 ${18*i}"/>`)}</g>
 <g transform="translate(175 173) rotate(-5)">
 ${rect(-116,-127,237,260,'#683a2c',9)+rect(-118,-137,237,259,'#c48346',9)+rect(-105,-120,210,230,'#81472c',4)}
 ${n(23,i=>`<path d="M-101 ${i*10-116}h203" stroke="#6c3626" stroke-width="2"/>`)}
 <g transform="scale(-1 1)">${stamp(s===0?'#ffcf88':'#192f3c')}</g></g>
 <g transform="translate(462 165) rotate(5)">${rect(-116,-127,230,258,'#86482f',4)+rect(-120,-134,230,258,'#fff3cf',3)}
 ${s===2?`<g class="fx-rise">${stamp('#1f3642')}</g>`:`<g opacity=".38">${n(8,i=>`<path d="M-92 ${i*24-83}h175" stroke="#d6b379" stroke-width="1"/>`)}</g>`}</g>
 ${s===1?`<g class="fx-brush"><g transform="translate(206 129) rotate(47)"><rect x="-11" y="-175" width="22" height="158" fill="#222a32" rx="8"/><path d="M-13 -20H13L25 38Q-5 48 -28 39Z" fill="#212633" stroke="#46352f" stroke-width="2"/>${rect(-16,-25,32,14,'#e9b763',3)}<path d="M-21 30l7 -18 M-12 36l6 -15 M9 36l-5 -15" stroke="#bb9463" stroke-width="2"/></g></g>`:''}
 ${tag(166,331,(zh?['反刻','着墨','印版']:['Reversed','Inked','Block'])[s],145)}
 ${tag(461,331,s===2?(zh?'印迹':'Impression'):(zh?'纸张':'Paper'),170)}`;
}

function swells(s,id,lang){
 const zh=lang==='zh';
 const shell=(x,y)=>`<g transform="translate(${x},${y}) rotate(27)"><ellipse rx="17" ry="23" fill="#ffedcc" stroke="#96633b" stroke-width="3"/>
 <path d="M0 -19Q-6 0 1 20" stroke="#653c34" stroke-width="4" fill="none"/>${n(8,i=>`<path stroke="#a57e55" d="M-10 ${i*4-14}h17"/>`)}</g>`;
 const sea=`${vignette(id,'#0b324e','#2e8798')}
 <g fill="none" stroke-linecap="round">${n(15,i=>{
   const d=i*47-20,k=s>0?Math.max(0,80-Math.abs(d-333)*.24):0;
   return `<path stroke="#9bddd6" stroke-width="${i%3?2:4}" opacity=".7" d="M${d} -10 Q${d-k} 182 ${d} 372"/>
    <path class="fx-flow" stroke="#f9f5dd" stroke-width="3" stroke-dasharray="8 44" d="M${d} -10 Q${d-k} 182 ${d} 372"/>`;
 })}</g>`;
 if(s===2)return `${sea}
 <rect x="60" y="14" width="520" height="333" rx="16" fill="#102c41" fill-opacity=".88"/>
 <g fill="none" stroke="#cc9557" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
  <path d="M91 177L320 35L548 177L320 320Z M320 24V339 M80 177H563 M157 76L488 286 M157 286L488 76"/>
  <path class="fx-trace" pathLength="1" d="M148 145Q320 118 455 302 M147 209Q320 231 455 54 M490 145Q320 118 185 302 M490 209Q320 231 185 54" stroke="#f8c981" stroke-width="6"/>
 </g>${shell(320,177)+shell(320,41)+shell(320,313)+shell(103,177)+shell(536,177)}
 ${tag(501,321,zh?'教学模型':'Teaching aid',184)}`;
 return `${sea}
 ${s===1?`<g class="fx-rise"><path fill="#6bc6bf" d="M195 176Q214 92 300 90Q383 89 420 156Q463 222 374 247Q257 290 195 176Z"/>
 <path d="M225 170Q243 92 324 114Q383 129 398 183Q353 171 300 159Q276 159 225 195Z" fill="#ffdea0" stroke="#e2f6d4" stroke-width="9"/>
 <path d="M237 163Q283 92 374 160Q336 136 287 144Z" fill="#827938"/>
 <g fill="none" stroke="#d9fff7" stroke-width="2">${n(5,i=>`<path d="M355 ${98-17*i}Q${498+26*i} 180 355 ${258+17*i}"/>`)}</g></g>`:''}
 <g transform="translate(95 205) rotate(-14)"><path d="M0 -76Q-28 4 0 77Q24 -14 0 -76Z" fill="#eb974b" stroke="#643c2b" stroke-width="4"/><path d="M0 -44L-40 -28V23L0 37 M-40 -52V52" stroke="#f8c78f" fill="none" stroke-width="5"/><path d="M0 -48L48 32L-4 22Z" fill="#fff4d6"/></g>
 ${tag(480,53,s?(zh?'涌浪与岛屿':'Swell & island'):(zh?'外海涌浪':'Open water'),211)}`;
}

// Length and maximum width in cm, McLaren et al., table 1. Two pairs of
// coincident observations are represented by circles marked 2.
export const footprints=[[2,25.5,13],[3,26,12],[4,19,8.5],[6,25.5,11.5],[7,15,7],[8,20,9],[9,20,9],[12,25,10],['14b',15,9],[15,20,7],[17,19,10],[18,20,7],[20,21,10],[21,25,9.5],[22,21,8],[23,16,6],[26,28.5,8.5],[27,22,8]];
function shore(s,id,lang){
 const zh=lang==='zh';
 if(s===2){
  const x=v=>80+(v-14)*32,y=v=>285-(v-5)*26;
  return `${paper('#f9f1dd')}
  ${n(4,i=>`<path d="M72 ${y(6+i*2)}H585" stroke="#dac9ac"/>${text(58,y(6+i*2)+7,6+i*2,18)}`)}
  <path d="M72 47V285H585" fill="none" stroke="#6a776a" stroke-width="2"/>
  ${[15,20,25,30].map(v=>text(x(v),309,v,19)).join('')}
  ${text(40,31,zh?'宽度（厘米）':'Width (cm)',20,'#183249','start')+text(320,343,zh?'长度（厘米）':'Length (cm)',21)}
  ${footprints.map(([lab,l,w],i)=>{
   const rows=footprints.filter(r=>r[1]===l&&r[2]===w);
   if(lab!==rows[0][0])return '';
   const twice=rows.length>1;
   return `<g transform="translate(${x(l)} ${y(w)})"><g class="fx-rise" style="animation-delay:${i*65}ms"><circle r="${twice?13:7.5}" fill="${l<18?'#146579':l<24?'#b14832':'#314673'}" stroke="#fffdf3" stroke-width="2"/>${twice?text(0,6,2,17,'white'):''}</g></g>`;
  }).join('')}
  ${text(586,30,zh?'18 枚脚印':'18 prints',21,'#7d4937','end')}`;
 }
 const print=(x,len,ink)=>`<g transform="translate(${x} 274) scale(${len/26})">
 <path d="M-23 -172C-7 -181 26 -168 37 -147C54 -105 27 -92 23 -61Q29 -14 13 -6C-12 6 -33 -10 -27 -41C-19 -76 -7 -91 -28 -117Q-54 -148 -23 -172Z" fill="${ink}"/>
 ${n(5,i=>`<ellipse cx="${-27+i*17}" cy="${-189+i*i*1.9}" rx="${12-i*1.7}" ry="${16-i*2.2}" fill="${ink}"/>`)}</g>`;
 return `${vignette(id,'#f0d8b0','#c3a57c')}
 ${n(136,i=>`<circle cx="${(i*117)%640}" cy="${(i*i*29)%360}" r="${i%3+1}" fill="#78482e" opacity=".13"/>`)}
 <path d="M0 0H640V40Q499 6 335 34T0 41Z" fill="#377886" stroke="#f2f9e6" stroke-width="6"/>
 ${s?`<g stroke="#88643d" stroke-dasharray="5 5"><path d="M30 275H610M440 68H603 M231 116H409 M40 156H204"/></g>`:''}
 ${[15,20,25.5].map((v,i)=>`<g class="fx-rise" style="animation-delay:${i*.3}s">${print(123+i*193,v,'#6a4a37')}
 ${s?tag(123+i*193,317,v+' cm',141):''}</g>`).join('')}
 ${!s?tag(320,317,zh?'记录了 29 枚脚印':'29 prints recorded',263):''}`;
}
function mounds(s,id,lang){
 const zh=lang==='zh',heights=[25,13];
 return `${vignette(id,'#74b0cf','#f9ecbd')}
 <circle class="fx-pulse" cx="504" cy="78" r="44" fill="#fff1b4"/>
 <path fill="#6c9381" d="M0 180Q156 100 317 167T640 135V360H0Z"/>
 <g fill="#305e5c">${n(38,i=>`<path d="M${i*18-3} 153q-21 -22 1 -${i%7*4+24}q26 19 10 43v43H${i*18-3}Z"/>`)}</g>
 <path fill="#b39a60" d="M0 188Q300 155 640 192V360H0Z"/>
 <path fill="#528993" d="M0 185Q181 171 331 180T640 188V206Q485 177 284 198T0 207Z"/>
 ${rect(0,281,640,79,'#735442')}
 ${heights.map((h,i)=>{
  const x=i?496:198,w=i?126:181,y=281-7*h;
  const mound=(t,c)=>`<path d="M${x-w*t} 281Q${x-w*t*.8} 270 ${x-w*t*.36} ${281-7*h*t+14}Q${x} ${281-7*h*t-14} ${x+w*t*.36} ${281-7*h*t+14}Q${x+w*t*.85} 275 ${x+w*t} 281Z" stroke="#70412c" stroke-width="1.6" fill="${c}"/>`;
  return `${mound(1,'#9d974c')}
   ${s?`${n(i?1:7,j=>`<g class="fx-rise" style="animation-delay:${i?0:(6-j)*260}ms">${mound(.95-j*.127,j%2?'#ab623f':'#e4a960')}</g>`)}`:''}
   ${s===2?`<path d="M${x} 280V${y}" class="fx-trace" pathLength="1" stroke="#fff9e8" stroke-width="3"/>${tag(x,y-23,h+' ft',96)}`:''}
   ${text(x,328,(zh?'土丘 ':'Mound ')+(i?'E':'A'),25,'#fff5d6')}`;
 }).join('')}`;
}

export const craftScenes=[
 {id:'jiahu-crane-flutes',draw:flute,title:b('Can we hear a bone flute?','九千年前的笛声？'),place:b('Jiahu · Henan','河南 · 贾湖'),
 scope:b('Tap a note to hear a modern synthesized pitch. The illustration uses the researchers’ approximate pitch names. The sound and spacing are illustrative. No ancient melody survives in this experiment.','点按音名可试听现代合成音。音名来自研究者的近似比对。音色与孔距仅为示意，实验无法还原当时的旋律。'),
 sources:[cite('Zhang et al. · Jiahu flutes, pp. 366–368','Nature · 1999','https://doi.org/10.1038/43865','Page 367 describes the test of M282:20, the seven main holes, the small additional hole and the approximate pitches relative to hole 5.','第367页记述了 M282:20 的七个主孔、小孔，以及以第五孔为参照的试音结果。')],
 steps:[
  step('A wing bone becomes an instrument','一根翼骨变成乐器','At Jiahu, makers turned the hollow wing bones of red-crowned cranes into flutes. One specimen, M282:20, has seven main finger holes.','贾湖人把丹顶鹤中空的翼骨制成笛子。其中一支编号为 M282:20 的骨笛有七个主要指孔。'),
  step('Listen for the interval','听两个音之间的距离','Two players tested this flute at different angles. Researchers used hole 5 as a reference. Try holes 5 and 3 to hear the approximate difference.','两位演奏者用不同角度试吹。研究者选第五孔作参照。点按第五孔和第三孔，听听音高相差多少。'),
  step('A small correction?','一个小孔能校音吗？','Look beside hole 7. The team suggested the tiny extra opening might have helped adjust its pitch. A pitch test leaves the music people played an open question.','第七孔旁还有一个小孔。研究者推测，它可能用于调整音高。测出音高后，贾湖人当年吹奏的曲调仍是个谜。')
 ]},
 {id:'inka-quipu-recordkeeping',draw:cord,title:b('Read a number in knots','绳结里的数字'),place:b('Central Andes · Inka','安第斯中部 · 印加'),
 scope:b('Follow the red cord. The examples were made for this lesson using one common decimal convention. Other cords and traditions can follow different rules.','看红色垂绳。教学示例采用一种常见的十进位规则，其他绳结和传统也有不同记法。'),
 sources:[cite('Inca Quipus · Room 5','Museo Larco','https://www.museolarco.org/en/exhibition/permanent-exhibition/online-exhibition/textiles-from-ancient-peru/inca-quipus/','The collection describes how knots, distance and colour carry countable information.','馆藏说明介绍了结的类型、间距和颜色如何记录数量信息。'),
 cite('Sistemas de notación inca · pp. 55–58','Ministerio de Cultura del Perú','https://qhapaqnan.cultura.pe/sites/default/files/mi/archivo/QuipuYTocapu.pdf#page=57','The typology distinguishes simple knots at higher places, long knots for two through nine and a figure eight for one.','分类研究区分高位的单结、表示二至九的长结及表示一的八字结。')],
 steps:[
  step('Start near the main cord','从主绳下方开始','Read the red pendant from the top. Here the highest row counts hundreds. In 243, two simple knots give 200. Try 329 and count again.','从红色垂绳上方开始读。这个示例最高一行是百位，在 243 中，两个单结表示二百。切换到 329，再数一数。'),
  step('Leave space for zero','空位也有意义','Each simple knot in the next row counts ten. Select 201 and watch the middle row empty. The space preserves the place of the tens.','下一行的每个单结表示十。选择 201，看看中间一行如何空出来。空白为十位保留了位置。'),
  step('Count turns at the bottom','数一数最下方绕了几圈','A long knot with three turns gives three units. For one, look for a figure eight instead. Switch between the examples to see where the value changes.','长结绕三圈，个位就是三。个位为一时，用八字结。切换示例，看看数值在哪一位发生了变化。')
 ]},
 {id:'diamond-sutra-868',draw:printBlock,title:b('Why carve backwards?','为什么要反着刻？'),place:b('Dunhuang · Tang China','唐代 · 敦煌'),
 scope:b('An invented mountain motif demonstrates a printing principle. Dunhuang is the scroll’s findspot. Its printer and workshop are unknown here.','山水图案专为演示所绘。敦煌是这件卷子的发现地，不能据此确定刻印者或作坊。'),
 sources:[cite('China engraved block printing technique','UNESCO','https://ich.unesco.org/en/RL/china-engraved-block-printing-technique-00229','The documented workshop tradition explains the raised surface and transfer of ink.','所记录的作坊传统说明凸起的版面如何把墨转印到纸上。'),
 cite('Dunhuang · Diamond Sutra','International Dunhuang Programme','https://idp.bl.uk/discover/learning/dunhuang/collection-items/','The collection record identifies Wang Jie and the seven printed sheets joined into a scroll.','馆藏条目说明王玠与这卷经书的关系，并记载卷子由七张印纸接成。')],
 steps:[
  step('Leave the image raised','留下凸起的图形','Find the sun on the wooden block. A carver removes wood around the lines that will take ink. The sun is on the right.','找找木版上的太阳。刻工剔去线条周围的木料，使需要着墨的部分凸起。此时太阳在右侧。'),
  step('Brush the block','刷墨','Ink coats the raised lines. Paper pressed against them picks up their shape. Which side will the sun appear on when you turn the sheet over?','墨附着在凸起的线条上。纸张覆在版上，按擦后便印上图案。揭纸翻面，太阳会在哪一边？'),
  step('Join the sheets','接纸成卷','The sun has moved to the left. In the Diamond Sutra sponsored by Wang Jie in 868, printers joined seven printed sheets into a scroll.','太阳到了左边。868 年王玠出资印制的《金刚经》，由七张印好的纸接成长卷。')
 ]},
 {id:'marshallese-navigation-charts',draw:swells,title:b('Reading an island in the waves','从涌浪中读出岛屿'),place:b('Majuro · Marshall Islands','马绍尔群岛 · 马朱罗'),
 scope:b('A conceptual sketch of changes in swell. No specific route or chart is reproduced. The 1920s date belongs to the collected teaching objects.','用示意图解释涌浪的变化。这里没有复刻某一航线或海图。20 世纪 20 年代是相关馆藏教具的制作时间。'),
 sources:[cite('The Unique Seafaring Charts of the Marshall Islands','Library of Congress','https://blogs.loc.gov/maps/2021/11/the-unique-seafaring-charts-of-the-marshall-islands/','The 1920s Majuro examples include a teaching chart whose shells do not identify particular islands.','马朱罗制作于20世纪20年代的实例中，有一件教具上的贝壳并不代表具体岛屿。')],
 steps:[
  step('Start beyond sight of land','在看不见陆地时','Low atolls disappear from view at a distance. Marshallese navigators learned to attend to the pattern of ocean swells as well as stars and birds.','远处低矮的环礁很难看见。马绍尔群岛的航海者既观察星辰与飞鸟，也学习辨认海面涌浪的规律。'),
  step('Look for a disturbance','寻找变化','An island interrupts a passing swell. Follow the changing wave fronts around the shore. A navigator could learn to recognize changes through the motion of a canoe.','岛屿会扰动经过的涌浪。沿着海岸看波阵线怎样变化。航海者可以学习通过独木舟的起伏辨认变化。'),
  step('Practise on land','在陆地上练习','On a teaching chart called a mattang, curved ribs and shells help explain the relationship. The learner carried that knowledge to sea from memory.','在名为 mattang 的教学海图上，弯曲的叶脉和贝壳帮助理解这种关系。学习者把知识记在心里，带到海上。')
 ]},
 {id:'calvert-island-footprints',draw:shore,title:b('How many people walked here?','这里走过几个人？'),place:b('Calvert Island · British Columbia','不列颠哥伦比亚 · 卡尔弗特岛'),
 scope:b('The prints are schematic. The plot uses all 18 complete length–width pairs in Table 1. A 2 marks two measurements at the same position. Colours highlight size groups.','脚印为示意图。散点图使用表一中长宽均有记录的全部 18 组数据。“2”表示同一点有两条记录。颜色用来区分尺寸组。'),
 sources:[cite('McLaren et al. · Terminal Pleistocene epoch human footprints','PLOS ONE · 2018','https://doi.org/10.1371/journal.pone.0193522','Table 1 gives measurements in centimetres. Figure 12 groups the complete pairs by size. Associated wood helps date the surface.','表一以厘米列出测量值，图十二将可测长宽的脚印按大小分组。伴生木材为地层测年提供依据。')],
 steps:[
  step('A beach above an older shore','沙滩下的古海岸','Beneath the beach, a team recorded 29 footprints in an ancient soil. Pieces of shore pine helped date the surface to about 13,000 years ago.','研究团队在沙滩下的古土壤中记录了 29 枚脚印。伴生的海岸松木屑显示，这一地面大约形成于一万三千年前。'),
  step('Measure the marks','测量脚印','Only 18 prints preserved both measurements. Compare the lengths of prints 7, 8 and 2. Would counting individual prints tell us how many people came here?','只有 18 枚脚印可以测出长和宽。比较 7、8 和 2 号脚印的长度。能否从脚印总数推断人数？'),
  step('Three groups emerge','三组尺寸显现出来','Plot length against width. The three clusters suggest at least three people. Slipping can stretch a mark, and two people can leave prints of similar size.','把长度与宽度画在图上，三组数据表明至少有三人。滑动可能拉长脚印，脚的大小也可能因人而相近。')
 ]},
 {id:'watson-brake-earthworks',draw:mounds,title:b('Was it built all at once?','土丘是一次堆成的吗？'),place:b('Watson Brake · Louisiana','路易斯安那 · 沃森布雷克'),
 scope:b('The heights share a scale. Widths, layers and the view are schematic. The section illustrates one proposed upper estimate for Mound A.','高度采用同一比例，宽度、土层和景观为示意。A 丘剖面以研究者提出的最多营造次数举例。'),
 sources:[cite('Rebecca Saunders · Watson Brake Archaeological Site','64 Parishes · Louisiana Endowment for the Humanities','https://64parishes.org/entry/watson-brake-archaeological-site','Saunders contrasts a possible seven stages at A with a single building episode at E.','桑德斯将 A 丘可能的七期营造与 E 丘的一次连续营造作对比。')],
 steps:[
  step('Eleven mounds and connecting ridges','十一座土丘和相连的土脊','At Watson Brake, people raised eleven mounds around an enclosure. Two stand out for their height. Can their surfaces tell us how long the work took?','沃森布雷克的建造者在一片围合空间周围筑起十一座土丘。其中两座格外高。只看外表，能知道营造花了多久吗？'),
  step('Read the buried surfaces','阅读掩埋的地面','Excavation suggests people built Mound A in as many as seven stages. A buried surface can mark a pause before people added more earth.','发掘显示，A 丘的营造可能多达七期。一层被掩埋的地面，可能记录了再次堆土前的一段停歇。'),
  step('Compare the building episodes','比较营造过程','A rises 25 feet. Mound E is 13 feet tall, yet its builders appear to have worked in one continuous episode. Height alone misses that difference.','A 丘高 25 英尺。E 丘高 13 英尺，似乎是一次连续筑成的。只比较高度就会错过这个差别。')
 ]}
];
