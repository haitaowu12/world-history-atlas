// All-basin water surface in square kilometres. Micklin, table 1, rows
// labelled "all". The denominator is the tabulated figure, not its rounded
// value in the surrounding text. Each view is an independent observation.
const area=[67499,39734,7648];
const years=[1960,1989,2013];
const b=(en,zh)=>({en,zh});
const step=(en,zh,text,translation)=>({label:b(en,zh),caption:b(text,translation)});
const source=(publisher,title,url,evidenceNote,evidenceNoteZh)=>({url,title,publisher,evidenceNote,evidenceNoteZh,checkedAt:'2026-12-12'});
const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const line=(d,c,w,extra='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" ${extra}/>`;
const label=(x,y,value,sz,fill,anchor='start')=>
 `<text x="${x}" y="${y}" font-size="${sz}" fill="${fill}" font-weight="600" font-family="system-ui,sans-serif" text-anchor="${anchor}">${value}</text>`;
const ring=(r,c,extra='')=>`<circle cx="161" cy="154" r="${r}" fill="${c}" ${extra}/>`;
const trace='pathLength="1" class="fx-trace"';
function draw(index,uid,lang){
 const zh=lang==='zh',share=area[index]/area[0];
 // Disc *area* scales linearly with surface, so radius uses the square root.
 const r=123*Math.sqrt(share);
 const sea=`url(#${uid}sea)`,paper=`url(#${uid}paper)`;
 const pct=Math.round(share*1000)/10+'%';
 const heading=zh?'咸海':'Aral Sea';
 const rows=area.map((v,i)=>{
  const active=i===index,y=116+i*91,x=345,bar=254*v/area[0];
  const ink=active?'#fff9e9':'#17384c',accent=active?'#ffca78':'#277c94';
  return `<g>
    ${active?`<rect x="329" y="${y-38}" rx="11" width="286" height="78" fill="#14344b"/>`:''}
    ${label(x,y,years[i],24,ink)}
    ${label(599,y,v.toLocaleString('en-US'),28,ink,'end')}
    ${line(`M${x} ${y+21}h254`,active?'#46627a':'#d9cec1',8)}
    ${line(`M${x} ${y+21}h${bar}`,accent,8,active?trace:'')}
    ${active?`<circle cx="${x+bar}" cy="${y+21}" r="8" fill="${accent}" class="fx-pulse"/>`:''}
  </g>`;
 }).join('');
 // The patterned background carries no geographic information. Only the
 // coloured disc area and bar lengths encode measurements.
 return `<defs>
   <linearGradient id="${uid}paper" x1="0" y1="0" x2=".88" y2="1">
    <stop stop-color="#f4d8a6"/><stop offset="1" stop-color="#d2955b"/>
   </linearGradient>
   <linearGradient id="${uid}sea" x1="0" y1="0" x2=".36" y2="1">
    <stop stop-color="#70d2d0"/><stop offset=".5" stop-color="#178fa5"/><stop offset="1" stop-color="#0e426d"/>
   </linearGradient>
   <clipPath id="${uid}window">${ring(r,'#fff')}</clipPath>
   <clipPath id="${uid}frame">${ring(123,'#fff')}</clipPath>
  </defs>
  <rect width="640" height="360" fill="#fbf3e5"/>
  <path d="M0 0H317V360H0Z" fill="#f7e6c8"/>
  ${ring(123,paper)}
  <g clip-path="url(#${uid}frame)">
   ${repeat(27,i=>line(`M19 ${i*11+8}q62 -39 126 -3t157 -7`,'#fff3ce',1.5,'opacity=".42"'))}
   ${repeat(91,i=>`<circle cx="${39+(i*103)%248}" cy="${33+(i*i*11)%248}" r="${1+i%3*.5}" fill="#844920" opacity=".34"/>`)}
  </g>
  ${ring(r,sea)}
  <g clip-path="url(#${uid}window)">
   ${repeat(21,i=>{
     const d=`M14 ${i*13+25}q16 -8 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0`;
     return line(d,'#9de6de',2,'opacity=".38"')+
       (i%3===1?line(d,'#f4fcda',2.6,`opacity=".78" stroke-dasharray="6 98" stroke-dashoffset="${i*4}" class="fx-flow"`):'');
   })}
  </g>
  ${ring(r,'none','stroke="#fffbe7" stroke-width="3" '+trace)}
  ${ring(123,'none','stroke="#925830" stroke-width="2" stroke-dasharray="3 8"')}
  <g class="fx-rise">
   ${label(161,315,years[index]+'  ·  '+pct,27,'#16354b','middle')}
   ${label(161,342,zh?'占1960年水面面积':'of the 1960 area',20,'#6f4a2a','middle')}
  </g>
  ${label(345,35,heading,27,'#17384c')}
  ${label(345,62,zh?'水面面积（平方公里）':'Water area (km²)',21,'#76512e')}
  ${rows}`;
}
export const planetPlates={
 'aral-water-diversion':{
  draw,
  steps:[
   step('Start with the whole lake','从整片湖面看起',
    'In 1960 the Aral Sea covered 67,499 km². Its waters supported fishing and transport. The blue disc compares water area. The dotted ring marks the 1960 reference size, with no shoreline implied.',
    '1960年，咸海水面面积为67,499平方公里，渔业与航运都依靠这片水域。蓝色圆盘用面积作比较。虚线圈标出1960年的参考大小，图形不描绘湖岸。'),
   step('Add the two parts','把南北两部分加起来',
    'Diverting water from the Amu Darya and Syr Darya for irrigation reduced inflow. By 1989 the sea had split. The northern 2,804 km² and southern 36,930 km² together covered about 59% of the 1960 area.',
    '从阿姆河与锡尔河引水灌溉，流入咸海的水减少了。到1989年，湖面已分成两部分。北部2,804平方公里，南部36,930平方公里，合起来约为1960年面积的59%。'),
   step('Look beyond the total','总数之下，南北有别',
    'A satellite image from 19 October 2013 gave an estimated 7,648 km² across the basins. The northern lake had gained water after a dam was completed in 2005. In 2014 the eastern part of the southern lake went dry.',
    '据2013年10月19日的卫星图像估算，各片水面合计7,648平方公里。2005年大坝建成后，北部湖体水位回升。2014年，南部湖体的东侧却已干涸。')
  ],
  sources:[
   source('Philip Micklin','The Future of the Aral Sea · table 1, p. 9',
    'https://www.cawater-info.net/bk/water_land_resources_use/english/english_ver/pdf/micklin.pdf#page=9',
    'The table reports total surface area for 1960, 1989 and 19 October 2013. The last area was estimated from MODIS imagery. Percentages use the 1960 total. The bars and discs compare separate observations.',
    '表1列出1960年、1989年和2013年10月19日的水面总面积，最后一项由MODIS影像估算。百分比以1960年总面积为基准。条形与圆盘对比三个独立的观测时点。'),
   source('NASA Earth Observatory','World of Change · Shrinking Aral Sea',
    'https://science.nasa.gov/earth/earth-observatory/world-of-change/aral-sea/',
    'The image sequence and text link irrigation to reduced inflow and distinguish the post-2005 rise in the north from the eastern basin drying in the south in 2014.',
    '系列影像与说明将灌溉引水与入湖水量下降联系起来，并区分2005年后北部水位回升与2014年南部东侧干涸这两种变化。')
  ]
 }
};
