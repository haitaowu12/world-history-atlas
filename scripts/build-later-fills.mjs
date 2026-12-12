// Usage: node scripts/build-later-fills.mjs /path/to/historical-basemaps/geojson [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {normalizePolygonGeometry} from '../dist/map-geometry.mjs';

const root=fileURLToPath(new URL('../', import.meta.url));
const data=path.join(root,'dist/data'), input=process.argv[2], checkedAt='2026-12-12';
if(!input)throw Error('Supply the pinned historical-basemaps geojson directory');
const meta=JSON.parse(fs.readFileSync(path.join(data,'map-snapshots.json')));
const commit='da7a4b735ecef70aebdc9c73e409d8a2500d50f3';
if(meta.sourceCommit!==commit)throw Error('Reconcile historical source revision');
const ctx={};
vm.runInNewContext(fs.readFileSync(path.join(root,'dist/assets/d3.v7.9.0.min.js'),'utf8'),ctx);
const {d3}=ctx;
const source=(publisher,title,url,evidenceNote,evidenceNoteZh)=>({publisher,title,url,evidenceNote,evidenceNoteZh,checkedAt});
const uk='https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/';
const met='The Metropolitan Museum of Art',loc='Library of Congress',nz='Te Ara · Encyclopedia of New Zealand';
const evidence={
 union:source('UK Parliament','Act of Union 1707 · Key dates',uk+'act-of-union-1707/key-dates/','The change of monarch in 1603 did not merge the two kingdoms. Parliamentary union followed in 1707.','1603 年两国共戴一位君主，王国仍各自独立。两国议会于 1707 年合并。'),
 ireland:source('UK Parliament','Parliamentary union',uk+'parliamentandireland/overview/parliamentary-union/','The union with Ireland took effect on 1 January 1801.','与爱尔兰的合并于 1801 年 1 月 1 日生效。'),
 parliament:source('UK Parliament','Repeal',uk+'parliamentandireland/overview/repeal/','The account distinguishes Wales, Ireland and Scotland and notes common representation in the Cromwell period.','文中区分了威尔士、爱尔兰与苏格兰，并提到克伦威尔时期各地在同一议会中享有代表权。'),
 portugal:source(met,'Iberian Peninsula, 1600–1800','https://www.metmuseum.org/toah/ht/09/eusi.html','The chronology identifies the restoration of Portuguese rule in 1640.','年表记载葡萄牙于 1640 年恢复独立。'),
 iberia:source('Government of Portugal','Dia da Restauração da Independência','https://portugal.gov.pt/gc21/comunicacao/intervencoes/intervencao-do-ministro-da-defesa-nacional-jose-alberto-azeredo-lopes-no-dia-da-restauracao','The government describes six decades before the restoration of 1640.','政府资料介绍了 1640 年复国前的六十年。'),
 venice:source(met,'Italian Peninsula · regional chronologies','https://www.metmuseum.org/it/toah/ht/07/eust.html','The Republic of Venice timeline ends in 1797.','威尼斯共和国年表止于 1797 年。'),
 swiss:source('Swiss Federal Department of Foreign Affairs','Power sharing · The Swiss experience','https://www.eda.admin.ch/dam/eda/mehrsprachig/documents/publications/Politorbis/politorbis-45_EN.pdf#page=9','The historical table includes the 1513 accession of Appenzell.','历史年表记载了阿彭策尔于 1513 年加入邦联。'),
 helvetic:source('Presence Switzerland','Under French Rule (1798–1815)','https://www.aboutswitzerland.eda.admin.ch/dam/en/sd-web/erUEQMQU6Adn/fr-herrschaft_EN.pdf#page=1','The old confederation collapsed with the French invasion of 1798.','1798 年法国入侵，旧邦联随之瓦解。'),
 poland:source('Polish Ministry of Education · ZPE','W Rzeczypospolitej Obojga Narodów','https://zpe.gov.pl/pdf/P1BodpGVp#page=2','The timeline dates the Union of Lublin and the successive partitions of 1772, 1793 and 1795.','年表列出了卢布林联合及 1772、1793 和 1795 年的三次瓜分。'),
 polishWars:source('Polish History Museum','Lwów Vows of King John II Casimir','https://polishhistory.pl/lwow-vows-of-king-john-ii-casimir-1-april-1656/','War and revolt altered control across the Commonwealth from 1648 through 1667.','1648 至 1667 年间，战争和起义改变了联邦各地的实际控制情况。'),
 russia:source(loc,'Russia · A Country Study, map of expansion','https://tile.loc.gov/storage-services/master/frd/frdcstdy/ru/russiacountrystu00curt/russiacountrystu00curt.pdf#page=130','The expansion map distinguishes stages of Russian movement into Siberia.','扩张地图区分了俄罗斯向西伯利亚推进的不同阶段。'),
 peter:source(met,'Saint Petersburg','https://www.metmuseum.org/essays/saint-petersburg','Muscovy and the changes in Peter’s reign, including the founding of Saint Petersburg in 1703.','莫斯科公国与彼得在位时期的变革，包括 1703 年圣彼得堡的建立。'),
 japan:source(met,'Kyoto · Exhibition guide','https://www.metmuseum.org/exhibitions/listings/2019/kyoto-capital-artistic-imagination/exhibition-guide','The guide dates the establishment of the Tokugawa shogunate at Edo to 1603.','指南将德川幕府在江户的建立定于 1603 年。'),
 ezo:source('Hokkaido Government','北海道データブック2021 · あゆみ','https://www.pref.hokkaido.lg.jp/ss/tkk/databook/70712.html','The 1604 entry describes a grant over trade with Ezo. It does not establish control of the whole island.','1604 年条目记载了与虾夷地通商的特许，无法据此推定对全岛的控制。'),
 hapu:source(nz,'The Māori economy','https://teara.govt.nz/en/te-maori-i-te-ohanga-maori-in-the-economy/page-1','Whānau and hapū organized economic activity. The account discusses pā from the sixteenth century.','毛利人的大家庭（whānau）和亲族群体（hapū）组织经济活动。文中还介绍了十六世纪以来的设防聚落（pā）。'),
 maori:source(nz,'Taupori Māori · Māori population change','https://teara.govt.nz/en/taupori-maori-maori-population-change/print','The estimates cover settlement and the period to 1840.','估算涵盖早期定居至 1840 年的时期。'),
 hawaii:source('US National Park Service','Kamehameha Birth Site · National Register nomination','https://npgallery.nps.gov/pdfhost/docs/NHLS/Text/66000284.pdf#page=6','Unification by 1810 and the nineteenth-century kingdom.','资料介绍了截至 1810 年的统一过程和十九世纪的王国。'),
 haiti:source(loc,'Haiti · Historical chronology','https://www.loc.gov/aba/publications/FreeLCC/LCC_E-F2024TEXT.pdf#page=464','The periodization separates independence in 1804, divided rule and the extension to Santo Domingo in 1822.','分期区分了 1804 年独立、分治与 1822 年统治扩及圣多明各的阶段。'),
 hispaniola:source(loc,'Dominican Republic and Haiti · Country Studies','https://tile.loc.gov/storage-services/master/frd/frdcstdy/do/dominicanrepubli00metz/dominicanrepubli00metz.pdf#page=53','The historical setting dates Haitian rule in Santo Domingo to 1822–1844.','历史背景资料将海地统治圣多明各的时期定为 1822 至 1844 年。'),
 italy:source('US Office of the Historian','Italy · Diplomatic history','https://history.state.gov/countries/italy','The overview identifies the incorporation of Venetia and Rome by 1871.','概述指出，到 1871 年，威尼西亚和罗马已并入意大利。'),
 belgium:source('Government of Luxembourg','About the history of Luxembourg','https://luxembourg.public.lu/dam-assets/publications/a-propos-de-l-histoire-du-luxembourg/about-the-history-of-luxembourg-en.pdf#page=15','The western part of Luxembourg became a Belgian province in 1839.','卢森堡西部于 1839 年成为比利时的一个省。'),
 norway:source('Storting','The Storting and Democracy','https://www.stortinget.no/globalassets/pdf/brosjyrer---plakater/hovedbrosjyre-div-spraak---arkiv/2024/the-storting-and-democracy_2024_english_uu.pdf#page=11','The 1814 settlement united two kingdoms under one monarch.','1814 年的安排使两个王国共戴一位君主。'),
};

const series=[];
function add(key,en,zh,refs,enNote,zhNote,stages,kind='polity'){
 for(const [year,rawName,start,end,parts] of stages){
  series.push({key,name:{en,zh},refs:refs.split(' '),enNote,zhNote,year,rawName,start,end,parts,kind});
 }
}
// When the source groups islands, take only the listed whole polygon components.
// Source file digests bind these zero-based indices to specific geometries.
add('scotland','Scotland','苏格兰','union parliament',
 'The crowns came together in 1603. The outlines distinguish the two regions through the civil wars and the Cromwell period, before parliamentary union in 1707. Small islands and the Firth of Forth are generalized.',
 '1603年两地共戴一君。地图在内战及克伦威尔时期仍区分两个地区，止于1707年议会合并之前。小岛及福斯湾有所简化。',
 [[1500,'Scotland',1501,1599],[1600,'Scotland',1600,1649],[1650,'Scotland',1650,1699],[1700,'Scotland',1700,1706]]);
add('england','England and Wales','英格兰和威尔士','union parliament',
 'Only the mainland component of the source grouping is shown. Its outline continues through the changes of government in the seventeenth century.',
 '从来源合组中仅取大不列颠岛上的主体部分，作为十七世纪政体变动期间的区域参照。',
 [[1650,'England and Ireland',1603,1699,[2]],[1700,'England and Ireland',1700,1706,[2]]]);
add('ireland','Ireland','爱尔兰','ireland parliament',
 'The island has a separate outline up to the parliamentary union of 1801. A single colour cannot describe conquest, plantations, ownership or local power.',
 '爱尔兰岛在1801年议会合并前单列。单一色块不能说明征服、殖民垦殖、土地归属或地方权力。',
 [[1650,'England and Ireland',1603,1706,[0]],[1715,'Kingdom of Ireland',1707,1800]]);
add('great-britain','Great Britain','大不列颠','union ireland',
 'The source calls this the United Kingdom. The label follows the union of England and Scotland in 1707, before the union with Ireland in 1801.',
 '来源称联合王国。这里按1707年英格兰与苏格兰合并后的名称标作大不列颠，止于1801年与爱尔兰合并之前。',
 [[1715,'United Kingdom',1707,1800]]);
add('portugal','Portugal','葡萄牙','portugal iberia',
 'The mainland outline excludes overseas possessions. Portugal and Spain shared monarchs from 1580 until the restoration in 1640.',
 '仅标出欧洲大陆部分，海外领地另计。1580年至1640年复国之前，葡萄牙与西班牙共戴一君。',
 [[1500,'Portugal',1501,1579],[1600,'Portugal',1580,1639]]);
add('venice','Venice · mainland reference','威尼斯及其大陆腹地','venice',
 'This view follows Venice and the nearby mainland, leaving out the republic’s changing maritime possessions. It stops before the fall of the republic in 1797.',
 '以威尼斯及其大陆腹地为参照，未收录各时期的海上属地。止于1797年共和国覆亡之前。',
 [[1600,'Venice',1501,1649],[1650,'Venice',1650,1714],[1715,'Venice',1715,1796,[0]]]);
add('switzerland','Old Swiss Confederation','旧瑞士邦联','swiss helvetic',
 'The source groups the confederates on one map. The cantons and their allies held different rights. The French invasion ended this political arrangement in 1798.',
 '图中合并标色，各州与盟友的权利并不相同。1798年法国入侵结束了这一政治体制。',
 [[1600,'Swiss Confederation',1513,1649],[1650,'Swiss Confederation',1650,1714],[1715,'Swiss Confederation',1715,1782],[1783,'Swiss Confederation',1783,1797]]);
add('poland-lithuania','Polish–Lithuanian Commonwealth','波兰立陶宛联邦','poland polishWars',
 'The union dates from 1569. The earlier outline omits isolated northern fragments. War and revolt altered the eastern lands. The 1783 reference follows the first partition and ends before the second.',
 '联邦成立于1569年。早期轮廓略去北方孤立碎片，东部地区受战争与起义影响。1783年参照用于第一次瓜分之后、第二次瓜分之前。',
 [[1600,'Poland-Lithuania',1569,1647,[0]],[1700,'Polish–Lithuanian Commonwealth',1668,1714],[1715,'Polish–Lithuanian Commonwealth',1715,1771],[1783,'Poland',1772,1792]]);
add('muscovy','Tsardom of Russia','俄罗斯沙皇国','russia peter',
 'The 1600, 1650 and 1700 maps show different stages of expansion across Siberia. The colour groups a broad source footprint. It cannot show the reach of individual forts or Indigenous authority.',
 '1600、1650及1700年地图记录向西伯利亚扩张的不同阶段。色块概括来源所绘范围，无法表示各堡寨的势力所及或原住民的实际管辖。',
 [[1600,'Tsardom of Muscovy',1600,1649],[1650,'Tsardom of Muscovy',1650,1699],[1700,'Tsardom of Muscovy',1700,1714]]);
add('tokugawa','Tokugawa Japan','德川日本','japan ezo',
 'Honshu, Shikoku and Kyushu give regional context for the shogunate established in 1603. The map omits Hokkaido. Matsumae’s trade privileges do not establish island-wide control.',
 '以本州、四国、九州为1603年建立的幕府提供区域参照。松前享有贸易特权，不能据此推定其控制北海道全岛，故未涂绘该岛。',
 [[1650,'Tokugawa shogunate',1603,1699,[0,1,2]]]);
add('maori-region','Māori communities · Aotearoa','奥特亚罗瓦的毛利社群','hapu maori',
 'The island outlines locate many communities. Whānau and hapū organized work and exchange. The shading shows neither iwi boundaries nor a single state. Māori history continues beyond this display interval.',
 '岛屿轮廓标示众多社群所在，家族和氏族组织劳动与交换。色块不划分部族领地，也不代表统一国家。毛利人的历史延续至此时段之后。',
 [[1500,'Maori',1501,1599],[1600,'Maoris',1600,1699],[1700,'Maori',1700,1782],[1783,'Māori',1783,1814],[1815,'Maori',1815,1839]],'culture');
add('hawaii-kingdom','Kingdom of Hawaiʻi','夏威夷王国','hawaii',
 'The source depicts selected islands after unification in 1810. Some smaller islands are absent. The kingdom continued after the last year shown here.',
 '显示1810年统一后来源收录的部分岛屿，略去若干小岛。王国在本段显示期之后依然存在。',
 [[1815,'Kingdom of Hawaii',1810,1877],[1878,'Kingdom of Hawaii',1878,1885]]);
add('haiti','Haiti','海地','haiti hispaniola',
 'The western outline does not distinguish the northern and southern governments. The period of Haitian rule in Santo Domingo is excluded because it would require a different footprint.',
 '西部轮廓不区分当时的南北政权。海地统治圣多明各期间的范围不同，故不在那段时期使用此图。',
 [[1815,'Haiti',1804,1821],[1878,'Haiti',1844,1885]]);
add('belgium','Belgium','比利时','belgium',
 'The reference begins with the 1839 division of Luxembourg. Belgium had declared independence earlier.',
 '本参照始于1839年卢森堡分割，比利时在此之前已宣布独立。',[[1878,'Belgium',1839,1885]]);
add('italy','Kingdom of Italy','意大利王国','italy',
 'This post-unification reference includes Venetia and Rome. It retains the mainland, Sardinia and Sicily components of the source.',
 '这一统一后的参照包括威尼托与罗马，保留来源中的大陆、撒丁岛和西西里岛部分。',
 [[1878,'Italy',1871,1885,[0,1,2]]]);
add('sweden-norway','Sweden and Norway · union','瑞典与挪威联合王国','norway',
 'Two kingdoms shared a monarch under the 1814 settlement. Only the Scandinavian mainland component is selected. The colour does not distinguish internal boundaries.',
 '1814年安排下两国共戴一君。仅取斯堪的纳维亚大陆部分，色块不区分内部边界。',
 [[1815,'Sweden–Norway',1815,1885,[0]]]);

const raw=new Map();
function layer(year){
 if(raw.has(year))return raw.get(year);
 const file='world_'+year+'.geojson',hash=meta.snapshots.find(s=>s.year===year&&s.file===file)?.sourceSha256;
 const bytes=fs.readFileSync(path.join(input,file));
 if(!hash||createHash('sha256').update(bytes).digest('hex')!==hash)throw Error('Wrong pinned source: '+file);
 const features=JSON.parse(bytes).features;
 raw.set(year,features);
 return features;
}
const round=coords=>typeof coords[0]==='number'?coords.slice(0,2).map(n=>+n.toFixed(4)):coords.map(round);
const records=series.map(({key,name,refs,enNote,zhNote,year,rawName,start,end,parts,kind})=>{
 const matches=layer(year).filter(f=>f.properties.NAME===rawName);
 if(matches.length!==1)throw Error('Source selection changed: '+rawName+' '+year);
 const f=matches[0],g=f.geometry;
 if(parts&&(g.type!=='MultiPolygon'||parts.some(i=>!g.coordinates[i])))throw Error('Missing components '+rawName);
 const geometry=normalizePolygonGeometry({type:g.type,coordinates:round(parts?parts.map(i=>g.coordinates[i]):g.coordinates)},d3.geoArea);
 const feature={type:'Feature',geometry};
 if(!(d3.geoArea(feature)>0&&d3.geoArea(feature)<2*Math.PI))throw Error('Invalid area '+key);
 const url=meta.sourceRepository+'/blob/'+commit+'/geojson/world_'+year+'.geojson';
 const independent=refs.map(k=>evidence[k]);
 const note={en:enNote,zh:zhNote};
 const contextNote={en:'Dated geographic context. Borders and control could change within this interval.',zh:'此处按来源年份提供地理参照，时段内的边界与实际控制可能变化。'};
 const color=['#89b4d8','#ceab79','#91b9a9','#b09bc7','#d69b95','#8abdc5','#b5bd87','#b9a6a2'][[...key].reduce((n,c)=>n+c.charCodeAt(0),0)%8];
 feature.properties={id:'extra-later-'+year+'-'+key,polityId:key,name,kind,year,sourceYear:year,color,
  sourceNames:[rawName],sourceAuthorities:[f.properties.SUBJECTO].filter(Boolean),
  ...(parts?{sourceComponents:parts}:{}),geometrySource:url,sourceDataset:'historical-basemaps-later-context',
  sourceCommit:commit,license:'GPL-3.0-only',review:'bounded-chronology-and-regional-context',
  geometryReview:'dated-source-outline-with-explicit-coverage-limits',note,
  sources:[source('André Ourednik and contributors','Historical Basemaps · '+year,url,
   'Pinned polygon data with four-decimal rounding and spherical winding.'+(parts?' Retained source polygon indices (zero-based) '+parts.join(', ')+'.':''),
   '采用固定版本的多边形数据，坐标保留四位小数，并按球面多边形的环向排列。'+(parts?'原图保留的多边形编号（从零起算）为 '+parts.join('、')+'。':'')),...independent],
  contextValidity:{start,end,backwardReviewed:start<year,reviewedAt:checkedAt,evidence:independent.map(e=>e.url),note:contextNote}};
 return feature;
});
const serialize=features=>JSON.stringify({type:'FeatureCollection',name:'Later regional references',license:'GPL-3.0-only',sourceCommit:commit,features})+'\n';
let number=0;
const write=rows=>{
 const file='later-fills-'+String(++number).padStart(2,'0')+'.geojson',text=serialize(rows);
 if(Buffer.byteLength(text)>=430000)throw Error('Layer exceeds transport budget');
 if(process.argv.includes('--check')){
   if(fs.readFileSync(path.join(data,file),'utf8')!==text)throw Error('Unexpected later geometry: '+file);
 }else fs.writeFileSync(path.join(data,file),text);
 console.log(file,rows.length,Buffer.byteLength(text),createHash('sha256').update(text).digest('hex'));
};
let batch=[];
for(const f of records.sort((a,b)=>a.properties.year-b.properties.year)){
 if(batch.length&&Buffer.byteLength(serialize([...batch,f]))>=430000){write(batch);batch=[];}
 batch.push(f);
}
if(batch.length)write(batch);
