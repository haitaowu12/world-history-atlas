// Redraw the outer margin of the provinces and the Liaodong corridor.
// Read the graticule in an 875 × 1286 reference frame on the cropped plate.
// Approximate inverse conic projection with the 110° meridian as origin.
// At 40°, 30° and 20° N the central parallel ticks fall at y=367, 743, 1119.
// The ±10° meridians lie about 282, 321 and 360 units from the centre.
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {strict as assert} from 'node:assert';
const source='https://commons.wikimedia.org/wiki/File:The_Ming_Dynasty_1368-1644_AD_--_Boundaries_of_1580_AD.jpg';
const book='https://tile.loc.gov/storage-services/master/gdc/gdcebookspublic/20/20/71/81/67/2020718167/2020718167.pdf#page=89';
const land=JSON.parse(fs.readFileSync(new URL('../dist/assets/land.geojson',import.meta.url)));
const round=v=>Math.round(v*1000)/1000;
export function locate([x,y]){
 const dx=x-435,dy=y-367+2700;
 return [round(110+Math.atan2(dx,dy)*300/Math.PI),round(40-(Math.hypot(dx,dy)-2700)/37.6)];
}
// The frame crops the southwest and northeast. Close conservatively on the
// visible side of the frame. Do not extrapolate north to every named guard.
const inland=[
 [359,1051],[324,1046],[298,1025],[298,1003],[271,989],[238,996],[202,990],
 [200,1002],[178,996],[151,1005],[126,1001],[118,1024],[129,1053],[90,1044],
 [71,1020],[54,1011],[66,991],[40,975],[40,749],[79,731],[139,730],[123,697],
 [127,670],[165,635],[198,602],[193,577],[178,569],[189,551],[166,524],[174,452],
 [195,426],[164,409],[125,383],[88,370],[98,347],[142,360],[183,397],[203,416],
 [237,405],[225,443],[257,467],[284,461],[306,441],[316,407],[331,420],[335,440],
 [366,458],[389,463],[425,415],[461,396],[478,376],[510,358],[543,348],[562,326],
 [587,334],[594,309],[610,319],[608,340],[643,326],[665,337],[686,349],[706,348],
 [717,312],[739,289],[764,272],[795,240],[827,248],[830,307],[821,335],[807,341]
].map(locate);
export function buildMing(){
 const coast=land.features[112].geometry.coordinates[0].slice(172,225);
 assert.ok(Math.abs(coast[0][0]-124.3)<.1&&Math.abs(coast.at(-1)[0]-108.1)<.1);
 // The 110m estuary skips the Macao peninsula. Add a single coastal
 // registration point just seaward of the study's town reference.
 coast.splice(216-172,0,[113.55,22.16]);
 const island=land.features[55].geometry.coordinates[0];
 assert.ok(Math.abs(island[0][0]-110.3)<.1);
 const mainland=[...inland,...coast.map(p=>p.map(round)),[107.95,21.7],[107.53,21.57],[106.88,21.99],inland[0]];
 const note={
  en:'The shading follows the provinces and Liaodong corridor drawn for 1580 in Herrmann’s 1935 atlas. Outlying garrisons had different ties to the court. The edges in the southwest and northeast are cut short by the plate. The coastline is modern.',
  zh:'底色据赫尔曼 1935 年地图集所绘的 1580 年各省与辽东走廊概括。外围卫所与朝廷的关系各异。西南、东北两端受原图图幅限制，海岸线用现代地理作参照。'
 };
 const limit={
  en:'This is a fixed regional reference through 1617. The Later Jin was founded in 1616. The capture of Fushun in 1618 marks a change in Liaodong that this outline cannot represent.',
  zh:'1580 至 1617 年仅以同一幅图定位。后金建于 1616 年，1618 年抚顺失守，此后辽东形势已不能用这幅图表示。'
 };
 const sources=[
  {title:'Albert Herrmann · The Ming Dynasty, boundaries of 1580',publisher:'Historical and Commercial Atlas of China · 1935',url:source,checkedAt:'2026-12-12',evidenceNote:note.en,evidenceNoteZh:note.zh},
  {title:'Adam Bohnet · Border Peoples and Flexible Loyalties',publisher:'University of Hawaiʻi Press · Turning toward Edification, ch. 3',url:book,checkedAt:'2026-12-12',evidenceNote:limit.en,evidenceNoteZh:limit.zh},
  {title:'Land · 1:110m',publisher:'Natural Earth',url:'https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/',checkedAt:'2026-12-12',evidenceNote:'Generalized coastal edge and Hainan only.',evidenceNoteZh:'仅用于概括海岸线与海南岛轮廓。'}
 ];
 const properties={id:'extra-herrmann-1580-ming',polityId:'ming',year:1580,sourceYear:1580,name:{en:'Ming dynasty',zh:'明朝'},
  kind:'polity',color:'#c18a68',geometrySource:source,sourceNames:['The Ming Dynasty, boundaries of 1580'],sources,note,
  license:'Public domain sources · original atlas redraw',attribution:'A. Herrmann / G. Westermann (1935) · Natural Earth coast',
  review:'chronology-and-broad-location',geometryReview:'schematic-graticule-redraw',
  contextValidity:{start:1580,end:1617,backwardReviewed:false,reviewedAt:'2026-12-12',evidence:[source,book],note:limit},scopeNote:limit};
 return {type:'FeatureCollection',sourceSha256:'aae3f76a6740f2ecfdba3ec33a2bc4f22fa5e6370a7a3f66bdc86d099ca1199b',
  features:[{type:'Feature',properties,geometry:{type:'MultiPolygon',coordinates:[[mainland],[island.map(p=>p.map(round))]]}}]};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const url=new URL('../dist/data/china-open-ming-1580.geojson',import.meta.url);
 const output=JSON.stringify(buildMing())+'\n';
 if(process.argv.includes('--check'))assert.equal(fs.readFileSync(url,'utf8'),output);
 else fs.writeFileSync(url,output);
}
