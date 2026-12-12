// One sector per hour of duration. The dial has no hands because the
// illustration tests hours, without claiming to know the start of a shift.
const b=(en,zh)=>({en,zh});
const step=(en,zh,caption,translation)=>({label:b(en,zh),caption:b(caption,translation)});
const source=(publisher,title,url,evidenceNote,evidenceNoteZh)=>({url,title,publisher,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const circle=(r,c)=>`<circle r="${r}" fill="${c}"/>`;
const type=(x,y,copy,size=24,c='#153648',weight=650)=>`<text x="${x}" y="${y}" font-family="system-ui,sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="middle" fill="${c}">${copy}</text>`;
const use=id=>'url(#'+id+')';

function mill(uid){
 const chimney=(x,y,w)=>`<g transform="translate(${x} ${y})">
  <path d="M0 0 Q-16 -22 9 -37 T0 -87 Q50 -31 28 -26 Q8 -19 0 0" opacity=".17" fill="#fff3d1" class="fx-pulse"/>
  <path d="M${-w} 0H${w}l7 170H${-w-7}Z" fill="#5a353c"/>
  ${rect(-w,0,w*.9,150,'#ae5944')}${rect(-w-4,1,2*w+8,7,'#472e3a')}${rect(-w-1,14,2*w+2,3,'#d78b5f')}
 </g>`;
 return `<defs>
  <linearGradient id="${uid}sky" x2="0" y2="1">
   <stop stop-color="#16314c"/><stop offset=".4" stop-color="#478098"/>
   <stop offset=".68" stop-color="#f9c783"/><stop offset="1" stop-color="#e87858"/>
  </linearGradient>
  <pattern id="${uid}excess" width="8" height="8" patternUnits="userSpaceOnUse">
   ${rect(0,0,8,8,'#a53824')}
   <path d="M-2 2L2 -2M0 8L8 0M6 10L10 6" stroke="#ffd9ae" stroke-width="2"/>
  </pattern>
 </defs>
 ${rect(0,0,640,360,use(uid+'sky'))}
 <path d="M0 99Q69 73 110 97T300 79V94Q202 129 110 111T0 125Z" fill="#ffd6a8" opacity=".17"/>
 <path d="M0 232L29 208V230L72 204V226L139 207V220L160 193L186 217H218V207L264 177L324 230V360H0Z" fill="#734450" opacity=".7"/>
 ${chimney(35,142,8)}${chimney(240,108,12)}
 <path d="M-12 245L18 222H274L310 245Z" fill="#193344"/>
 ${rect(-6,246,295,107,'#9a4639')}${rect(0,246,300,4,'#e4915c')}
 ${repeat(2,i=>`<g transform="translate(0 ${i*37})">${repeat(10,j=>`<g transform="translate(${10+j*27} 258)">
  <path d="M0 24V4Q7 -2 15 4V24Z" fill="${(j+i)%4?'#ffcf73':'#355065'}" stroke="#522e39" stroke-width="3"/>
  <path d="M7.5 3V24M1 11H14" fill="none" stroke="#472f3c" stroke-width="1.7"/>
  </g>`)}${rect(0,285,296,3,'#643743')}</g>`)}
 ${rect(0,325,640,35,'#153648')}
 <path d="M0 331H635" stroke="#ffdd96" opacity=".7" stroke-width="2"/>
 <path d="M-8 342H282M-7 351H271" stroke="#f9d182" stroke-dasharray="17 9" class="fx-flow" opacity=".36" stroke-width="3"/>`;
}

function dial(hours,lang){
 const radians=hours*Math.PI/6;
 const d=`M0 -72 A72 72 0 ${hours>6?1:0} 1 ${(72*Math.sin(radians)).toFixed(2)} ${(-72*Math.cos(radians)).toFixed(2)}`;
 return `<g transform="translate(141 125)">
  ${circle(97,'#172a3f')}${circle(93,'#c2884d')}${circle(89,'#ffe4aa')}${circle(85,'#172f44')}${circle(79,'#35576a')}
  <path d="${d}" pathLength="1" stroke="#ffcb68" stroke-width="14" fill="none" class="fx-trace"/>
  ${repeat(12,i=>`<path d="M0 -81V-62" transform="rotate(${i*30})" stroke="#142d42" stroke-width="3"/>`)}
  ${circle(63,'#132d43')}
  <g class="fx-rise">${type(0,6,hours,55,'#fff9e9')}${type(0,34,lang==='zh'?'小时':'hours',21,'#ffda95')}</g>
 </g>`;
}

function draw(stage,uid,lang){
 const t=(en,zh)=>lang==='zh'?zh:en;
 const days=stage===0?[9,0,0,0,0,0]:stage===1?[9,9,9,9,9,9]:[9,9,9,9,9,3];
 const grid=days.map((hours,i)=>`<g transform="translate(0 ${i*31})">
  ${type(326,110,i+1,20,'#495d62')}
  ${repeat(9,j=>{
   const excess=i===5&&j>=3&&j<hours;
   const ink=excess?use(uid+'excess'):i===5?'#a35522':'#245b71';
   return rect(355+j*28,92,24,23,'#e2d8bf',3)+(j<hours?`<g class="fx-rise" style="animation-delay:${i*180+j*42}ms">${rect(355+j*28,92,24,23,ink,3)}</g>`:'');
  })}
 </g>`).join('');
 const totals=[t('1 day · 9 h','一天 · 9 小时'),t('6 × 9 = 54 h','6 × 9 = 54 小时'),t('5 × 9 + 3 = 48 h','5 × 9 + 3 = 48 小时')];
 const footer=[t('Daily limit','每日上限'),t('6 hours over','超出 6 小时'),t('Weekly limit','每周上限')];
 const boxColor=stage===1?'#9d3928':'#193d52';
 return mill(uid)+dial(days[stage===0?0:5],lang)+`
  ${rect(12,10,258,37,'#132d43',18)}${type(141,36,t('Cotton mill · 1834','棉纺厂 · 1834 年'),22,'#fff5d7')}
  ${rect(278,16,351,335,'#17334c',13)}${rect(278,10,351,335,'#fff5dd',13)}
  ${type(453,46,totals[stage],28)}
  <path d="M299 58H607M299 279H607" stroke="#bea672" stroke-width="2"/>
  ${type(326,83,t('Day','天'),18,'#544934')}
  ${type(478,83,t('1 square = 1 hour','每格 1 小时'),19,'#544934')}
  ${grid}
  ${rect(304,289,298,44,boxColor,22)}
  ${type(453,319,footer[stage],24,'#fff8e7')}
 `;
}

export const hoursPlates={
 'british-factory-act-1833':{
  steps:[
   step('How long was a day?','一天的上限是多少？',
    'Imagine a ten-year-old in a British steam-powered cotton spinning mill late in 1834. Under the ordinary rules of the 1833 Act, nine hours was the daily limit. Each gold segment counts one hour.',
    '设想1834年末，一名十岁的孩子在英国一家蒸汽动力棉纺厂里纺纱。按1833年《工厂法》的一般规定，每天最多九小时。表盘每段金色弧线代表一小时。'),
   step('Six days add up','六天加起来呢？',
    'Try six nine-hour days. Each day meets the daily limit, but the week reaches 54 hours. Section VIII also set a 48-hour weekly limit. The six striped squares show the excess.',
    '假设连续六天每天九小时。每天都没有超限，合计却达54小时。第八条还规定每周最多48小时。带斜纹的六格就是超出的时间。'),
   step('What can the law tell us?','法条能说明什么？',
    'After five nine-hour days, just three hours remain for day six. Six eight-hour days would also total 48. These examples test two limits. With only four inspectors for thousands of mills, actual hours need separate evidence.',
    '五天每天九小时，第六天就只剩三小时。每天八小时，六天也合计48小时。这些示例只检验两项上限。当时仅有四名监察员面对数千家工厂，实际工时还需另找证据。')
  ],
  draw,
  sources:[
   source('UK Parliament · enacted text','Factories Act 1833 · 3 & 4 Will. IV c. 103, §§ I–VIII, X, XX–XXIV',
    'https://www.legislation.gov.uk/ukpga/Will4/3-4/103/pdfs/ukpga_18330103_en.pdf#page=3',
    'Section VIII’s operative text says nine hours per day and 48 per week despite the eight-hour marginal heading. The first phase covered children under eleven after six months. This example excludes exceptional make-up time and tests neither schooling nor the full timetable.',
    '第八条页边标题写八小时，条文正文规定每日九小时、每周48小时。通过六个月后，第一阶段适用于未满十一岁的儿童。示例不计特殊补工，也未检验上学要求或完整作息。'),
   source('UK Parliament · enacted text','Factories Act 1834 · 4 & 5 Will. IV c. 1',
    'https://www.legislation.gov.uk/ukpga/Will4/4-5/1/pdfs/ukpga_18340001_en.pdf',
    'The amending Act clarifies the later 18- and 30-month phases and makes separate provision for silk mills. The example is limited to cotton spinning.',
    '修正法明确了此后十八个月和三十个月两个阶段的计时方法，并对丝厂另作规定。图例只讨论棉纺。'),
   source('UK Parliament · Living Heritage','The 1833 Factory Act · Factory Inspectors',
    'https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/',
    'This overview describes four inspectors and widespread evasion. Its eight-hour daily figure differs from the enacted text. The diagram follows section VIII.',
    '概述记载最初有四名监察员，规避规定的现象很普遍。文中所说每日八小时与颁布的正文有出入，图解采用第八条正文。')
  ]
 }
};
