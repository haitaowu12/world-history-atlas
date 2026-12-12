// Independent reader supplement. The V19 collection and its manifests remain reproducible.
// node scripts/build-early-fills.mjs <historical-basemaps/geojson> [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {normalizePolygonGeometry} from '../dist/map-geometry.mjs';
import {validYear,formatYear} from '../dist/core.mjs';

const input=process.argv[2];
if(!input||input.startsWith('--'))throw Error('Supply the pinned historical-basemaps geojson directory.');
const root=fileURLToPath(new URL('../',import.meta.url));
const meta=JSON.parse(fs.readFileSync(path.join(root,'dist/data/map-snapshots.json'),'utf8'));
const sourceCommit='da7a4b735ecef70aebdc9c73e409d8a2500d50f3';
if(meta.sourceCommit!==sourceCommit)throw Error('Review the new basemap revision before rebuilding.');
const context={};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/assets/d3.v7.9.0.min.js'),'utf8'),context);
const {d3}=context;
const date='2026-12-12',met='The Metropolitan Museum of Art';
const b=(en,zh)=>({en,zh});
const evidence=(title,url,evidenceNote,evidenceNoteZh,publisher=met)=>({title,url,publisher,checkedAt:date,evidenceNote,evidenceNoteZh});
const entries=[
 {
  key:'adena-region',alias:'Adena Culture',name:b('Adena · Ohio Valley','阿德纳文化 · 俄亥俄河谷'),witness:[-82.99,39.36],
  stages:[[-500,-500,-201],[-200,-200,-1]],
  note:b('The Adena Mound near Chillicothe gives its name to an archaeological tradition. Communities built mounds along several rivers. The switch to the Hopewell layer is a choice of map focus. These traditions overlapped.',
   '奇利科西附近的阿德纳土丘给这一考古文化命名。多个河谷的社群都曾筑丘。地图此后转向霍普韦尔文化，两者在时间上有重叠。'),
  sources:[evidence('Brad Lepper · The Adena Pipe','https://www.ohiohistory.org/wp-content/uploads/2022/03/Timeline-2012-Adena-Pipe-Brad-Lepper.pdf#page=2',
   'The author places the Scioto Valley mound within an archaeological tradition dating roughly from 800 BCE to 100 CE.','作者将赛欧托河谷的遗址置于约公元前800年至公元100年的考古文化中。','Ohio History Connection')]
 },
 {
  key:'hopewell-region',alias:'Hopewell Culture',name:b('Hopewell networks','霍普韦尔文化交流圈'),witness:[-83,39.36],
  stages:[[100,1,199],[200,200,400]],
  note:b('People gathered to build earthworks along Ohio rivers. Shared practices connected many communities well beyond those sites. This broad outline cannot locate the outer limits of those exchanges.',
   '人们聚集在俄亥俄一带的河流沿岸修筑土木工程。共同的习俗联系着远方的社群，图中范围无法界定交流的最远边界。'),
  sources:[evidence('Hopewell Culture · Site history','https://parkplanning.nps.gov/showFile.cfm?projectID=59960&sfid=236770#page=13',
   'The park describes the Ohio earthworks from 1–400 CE and the wider interaction network.','资料介绍公元1至400年俄亥俄一带的土筑遗址及跨地区交流网络。','US National Park Service')]
 },
 {
  key:'monte-alban-region',alias:'Monte Albán',name:b('Monte Albán · Oaxaca valleys','阿尔班山 · 瓦哈卡河谷'),witness:[-96.77,17.04],
  stages:[[-300,-300,-1],[100,1,299],[300,300,599]],
  note:b('A hilltop centre drew people from settlements on the valley floor. The outline groups surrounding valleys. The reach of the city changed over time.',
   '山顶中心吸引了原先居住在谷地的人们。轮廓概括周边河谷，城市影响所及的地区曾多次变化。'),
  sources:[evidence('Mexico, 1000 BCE–1 CE','https://www.metmuseum.org/toah/ht/04/cam.html','The chronology places the rise of Monte Albán around 500 BCE.','年代资料将阿尔班山的兴起置于约公元前500年。'),
    evidence('Mexico, 500–1000 CE','https://www.metmuseum.org/toah/ht/06/cam.html','The city-state chronology extends beyond the sixth century.','该城邦的年代序列延续至六世纪以后。')]
 },
 {
  key:'teotihuacan-region',alias:'Teotihuacan',name:b('Teotihuacan · central highlands','特奥蒂瓦坎 · 墨西哥中部高地'),witness:[-98.84,19.69],
  stages:[[100,100,299],[300,300,549]],
  note:b('Teotihuacan grew into a major city in a valley northeast of today’s Mexico City. This regional shape extends beyond the built city and cannot measure the reach of its merchants.',
   '特奥蒂瓦坎在今墨西哥城东北的河谷中发展为大城市。图示范围大于当时的建成区，也无法反映商人的活动范围。'),
  sources:[evidence('Pre-Hispanic City of Teotihuacan','https://whc.unesco.org/en/list/414/','UNESCO locates the city and describes its development between the first and seventh centuries CE.','联合国教科文组织说明城市的位置及其在公元一至七世纪的发展。','UNESCO World Heritage Centre')]
 },
 {
  key:'moche-region',alias:'Moche',name:b('Moche · north coast of Peru','莫切文化 · 秘鲁北海岸'),witness:[-79.01,-8.1],
  stages:[[200,200,399],[400,400,599]],
  note:b('Moche potters made vessels in the form of ceremonial buildings. The source groups many coastal valleys in a single band and generalizes its southern edge. Different valleys had different histories.',
   '莫切陶工把祭祀建筑的形态融入陶器。来源将多个沿海河谷概括为一条狭长地带，南缘尤其粗略。各河谷的发展历程并不相同。'),
  sources:[evidence('Architectural Vessel · Moche','https://www.metmuseum.org/art/collection/search/308415','The museum places Moche culture on the north coast from about 200 to 800 CE.','馆方将莫切文化置于公元约200至800年的北海岸。')]
 },
 {
  key:'nasca-region',alias:'Nazca',name:b('Nasca · south coast of Peru','纳斯卡文化 · 秘鲁南海岸'),witness:[-75.12,-14.81],
  stages:[[300,201,399],[400,400,599]],
  note:b('The painted vessels of the Nasca circulated in Peru’s southern valleys. The map switches focus from Paracas to Nasca at this location. Their material traditions overlapped.',
   '纳斯卡彩陶在秘鲁南部的河谷中流传。地图在这里从帕拉卡斯转到纳斯卡，两种物质文化在时间上有重叠。'),
  sources:[evidence('Bottle with female figure · Nasca','https://www.metmuseum.org/art/collection/search/319800','Early and middle centuries of the first millennium CE on Peru’s south coast.','秘鲁南海岸，公元第一个千年的早期至中期。'),
    evidence('Peruvian Featherworks · Nasca Culture','https://resources.metmuseum.org/resources/metpublications/pdf/Peruvian_Featherworks_Art_of_the_Precolumbian_Era.pdf#page=30','Nasca and Paracas overlapped in some southern valleys.','纳斯卡与帕拉卡斯在部分南部河谷有重叠。')]
 },
 {
  key:'etruria-region',alias:'Etrurians',name:b('Etruscan cities · central Italy','伊特鲁里亚诸城 · 意大利中部'),witness:[11.758,42.24],
  stages:[[-500,-500,-401],[-400,-400,-397]],
  note:b('Cities such as Tarquinia shared cultural traditions. This reference shows central Etruria and stops before the Roman capture of Veii. Etruscan culture continued.',
   '塔尔奎尼亚等城市拥有共同的文化传统。此处显示伊特鲁里亚中部，截止于罗马攻占维爱之前。伊特鲁里亚文化仍在延续。'),
  sources:[evidence('Etruscan Art','https://www.metmuseum.org/essays/etruscan-art','Identifies the Arno and Tiber as landmarks of the central region.','说明以阿尔诺河与台伯河为参照的核心地区。'),
    evidence('Etruscan Art in The Metropolitan Museum · Classical Period','https://resources.metmuseum.org/resources/metpublications/pdf/Etruscan_Art_in_The_Metropolitan_Museum.pdf#page=161','The siege of Veii ended in 396 BCE.','维爱之围于公元前396年结束。')]
 },
 {
  key:'nabataea',alias:'Nabatean Kingdom',name:b('Nabataean kingdom','纳巴泰王国'),kind:'polity',witness:[35.444,30.328],
  stages:[[-100,-100,-2],[-1,-1,99],[100,100,105]],
  note:b('Caravan routes met at Petra. Roman influence grew before the kingdom became part of the province of Arabia in 106 CE. Trade routes crossed the edges of this outline.',
   '商队的路线在佩特拉交汇。罗马的影响逐渐增强，公元106年王国被并入罗马的阿拉伯行省。贸易路线延伸到图示范围之外。'),
  sources:[evidence('Petra · NHK World Heritage 100','https://whc.unesco.org/en/documents/6455','Petra flourished in the first century BCE.','佩特拉在公元前一世纪繁荣发展。','UNESCO World Heritage Centre'),
    evidence('Nabataean Kingdom and Petra','https://www.metmuseum.org/essays/nabataean-kingdom-and-petra','The account dates incorporation into Roman Arabia to 106 CE.','资料将并入罗马阿拉伯行省的时间定为公元106年。')]
 },
 {
  key:'yamato-region',alias:'Yamato',name:b('Yamato · court and regional ties','大和王权与区域联系'),witness:[135.84,34.47],
  stages:[[500,500,599],[600,600,644]],
  note:b('The court near Nara was one centre of power. The source groups communities on several islands, including parts of Kyushu beyond the area of control described in the written account. Read the shading as a regional guide.',
   '奈良附近的朝廷是权力中心之一。来源合并了数岛上的社群，九州部分地区还超出文字资料所述的控制范围。颜色仅作区域参照。'),
  sources:[evidence('Kofun Period','https://www.metmuseum.org/essays/kofun-period-ca-3rd-century-538','Describes Yamato power on Honshu and in northern Kyushu by the late fifth century.','叙述五世纪末大和势力在本州及九州北部的情况。'),
    evidence('Asuka and Nara Periods','https://www.metmuseum.org/essays/asuka-and-nara-periods-538-794','Locates the court in the Asuka area near Nara.','将朝廷所在置于奈良附近的飞鸟地区。'),
    evidence('Excerpts from the Reform Edict of Taika','https://afe.easia.columbia.edu/ps/japan/taika.pdf#page=1','The map ends this window before the Taika era began in 645.','此处展示时段截至645年大化年号开始之前。','Columbia University · Asia for Educators')]
 },
 {
  key:'visigoth-iberia',alias:'Visigothic Kingdom',name:b('Visigothic kingdom · Toledo','西哥特王国 · 托莱多'),kind:'polity',witness:[-4.025,39.856],
  stages:[[600,589,623]],
  note:b('The Third Council of Toledo in 589 marked a new phase in the kingdom. The coastal districts under Byzantine rule changed during this period. The map stops before the end of Byzantine control in the south.',
   '589年的第三次托莱多会议标志着王国进入新阶段。拜占庭控制的沿海地区时有变化，本图截止于拜占庭失去南部据点之前。'),
  sources:[evidence('The Catholic Visigothic kingdom','https://www.cambridge.org/core/books/abs/new-cambridge-medieval-history/catholic-visigothic-kingdom/50F2F89D5311F988C12976843EDB2ED9','The chapter summary identifies the council of 589.','章节摘要说明589年会议的意义。','Cambridge University Press'),
    evidence('Chronology · Suinthila','https://assets.cambridge.org/97805218/37491/excerpt/9780521837491_excerpt.pdf#page=6','The chronology dates the expulsion of Byzantine forces to 624.','年代资料将拜占庭军队被逐出一事定于624年。','Cambridge University Press')]
 },
 {
  key:'aghlabids',alias:'Aghlabid Emirate',name:b('Aghlabid Ifriqiya','伊弗里基亚 · 阿格拉布王朝'),kind:'polity',witness:[10.096,35.675],
  stages:[[800,800,899],[900,900,908]],
  note:b('The Abbasid caliph appointed Ibrahim ibn al-Aghlab governor in 800. His son succeeded him. The outline focuses on the North African province and omits the history of rule in Sicily.',
   '800年，阿拔斯哈里发任命易卜拉欣·伊本·阿格拉布为总督，其子后来继任。这里的轮廓侧重北非行省，未展示西西里岛的统治变迁。'),
  sources:[evidence('Antonia Bosanquet · Changing Patterns of Rebellion in Aghlabid Ifrīqiya','https://www.cambridge.org/core/books/abs/between-rebels-and-rulers-in-the-early-islamicate-world/changing-patterns-of-rebellion-in-aghlabid-ifriqiya/36CE0E7F1CD10B819FD4113C882C0CEE','The published introduction covers the 800 appointment and Fatimid conquest in 909.','公开导言介绍800年的任命与909年法蒂玛王朝的征服。','Cambridge University Press')]
 },
 {
  key:'cordoba-emirate',alias:'Emirate of Córdoba',name:b('Emirate of Córdoba','科尔多瓦埃米尔国'),kind:'polity',witness:[-4.777,37.888],
  stages:[[800,756,899],[900,900,928]],
  note:b('Córdoba was the political centre of the Umayyad emirate in Iberia. The northern frontier shifted. This period ends before the proclamation of the caliphate in 929.',
   '科尔多瓦是伊比利亚半岛上倭马亚埃米尔国的政治中心。北部边界时有变动。此处展示时段截止于929年宣布建立哈里发国之前。'),
  sources:[evidence('The Art of the Umayyad Period in Spain','https://www.metmuseum.org/essays/the-art-of-the-umayyad-period-in-spain-711-1031','The essay distinguishes the emirate from the caliphate beginning in 929.','文章区分埃米尔国时期与929年开始的哈里发国时期。')]
 }
];

const raw=new Map();
function sourceAt(year) {
 if(raw.has(year))return raw.get(year);
 const file='world_'+(year<0?'bc'+(-year):year)+'.geojson';
 const known=[...meta.snapshots,...meta.contextSourceFiles].find(s=>s.file===file&&s.year===year);
 const bytes=fs.readFileSync(path.join(input,file));
 const digest=createHash('sha256').update(bytes).digest('hex');
 if(!known||known.sourceSha256!==digest)throw Error('Unpinned geometry: '+file);
 const url=meta.sourceRepository+'/blob/'+sourceCommit+'/geojson/'+file;
 const source={url,features:JSON.parse(bytes).features};
 raw.set(year,source);
 return source;
}
const round=xs=>typeof xs[0]==='number'?xs.slice(0,2).map(v=>+v.toFixed(4)):xs.map(round);
const colors=['#b06c61','#82975a','#a88c48','#6c8f9c','#a77c9a','#7e9b82','#b08b66','#8b85aa','#709e98','#ad7782'];
const features=entries.flatMap(({key,alias,name,kind='culture',witness,stages,note,sources},i)=>stages.map(([year,start,end])=>{
 if(![year,start,end].every(validYear)||year<start||year>end)throw Error('Invalid date interval: '+key);
 const data=sourceAt(year),rows=data.features.filter(f=>f.properties.NAME===alias);
 if(rows.length!==1)throw Error('Ambiguous geometry: '+alias+' in '+year);
 const g=rows[0].geometry;
 const geometry=normalizePolygonGeometry({...g,coordinates:round(g.coordinates)},d3.geoArea);
 const scope=b('The colour locates an approximate cultural region. It cannot establish political control or a single shared identity.','颜色表示大致文化区域，不能据此推定政治管辖范围或单一身份认同。');
 if(kind==='polity')Object.assign(scope,b('The colour shows a dated regional reference. Local control and frontiers changed within the display period.','颜色表示有年代依据的区域参照。当地控制与边界在此时段内曾有变化。'));
 const p={id:'extra-'+key+'-'+(year<0?'bc'+(-year):year),polityId:key,year,sourceYear:year,name,color:colors[i%colors.length],kind,
  sourceNames:[alias],sourceAuthorities:[rows[0].properties.SUBJECTO].filter(Boolean),geometrySource:data.url,
  sourceDataset:'historical-basemaps-early-context',sourceCommit,license:'GPL-3.0-only',attribution:'André Ourednik and Historical Basemaps contributors',
  review:'chronology-and-source-geography',geometryReview:'dated-source-outline-with-explicit-coverage-limits',note,
  sources:[evidence('Historical Basemaps · '+formatYear(year,'en'),data.url,'Source outline for '+alias+'. Coordinates rounded to four decimal places and ring winding normalized for D3.','保留来源轮廓，坐标取小数点后四位，环方向按D3规则调整。','André Ourednik and contributors'),...sources],
  contextValidity:{start,end,backwardReviewed:start<year,reviewedAt:date,evidence:sources.map(s=>s.url),note:scope},scopeNote:scope};
 const f={type:'Feature',properties:p,geometry};
 if(!(d3.geoArea(f)>0&&d3.geoArea(f)<2*Math.PI&&d3.geoContains(f,witness)))throw Error('Invalid regional reference: '+p.id);
 return f;
}));
const collection={type:'FeatureCollection',name:'Early regional references',sourceCommit,license:'GPL-3.0-only',features};
const file=path.join(root,'dist/data/early-fills.geojson'),text=JSON.stringify(collection)+'\n';
if(Buffer.byteLength(text)>=430000)throw Error('Split the layer before release.');
if(process.argv.includes('--check')){
 if(fs.readFileSync(file,'utf8')!==text)throw Error('The early reference layer differs from its pinned inputs.');
}else fs.writeFileSync(file,text);
console.log(entries.length,'regional identities,',features.length,'references,',raw.size,'pinned sources,',Buffer.byteLength(text),'bytes.');
