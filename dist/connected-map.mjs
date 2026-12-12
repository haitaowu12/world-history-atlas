import {b} from './connected-edition.mjs';

// Lines summarise exchanges. Geographic waypoints shape the diagrams only.
// No interpolation is used to assign a ship or an object to a dated location.
const pin=(lon,lat,en,zh,dx,dy,record)=>({p:[lon,lat],name:b(en,zh),dx,dy,record});
const manila=pin(120.98,14.59,'Manila','马尼拉',-8,43,'pacific-manila');
const mexico=pin(-99.9,16.85,'Acapulco','阿卡普尔科',-12,48,'pacific-acapulco');
const bay=pin(-122.93,38.01,'Drakes Bay','德雷克斯湾',10,-43,'pacific-san-agustin');
const guam=pin(144.7,13.4,'Guam','关岛',16,-45,'pacific-guam');
const pacific=[-169,24,181];
const coast=[[124,12],[126,14],[124,21],[135,33],[157,39],[-175,40],[-146,41],[-130,39]];
const source=(title,url)=>({title,url});
const winds=source('Guampedia · Stops along the Manila Galleon Trade Route','https://www.guampedia.com/stops-along-the-manila-galleon-trade-route/');
const galleon=source('The Met · The Manila Galleon Trade','https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815');
export const flows={
 pacific:[
  {name:b('Wreck · 1595','沉船 · 1595'),window:pacific,pins:[manila,bay],arcs:[[0,1,...coast]],story:'pacific-san-agustin',sources:[winds],
   caption:b('The San Agustín crossed from the Philippines. Its voyage ended at the bay in November 1595. The curve shows a sailing corridor. Its exact track is unknown.','圣奥古斯丁号从菲律宾横渡太平洋，1595 年 11 月在湾内失事。曲线示意航行带，实际航迹不详。')},
  {name:b('Goods east','货物向东'),window:pacific,pins:[manila,mexico],arcs:[[0,1,...coast,[-124,33],[-114,21]]],story:'pacific-crossing',sources:[winds,galleon],
   caption:b('On the regular eastern passage, ships sought westerlies farther north, then followed the American coast south. This is the broader trade, beyond the 1595 wreck.','常规东行航线先北上寻找西风，再沿美洲海岸南下。这里展示贸易网络，1595 年的失事船只并未走完这段航程。')},
  {name:b('Silver west','白银向西'),window:pacific,pins:[mexico,guam,manila],arcs:[[0,1,[-128,12],[-168,12],[165,12]],[1,2,[129,12],[124,12]]],story:'pacific-acapulco',sources:[winds,galleon],
   caption:b('Trade winds helped westbound ships carry silver at lower latitudes. Some ships stopped at Guam. A meeting at sea could be a trading opportunity for people approaching by canoe.','低纬度信风帮助载银船西行。部分船只停靠关岛，驾独木舟前来的人可以在海上交易。')}
 ],
 silver:[
  {name:b('Andes','安第斯'),window:[-70,-15,20],
   pins:[pin(-75,-12.79,'Huancavelica','万卡韦利卡',66,-49,'silver-huancavelica'),pin(-65.75,-19.60,'Potosí','波托西',85,-27,'silver-mountain'),pin(-69.89,-15.89,'Chucuito','丘奎托',-93,44,'silver-draft')],
   arcs:[[0,1,[-74,-14],[-71,-17],[-68,-19]],[2,1,[-67.8,-17]]],story:'silver-water',sources:[source('UNESCO · City of Potosí','https://whc.unesco.org/en/list/420/')],
   caption:b('The two connections had different costs. Mercury reached the mills from Huancavelica. Communities including Chucuito were compelled to supply workers. These lines indicate dependencies, with intermediate places omitted.','两种联系代价不同。万卡韦利卡供应汞，丘奎托等地则被迫提供劳动力。连线只表示依存关系，省略了中间地点。')},
  {name:b('Panama','巴拿马'),window:[-79.64,9.29,1.96],
   pins:[pin(-79.49,9,'Panamá Viejo','巴拿马老城',100,30,'silver-panama'),pin(-79.65,9.55,'Portobelo','波托韦洛',-78,-56,'silver-panama')],
   arcs:[[0,1,[-79.56,9.18],[-79.56,9.37]]],story:'silver-panama',sources:[],
   caption:b('From 1597, Portobelo was a Caribbean outlet for silver crossing from the Pacific side. Imagine unloading an entire cargo for the overland journey. The dashed line is a connection between ports, not a surveyed road.','自 1597 年起，波托韦洛成为白银从太平洋一侧转运到加勒比海的出口。想象整船货物卸下改走陆路的情形。虚线仅连接港口，未测绘道路。')},
  {name:b('Mexican silver','墨西哥白银'),window:[-101.65,21.08,11.4],
   pins:[pin(-102.57,22.77,'Zacatecas','萨卡特卡斯',-104,10,'silver-mexico'),pin(-99.13,19.43,'Mexico City','墨西哥城',-112,35,'silver-mexico')],
   arcs:[[0,1,[-101.25,21],[-100.4,20.57]],[1,0,[-100.4,20.1],[-101.7,20.95]]],story:'silver-mexico',
   sources:[source('UNESCO · Camino Real de Tierra Adentro','https://whc.unesco.org/en/list/1351/')],
   caption:b('Silver went south. Supplies moved north. The two arrows separate directions along a network of roads. A Mexican coin has a different history from one minted in Potosí.','白银南运，物资北上。两条箭头区分同一陆路网络的两个方向。墨西哥银币和波托西铸币的经历各异。')}
  ,{name:b('Asian silver','亚洲白银'),window:[123,25,48],
   pins:[pin(132.44,35.1,'Iwami','石见',68,16,'silver-iwami'),pin(120.98,14.6,'Manila','马尼拉',86,3,'silver-manila'),
    pin(119.4,26,'China coast','中国沿海',-4,72,'silver-manila'),pin(115.86,28.68,'Jiangxi','江西',-88,-28,'silver-china')],
   arcs:[[0,2,[129,33],[124,30]],[1,2,[119.6,18],[118.4,22]]],story:'silver-china',sources:[galleon],
   caption:b('Japanese silver reached China before the Manila trade began. The arrows compare two sources of supply and leave intermediate ports out. Jiangxi’s tax record tells us how much was due. It cannot identify the mine.','日本白银输入中国早于马尼拉大帆船贸易。箭头比较两种来源，省略了中途港口。江西的税收记录说明了应缴数额，无法确定白银来自哪座矿山。')}
 ],
 cotton:[
  {name:b('Asian markets','亚洲市场'),window:[104,15,84],pins:[
   pin(80.27,13.08,'Coromandel','科罗曼德尔',-25,49,'cotton-pattern'),
   pin(100.5,13.7,'Thailand','泰国',14,-48,'cotton-islands'),
   pin(110,-7,'Indonesia','印度尼西亚',80,-30,'cotton-islands'),
   pin(135.5,34.6,'Japan','日本',0,45,'cotton-pattern')],
   arcs:[[0,1,[88,5],[97,5]],[0,2,[84,1],[97,-6]],[0,3,[94,6],[104,0],[111,8],[122,22]]],story:'cotton-islands',
   sources:[source('The Met · 2011.44','https://www.metmuseum.org/art/collection/search/76091'),source('The Met · 44.71.2','https://www.metmuseum.org/art/collection/search/69670'),source('The Met · 2010.56','https://www.metmuseum.org/art/collection/search/74423')],
   caption:b('Indian makers supplied cloth for different markets in the 17th and 18th centuries. These regional links use museum attributions. They establish neither exact ports nor the origin of the later Toraja example.','十七、十八世纪的印度工匠面向不同市场生产棉布。区域联系依据博物馆的市场归属，无法确定具体港口或后来那件托拉查织物的产地。')},
  {name:b('Atlantic','大西洋'),window:[-48,40,112],pins:[pin(-90.07,29.95,'New Orleans','新奥尔良',32,-59,'cotton-atlantic'),pin(-3,53.41,'Liverpool','利物浦',-55,-62,'cotton-mills')],
   arcs:[[0,1,[-87,25],[-80,24],[-74,33],[-51,44],[-25,49],[-11,50],[-6,52]]],story:'cotton-atlantic',
   sources:[source('Johns Hopkins · Peabody research, p. 33','https://peabody.jhu.edu/wp-content/uploads/2024/06/George-Peabody-Research.pdf#page=33')],
   caption:b('Shipping records from 1853 connect New Orleans and Liverpool. They cannot trace the cotton picked by one person to a particular British mill.','1853 年货运记录把新奥尔良与利物浦联系起来，但不能把某个人采摘的棉花追踪到某家英国工厂。')},
  {name:b('Lancashire','兰开夏'),window:[-2.61,53.45,1.54],pins:[pin(-2.99,53.41,'Liverpool','利物浦',-35,52,'cotton-mills'),pin(-2.24,53.48,'Manchester','曼彻斯特',12,-56,'cotton-mills')],
   arcs:[[0,1,[-2.73,53.41],[-2.40,53.45]]],story:'cotton-mills',
   sources:[source('Science and Industry Museum · Revolution Manchester','https://www.scienceandindustrymuseum.org.uk/sites/default/files/2023-07/2703_REV_MAN_Move-LPG_DIGITAL_AW-compressed.pdf#page=11')],
   caption:b('The railway sped up the journey from the port to the mills. A faster inland connection could still leave families without work when supplies across the ocean fell.','铁路缩短了港口到工厂的运输时间。即使内陆交通加快，跨洋供应减少仍可能让工人家庭失去生计。')}
 ]
};
export const initialFlow=(key,index)=>key==='pacific'?(index===6?2:index===3?1:0):key==='silver'?(index===5?2:index===6?3:index===4?1:0):index<5?0:index-4;

const pathCache=new Map();
function backdrop(d3,land,[lon,lat,span]){
 // Centre the meridian before projecting. An eastbound line stays continuous at 180°.
 const projection=d3.geoEquirectangular().rotate([-lon,0]).center([0,lat])
   .scale(720/span*180/Math.PI).translate([360,210]).clipExtent([[0,0],[720,420]]);
 const detailed=!!land.detailed&&span<50;
 const key=[lon,lat,span,detailed].join('/');
 if(!pathCache.has(key)){
  const path=d3.geoPath(projection).digits(1);
  // A single opaque fill hides the administrative edges of the finer modern basemap.
  const surface=path(detailed?land.detailed:(land.coarse||land))||'',grid=path(d3.geoGraticule().step(span<3?[.2,.2]:span<25?[2,2]:[15,15])())||'';
  if(pathCache.size>36)pathCache.clear();
  pathCache.set(key,`<rect width="720" height="420" fill="#c8e1e6"/><path d="${surface}" fill="#f5e9cd" stroke="${detailed?'#f5e9cd':'#979681'}" stroke-width="1.3"/><path d="${grid}" fill="none" stroke="#4c7586" stroke-width=".75" opacity=".32"/>`);
 }
 return {projection,base:pathCache.get(key)};
}
export function networkSVG(d3,land,network,lang,selected=-1){
 const {projection:p,base}=backdrop(d3,land,network.window);
 const points=network.pins.map(pin=>p(pin.p));
 const arcs=network.arcs.map(([a,z,...via],i)=>{
  const path=d3.line().curve(d3.curveCatmullRom.alpha(.6))([points[a],...via.map(p),points[z]]);
  return `<g fill="none" stroke-linecap="round"><path d="${path}" stroke="white" stroke-width="7"/><path d="${path}" stroke="${i%2?'#185986':'#a03522'}" stroke-dasharray="11 7" stroke-width="4"/>
    <path d="${path}" class="cw-current" pathLength="1" stroke="#fff3b9" stroke-width="5" stroke-dasharray=".024 .976"/>
    <path id="cw-path-${i}" d="${path}" stroke="none"/><text font-size="25" font-weight="700" fill="${i%2?'#185986':'#a03522'}" stroke="white" stroke-width="3" paint-order="stroke"><textPath href="#cw-path-${i}" startOffset="52%">➤</textPath></text></g>`;
 }).join('');
 const pins=network.pins.map((pin,i)=>{
  const [x,y]=points[i],w=Math.max(90,(lang==='zh'?25:13)*pin.name[lang].length+28),tx=Math.max(w/2+7,Math.min(713-w/2,x+pin.dx)),ty=Math.max(28,Math.min(392,y+pin.dy));
  return `<g ${network.arcs.length?`data-network-pin="${i}"`:''}><path d="M${x} ${y}L${tx} ${ty}" stroke="#284659" stroke-width="2"/><circle cx="${x}" cy="${y}" r="12" fill="${i===selected?'#9b3825':'#162e44'}" stroke="white" stroke-width="4"/>
  <rect x="${tx-w/2}" y="${ty-21}" width="${w}" height="42" rx="9" fill="${i===selected?'#9b3825':'#162e44'}"/><text x="${tx}" y="${ty+8}" fill="white" font-size="23" font-weight="600" text-anchor="middle">${pin.name[lang]}</text></g>`;
 }).join('');
 return `<svg class="cw-art" viewBox="0 0 720 420" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${base}${arcs}${pins}</svg>`;
}

// For comparative readings pin one dated locality at a time. No implied journey.
export function placeSVG(d3,land,row,label,lang){
 const {lat,lon}=row.location;
 const geometry={window:[lon,Math.min(44,Math.max(-44,lat)),82],arcs:[],pins:[
  pin(lon,lat,label.en,label.zh,0,lat>42?55:-55,row.id)
 ]};
 return networkSVG(d3,land,geometry,lang,0);
}
