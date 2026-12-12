// node scripts/build-medieval-fills.mjs <historical-basemaps/geojson> [--check]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {normalizePolygonGeometry} from '../dist/map-geometry.mjs';

const commit='da7a4b735ecef70aebdc9c73e409d8a2500d50f3',checkedAt='2026-12-12';
const hashes={
  1000:'2140776fd7888c1d4a30e8f6debdaf56192cdf49587f3b6bb67841930ca82d29',
  1100:'8b038ee5ec8f032d01a67293e7cf08b7bd3ed58e00defc06af9144e67e708a86',
  1200:'2d6913ecedb38e269e41d249c87874d81e3e8d7351754821f57e627442d91525',
  1279:'839f48f61d984dd58f70f312dfe626c3988d4d4822e78d68a123fd0784e852e2',
  1300:'a27985e60d936611d7933f0c30f1b52c36ef4a17225dfac25fb96abe40fa496f',
  1400:'c6b0efcb42d9520a1a724f981373296e84ea2c0a0527de7a06f8f9e2465eb6ec',
  1500:'d01ffc9b80629787f13d2b1c2f881f005bc0164433548e30f5c058ddee0bfc7b'
};
const ctx={};vm.runInNewContext(fs.readFileSync(new URL('../dist/assets/d3.v7.9.0.min.js',import.meta.url),'utf8'),ctx);
const d3=ctx.d3,sha=b=>createHash('sha256').update(b).digest('hex');
if(!process.argv[2])throw Error('Supply the historical-basemaps geojson directory at '+commit);
const maps={};
for(const [year,hash] of Object.entries(hashes)){
  const raw=fs.readFileSync(path.join(process.argv[2],'world_'+year+'.geojson'));
  if(sha(raw)!==hash)throw Error('Unexpected source bytes for '+year);
  maps[year]=JSON.parse(raw).features;
}
const cite=(title,url,publisher,evidenceNote,evidenceNoteZh)=>({title,url,publisher,evidenceNote,evidenceNoteZh,checkedAt});
const met=(title,suffix,note,zh)=>cite(title,'https://www.metmuseum.org/toah/ht/'+suffix+'.html','The Metropolitan Museum of Art',note,zh);
const nordic=met('Eastern Europe and Scandinavia, 1000–1400','07/eue','Danish and Norwegian kingdoms before dynastic union.','资料介绍了王朝联合以前的丹麦和挪威王国。');
const iceland=cite('Alþingi, 930–2030','https://www.althingi.is/altext/157/s/1100.html','Alþingi','Formation of the assembly and the 1262 change of allegiance.','资料记载了议会的形成及 1262 年臣属关系的变化。');
const britain=met('Great Britain and Ireland, 1000–1400','07/euwb','Scottish kings and the limits of early integration.','资料介绍了苏格兰诸王及早期整合的局限。');
const scots=cite('Scottish Parliament Records','https://nrscotland.gov.uk/learning-and-events/research-guides/scottish-parliament-records/?section=history','National Records of Scotland','Medieval estates and meetings of parliament.','资料涉及中世纪各等级与议会的召开。');
const iberia=met('Iberian Peninsula, 1000–1400','07/eusi','Portuguese independence and the changing territories of Castile and Aragon.','资料涉及葡萄牙的独立及卡斯蒂利亚和阿拉贡的疆域变迁。');
const iberia2=met('Iberian Peninsula, 1400–1600','08/eusi','Portugal and the dynastic union of the Iberian crowns.','资料涉及葡萄牙与伊比利亚各王国的王朝联合。');
const maya=met('Maya Area, 1000–1400','07/caa','Yucatán and the prominence of Mayapan.','资料介绍了尤卡坦地区及玛雅潘的重要地位。');
const maya2=met('Maya Area, 1400–1600','08/cana','Provincial centres after the disintegration of the Mayapan confederacy.','资料介绍了玛雅潘联盟瓦解后的各地中心。');
const taino=cite('Lucayan duho','https://americanindian.si.edu/exhibitions/infinityofnations/meso-carib/059385.html','National Museum of the American Indian','Use of the collective term Taíno in the Greater Antilles at contact.','资料讨论了欧洲人抵达大安的列斯群岛时当地人群的统称“泰诺”。');
const collar=cite('Ceremonial collar or belt','https://www.metmuseum.org/art/collection/search/893282','The Metropolitan Museum of Art','Object dated 1000–1495 CE, supporting the broad cultural period only.','器物年代为公元 1000 至 1495 年，只能佐证大致的文化时期。');
const viet=cite('Vietnam · Timeline of Historical Periods','https://afe.easia.columbia.edu/timelines/vietnam_timeline.htm','Columbia University','Lý and Trần dynasties, Đại Việt and Thăng Long.','资料涉及李朝、陈朝、大越与升龙。');
const poland=cite('Rozbicie dzielnicowe w Polsce','https://zpe.gov.pl/a/wprowadzenie/DhkSkWS9h','Zintegrowana Platforma Edukacyjna','Ducal fragmentation from 1138 into 1320.','资料涉及 1138 年起至 1320 年间各公国分立的时期。');
const hungary=cite('Hungary and the Hungarians','https://nemzetiatlasz.hu/MNA/National-Atlas-of-Hungary_Vol1_Ch7.pdf#page=1','HUN-REN CSFK Geographical Institute','Medieval kingdom before Mohács. Local and external authority varied.','资料涉及莫哈奇战役前的中世纪王国。地方和外部势力的权力因时因地而异。');
const dongola=cite('Crypts 1–3 on Kom H at Old Dongola','https://www.cambridge.org/core/journals/radiocarbon/article/question-of-burial-chronology-crypts-13-on-kom-h-at-old-dongola-sudan/766937F65B3635BCEA0B00DDD6837732','Radiocarbon','Old Dongola as the capital of Makuria, including the tenth through twelfth centuries.','古栋古拉曾是马库里亚的都城，十至十二世纪也在其列。');
const mamluks=cite('Hafsaas · Mamluk intervention in Makuria','https://escholarship.org/content/qt9zn4h301/qt9zn4h301.pdf#page=10','eScholarship, University of California','The defeat at Old Dongola in 1276 marks the limit of this reference.','本图的参照时段以 1276 年古栋古拉的战败为界。');
const horde=met('Anatolia and the Caucasus, 1000–1400','07/waa','Golden Horde in the Volga region, north of the Black and Caspian seas.','金帐汗国位于伏尔加河流域及黑海、里海以北。');
const sarai=cite('Golden Horde','https://www.iranicaonline.org/articles/golden-horde/','Encyclopaedia Iranica','Wars in the Caucasus and the murder of Berdi Beg in 1359.','资料涉及高加索地区的战争及别儿迪别于 1359 年遇刺一事。');
const hue=cite('Huế · Thesaurus of Geographic Names','https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=7142511&nation=&place=&subjectid=7004240','Getty Research Institute','The entry dates the cession to Đại Việt to 1306.','条目将向大越割地的时间定为 1306 年。');
const berwick=cite('From Angus to Avignon','https://blog.historicenvironment.scot/2019/04/declaration-angus-avignon/','Historic Environment Scotland','Conflict with England through the Treaty of Berwick in 1357.','资料叙述了与英格兰的冲突，直至 1357 年《贝里克条约》签订。');
const names=(en,zh)=>({en,zh});
const output=[];
const round=x=>Array.isArray(x)?x.map(round):+x.toFixed(4);
function series(id,name,keys,kind,windows,scope){
  for(const [year,end,sourceName,keep] of windows){
    const matches=maps[year].filter(f=>f.properties.NAME===sourceName);
    if(matches.length!==1)throw Error('Ambiguous '+year+' '+sourceName);
    const {geometry:g,properties:p}=matches[0];
    if(keep&&g.type!=='MultiPolygon')throw Error('Expected separate components');
    const coords=keep?keep.map(i=>g.coordinates[i]):g.coordinates;
    const geometry=normalizePolygonGeometry({type:g.type,coordinates:round(coords)},d3.geoArea);
    const area=d3.geoArea(geometry);
    if(!(area>0&&area<Math.PI))throw Error('Bad area for '+id);
    const url='https://github.com/aourednik/historical-basemaps/blob/'+commit+'/geojson/world_'+year+'.geojson';
    const selection=keep?' Selected whole source polygon components '+keep.join(', ')+' (zero-based).':'';
    const source=cite('Historical Basemaps · '+year,url,'André Ourednik and contributors','Source drawing, rounded to four decimals and wound for D3.'+selection,
      '原图坐标保留四位小数，按 D3 的环向要求排列。'+(keep?'选取的完整多边形编号（从零起算）为 '+keep.join('、')+'。':''));
    output.push({type:'Feature',properties:{
      id:'extra-'+year+'-'+id,polityId:id,year,sourceYear:year,kind,name,
      color:kind==='culture'?'#baa382':'#8daec2',sourceNames:[sourceName],sourceAuthorities:[p.SUBJECTO].filter(Boolean),
      geometrySource:url,sourceDataset:'historical-basemaps-medieval-context',sourceCommit:commit,license:'GPL-3.0-only',
      review:'bounded-chronology-and-regional-context',geometryReview:'dated-source-outline-with-explicit-coverage-limits',
      note:scope,sources:[source,...keys],contextValidity:{
        start:year,end,backwardReviewed:false,reviewedAt:checkedAt,evidence:keys.map(k=>k.url),
        note:names('The outline dates from '+year+'. This display window does not track annual borders or continuous control.','轮廓取自'+year+'年地图，展示时段不代表逐年疆界或持续控制。')
      }
    },geometry});
  }
}
series('hungary-medieval',names('Kingdom of Hungary','匈牙利王国'),[hungary],'polity',
 [[1100,1199,'Hungary'],[1200,1278,'Hungary'],[1279,1299,'Hungary'],[1300,1399,'Hungary'],[1400,1499,'Kingdom of Hungary'],[1500,1500,'Imperial Hungary']],
 names('A broad Carpathian Basin reference. The Mongol invasion and changing relations with Croatia are outside the detail of these outlines.','以喀尔巴阡盆地为参照，未逐年反映蒙古入侵及与克罗地亚关系的变化。'));
series('scotland',names('Medieval Scotland','中世纪苏格兰'),[britain,scots,berwick],'polity',
 [[1000,1099,'Scotland'],[1100,1199,'Scotland'],[1200,1278,'Scotland'],[1279,1295,'Scotland'],[1400,1499,'Scotland'],[1500,1500,'Scotland']],
 names('The earlier sources cover part of the mainland. Island control and the Anglo-Scottish border varied. The wars of independence are omitted.','早期轮廓仅涵盖部分陆地，岛屿归属及英苏边境时有变化。未使用独立战争期间的轮廓。'));
series('denmark-medieval',names('Danish kingdom','丹麦王国'),[nordic],'polity',
 [[1100,1199,'Denmark'],[1200,1278,'Denmark'],[1279,1299,'Denmark',[1,2,3,4,5,6,7,8]],[1300,1379,'Denmark',[1,2,3,4,5,6,7,8]]],
 names('Danish lands around the straits. Separate possessions in Estonia are omitted.','仅以海峡周边丹麦地区为参照，省略爱沙尼亚属地。'));
series('norway-medieval',names('Norwegian kingdom','挪威王国'),[nordic,iceland],'polity',
 [[1100,1199,'Norway'],[1200,1278,'Norway',[0]],[1279,1299,'Norway',[0,1]],[1300,1379,'Norway',[0,1]]],
 names('Iceland appears with Norway only in the later sources from 1279. The 1200 drawing includes it too early. The high Arctic islands are excluded.','1200年原图过早把冰岛列入挪威，故仅从1279年来源图开始显示该联系。未采用北极高纬岛屿。'));
series('poland-medieval',names('Polish duchies','波兰诸公国'),[poland],'culture',
 [[1200,1278,'Poland'],[1279,1299,'Poland'],[1300,1319,'Poland']],
 names('This regional grouping covers multiple duchies during fragmentation. It cannot show their internal frontiers.','分裂时期多个公国的区域合示，不表示统一管辖或内部边界。'));
series('iceland-commonwealth',names('Icelandic Commonwealth','冰岛自由邦'),[iceland],'polity',
 [[1000,1099,'Icelandic Commonwealth'],[1100,1261,'Icelandic Commonwealth']],
 names('Iceland before allegiance to the Norwegian king. The outline locates the island, without local chieftaincies.','向挪威国王宣誓效忠前的冰岛，轮廓只标示岛屿，不划分各地方首领辖地。'));
series('taino-culture',names('Taíno communities','泰诺社群'),[taino,collar],'culture',
 [[1000,1099,'Taino',[3,4,5,18]],[1100,1199,'Taino',[3,4,5,18]],[1200,1299,'Taino',[3,4,5,18]],[1300,1399,'Taino',[3,4,5,18]],[1400,1491,'Taino']],
 names('Selected islands in the Greater Antilles. Taíno is a collective term for diverse communities. Coverage ends before European contact and says nothing about the survival of these communities.','选取大安的列斯群岛部分岛屿。泰诺是多个社群的统称。展示止于欧洲人到来前，不意味着这些社群消失。'));
series('maya-postclassic',names('Postclassic Maya communities','后古典期玛雅社群'),[maya,maya2],'culture',
 [[1000,1099,'Maya city-states'],[1100,1199,'Maya city-states'],[1200,1299,'Maya city-states'],[1300,1399,'Maya city-states'],[1400,1499,'Maya city-states'],[1500,1500,'Maya city-states']],
 names('Selected Yucatán communities within a much wider Maya world. Authority shifted among cities and provinces before and after the fall of Mayapan.','广阔玛雅世界中尤卡坦地区的部分社群。玛雅潘衰落前后，权力在各城市与地方之间转移。'));
series('dai-viet',names('Đại Việt','大越'),[viet,hue],'polity',
 [[1100,1199,'Đại Việt'],[1200,1305,'Đại Việt']],
 names('Northern court region centred on Thăng Long under the Lý and Trần. The southern frontier with Champa shifted. This reference stops before the changes of 1306.','李朝、陈朝以升龙为中心的北部区域。与占城的南部边界多有变化，展示止于1306年变动之前。'));
series('portugal-medieval',names('Kingdom of Portugal','葡萄牙王国'),[iberia,iberia2],'polity',
 [[1200,1278,'Portugal'],[1279,1299,'Portugal'],[1300,1399,'Portugal'],[1400,1499,'Portugal'],[1500,1500,'Portugal']],
 names('Only the Iberian lands appear. The first outline is a northern reference before Portuguese expansion into the Algarve.','仅显示伊比利亚半岛上的地区。首幅图以葡萄牙扩张至阿尔加维前的北部地区为参照。'));
series('castile',names('Crown of Castile','卡斯蒂利亚王冠领'),[iberia,iberia2],'polity',
 [[1279,1299,'Castile'],[1300,1399,'Castile'],[1400,1478,'Castile']],
 names('Peninsular lands after the union with León. The frontier with Granada varied. The window ends before the dynastic union.','与莱昂合并后的半岛领地。与格拉纳达的边界时有变化。展示止于王朝联合前。'));
series('aragon',names('Crown of Aragon','阿拉贡王冠领'),[iberia,iberia2],'polity',
 [[1279,1299,'Aragón'],[1300,1399,'Aragón'],[1400,1478,'Aragón']],
 names('The Iberian part of a composite crown. Mediterranean possessions and internal jurisdictions are omitted.','复合王冠领在伊比利亚半岛的部分，省略地中海属地和内部辖区。'));

series('makuria',names('Makuria','马库里亚'),[dongola,mamluks],'polity',
 [[1000,1099,'Makkura'],[1100,1199,'Makkura'],[1200,1275,'Makkura']],
 names('Middle Nile region around Old Dongola. This reference ends before the Mamluk victory in 1276. The kingdom continued after that event.','以旧栋古拉为中心的尼罗河中游地区。展示止于1276年马穆鲁克军队取胜之前，此后王国仍然存在。'));
series('golden-horde',names('Golden Horde','金帐汗国'),[horde,sarai],'polity',
 [[1279,1299,'Khanate of the Golden Horde'],[1300,1358,'Khanate of the Golden Horde']],
 names('A broad steppe reference around the lower Volga. Tributary relationships varied. The limit precedes the death of Berdi Beg in 1359 and does not date the end of the khanate.','以伏尔加河下游为中心的草原区域。各地朝贡关系不一，展示止于1359年别儿迪别去世之前，并非汗国灭亡时间。'));

const data=JSON.stringify({type:'FeatureCollection',license:'GPL-3.0-only',sourceCommit:commit,sourceHashes:hashes,features:output});
if(Buffer.byteLength(data)>=430000)throw Error('Shard too large');
const target=new URL('../dist/data/medieval-fills.geojson',import.meta.url);
if(process.argv.includes('--check')){
  if(fs.readFileSync(target,'utf8')!==data)throw Error('Unexpected medieval geometry, rebuild from pinned inputs');
}else fs.writeFileSync(target,data);
console.log(output.length,Buffer.byteLength(data),sha(data));
