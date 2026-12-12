import {applyChinaReviews} from './china-review.mjs';

export const connectedFiles=['connected-pacific.json','connected-silver.json','connected-cotton.json'];
export const depthFile='connected-depth.json';
export const b=(en,zh)=>({en,zh});
const words=(en,zh)=>en.split('|').map((x,i)=>b(x,zh.split('|')[i]));
function reading(key,name,title,summary,anchors,labels,questions,activity){
 const recordIds=Object.keys(anchors);
 return {key,name,id:'course-connected-'+key,kind:'course',title,summary,recordIds,labels,
  mapYears:anchors,questions,activity,estimatedMinutes:recordIds.length*3,routeIds:[]};
}
export const collections=[
 reading('pacific',b('Porcelain','青花瓷'),b('How did Chinese porcelain reach California?','中国瓷器怎样来到加州？'),
  b('Begin with a broken dish on the coast. Trace the clues back through a shipwreck, a port and a workshop.','从海岸的一片碎瓷出发，循着沉船、港口与窑场的线索探寻来路。'),
  {'pacific-porcelain-fragments':1940,'pacific-kiln':1595,'pacific-manila':1595,'pacific-crossing':1595,'pacific-san-agustin':1595,'pacific-coast-miwok':1595,'pacific-acapulco':1600},
  words('Fragments|Kiln|Harbour|Ocean|Wreck|Reuse|Exchange','碎片|窑场|港湾|渡洋|沉船|再用|交换'),
  [b('Which dates belong to the pottery, the wreck and the excavation?','瓷器、沉船和发掘分别对应哪些年代？'),b('Where does the evidence for one voyage end?','关于这一次航行，证据到哪里为止？')],
  b('Compare two vessels. Pick a feature shared across workshops and one that could narrow the place or date of manufacture.','比较两件器物，找出一种不同作坊都用过的特征，再找一个能缩小产地或年代范围的细节。')),
 reading('silver',b('Silver','白银'),b('Who paid the price of silver?','白银的代价由谁承担？'),
  b('Start above Potosí. Follow water, labour and money through the Andes and compare two sources of silver.','从波托西上方俯瞰，沿着水、劳工和货币的线索走过安第斯山，再比较两处白银产地。'),
  {'silver-mountain':1600,'silver-draft':1600,'silver-water':1600,'silver-huancavelica':1600,'silver-mint':1600,'silver-mexico':1600,'silver-china':1600},
  words('Mountain|Draft|Water|Mercury|Mint|Mexico|Tax','银山|征调|水力|汞矿|铸币|墨西哥|赋税'),
  [b('Whose work was absent from the face of a coin?','一枚银币的表面看不到哪些人的劳动？'),b('Can a tax record tell us where metal was mined?','税收记录能说明白银来自哪座矿山吗？')],
  b('Explain what one broken water channel would interrupt. Then compare the kinds of evidence a mint and a tax office might leave.','说明一段断渠会使哪些工作中断。再比较铸币厂和税务机构各自可能留下的记录。')),
 reading('cotton',b('Cotton','棉花'),b('Who made the world’s cotton?','谁织出了世界的棉布？'),
  b('Examine a thread, a woven motif and a printed cloth. Compare who chose designs with who bore the pressures of production.','观察棉线、织纹和印花布，比较谁决定花样，谁承受生产压力。'),
  {'cotton-fibre':1850,'cotton-thread':1851,'cotton-loom':2013,'cotton-pattern':1720,'cotton-islands':1900,'cotton-atlantic':1853,'cotton-mills':1862},
  words('Fibre|Thread|Loom|Pattern|Islands|Labour|Mills','纤维|纺线|织机|花样|岛屿|劳作|工厂'),
  [b('At which stage could a maker change the pattern?','制作者在哪道工序能改变花样？'),b('Whose decisions travelled across oceans?','谁的决定跨越了海洋？')],
  b('Choose two cloths from different markets. Look for a change in technique or use. Keep the dates of the examples separate.','选择面向不同市场的两种布料，寻找工艺或用途的差异，留意两件实物的年代。')),
 reading('city',b('Cities through time','城市变迁'),b('How did Hangzhou become a capital?','杭州怎样成为都城？'),
  b('Stay in one city as its role changes from a canal destination to a court and a marketplace.','留在同一座城市，看运河终点如何成为王都、行都和商业中心。'),
  {'china-landmark-083':610,'china-landmark-084':907,'china-event-beisong-008':978,'southern-song':1150,'china-song-urban-markets':1200},
  words('Canal|Wuyue|Transfer|Court|Market','运河|吴越|归宋|行都|街市'),
  [b('What could reach Hangzhou by water?','什么能沿水路运抵杭州？'),b('How might a court change demand in the streets?','朝廷迁入会怎样改变街市上的需求？')],
  b('Sketch the city as connections among people and places. Mark the relationships you inferred.','画出人与地点间的联系，标出哪些联系属于推断。')),
 reading('power',b('Changing borders','政权更迭'),b('How many capitals could coexist?','同时有几座都城？'),
  b('Move through the tenth century. Distinguish a change at court from a change on the ground.','穿行十世纪，分辨朝廷的更替和地方的实际变化。'),
  {'china-landmark-078':907,'china-event-wudai-002':909,'china-event-wudai-004':917,'china-landmark-135':927,'china-event-wudai-008':934,'china-event-wudai-009':936,'china-landmark-047':937,'china-landmark-058':938,'china-event-wudai-014':951},
  words('Kaifeng|Fuzhou|Guangzhou|Changsha|Chengdu|Prefectures|Jinling|Youzhou|Taiyuan','开封|福州|广州|长沙|成都|州郡|金陵|幽州|太原'),
  [b('Which changes reflect a title or a treaty?','哪些变化与封号或协定有关？'),b('Can a capital establish the limits of a state?','仅凭都城能画出政权疆界吗？')],
  b('Compare two dated political centres. Identify what additional evidence a map of territory would need.','比较两座有纪年的政治中心，说明绘制疆域还需要哪些证据。')),
 reading('ideas',b('Travelling ideas','思想的传播'),b('What makes a page repeatable?','一页文字如何反复印出？'),
  b('Follow five ways to make and share a text. Compare the surviving pages, the labour behind them and the languages they carry.','沿着五次印刷与传播的故事，比较留下的书页、背后的劳动以及纸上的语言。'),
  {'diamond-sutra-868':868,'china-classics-printing-932':932,'jikji-metal-type':1377,'gutenberg-printing':1455,'cherokee-phoenix-publication':1828},
  words('Scroll|Classics|Metal type|Workshop|Newspaper','经卷|经典|金属活字|作坊|报纸'),
  [b('Which parts can be used again?','哪些部分能重复利用？'),b('Does chronological order establish transmission?','仅凭先后顺序可以证明传播关系吗？')],
  b('Identify one shared technical problem and two different choices about readership.','找出一个共同的技术难题和两种不同的读者定位。')),
 reading('daily',b('Ordinary lives','日常生活'),b('Whose working day can we recover?','怎样还原普通人的一天？'),
  b('Move from hearths and recipes to rice fields, a coastal town and a boarding house. Ask whose work each source makes visible.','从炉火与食谱走到稻田、海港住宅与工人宿舍，看看各种史料让谁的劳动进入视野。'),
  {'shubayqa-charred-bread':-12300,'babylonian-recipe-tablets':-1750,'china-song-rice-labour':1150,'songo-mnara-households':1450,'british-factory-act-1833':1833,'cotton-lowell':1836},
  words('Hearth|Recipe|Rice|House|Hours|Lodging','火塘|食谱|稻田|居所|工时|宿舍'),
  [b('Which sources describe a rule?','哪些史料写的是规定？'),b('Which record shows what someone actually did?','哪份记录展现了真实的行动？')],
  b('Reconstruct one hour of work. Mark the evidence behind each detail and leave uncertain details open.','试着还原一小时的劳动，逐项说明证据，把不确定之处留空。')),
 reading('planet',b('Living planet','人地关系'),b('Who can change the course of water?','谁能改变水的去向？'),
  b('Compare rice terraces, wild rice waters, a shrinking sea and the people protecting a forest.','比较梯田、野米水域、萎缩的内海与保护森林的人们。'),
  {'china-hani-water-landscape':1500,'bali-subak-water-institutions':1500,'ojibwe-manoomin-waters':1850,'aral-water-diversion':1960,'chipko-forest-livelihoods':1974,'indian-ocean-tsunami-warning-2004-2011':2004},
  words('Terraces|Sharing|Wild rice|Diversion|Forest|Warning','梯田|分水|野米|引水|森林|预警'),
  [b('Which decisions affect downstream communities?','哪些决定会影响下游社群？'),b('Where do people have time to respond?','哪里的人有时间作出反应？')],
  b('Trace one change through the landscape. Find the first place where a different decision could alter its effect.','沿着地貌追踪一次变化，找出最早能通过不同决定改变后果的位置。'))
];
export const byKey=key=>collections.find(c=>c.key===key);
export const views=['picture','map','objects','evidence'];
export const phaseCount=(key,view)=>view==='map'&&key==='silver'?4:3;
export function progressFor(key,raw={}){
 const course=byKey(key);
 if(!course)return null;
 if(!raw||typeof raw!=="object")raw={};
 const int=(v,max)=>/^(0|[1-9][0-9]?)$/.test(String(v))&&Number(v)<max?Number(v):0;
 return {panel:'investigation',id:key,stop:int(raw.stop,course.recordIds.length),view:views.includes(raw.view)?raw.view:'picture',frame:int(raw.frame,phaseCount(key,raw.view))};
}
export function investigationContext(hash,fallback){
 const p=new URLSearchParams(hash.replace(/^#/,''));
 const found=progressFor(p.get('investigation'),{stop:p.get('chapterIndex'),view:p.get('lens'),frame:p.get('phase')});
 if(found&&fallback?.panel==='investigation'&&['id','stop','view','frame'].every(k=>found[k]===fallback[k]))return {...found,scroll:fallback.scroll};
 return found||fallback;
}
export function applyDepth(events,overlay){
 const base=new Map(events.map(r=>[r.id,r]));
 const eventReviews=overlay.map(({id,title,summary,sources,relatedIds})=>{
  const row=base.get(id);
  if(row?.provenance?.status!=='inherited'||row.title.en!==row.summary.en||row.title.zh!==row.summary.zh)
    throw Error('Chronicle source changed '+id);
  const note=b('The additional sources below support the revised description. The original wording and map point are retained in the record.','下列补充来源支持修订后的说明，记录保留原始文字和地图位置。');
  return {id,sources,note,patch:{title,summary,relatedIds:[...new Set([...(row.relatedIds||[]),...relatedIds])]}};
 });
 return applyChinaReviews(events,{}, {schemaVersion:1,reviewedAt:'2026-12-12',eventReviews}).events;
}
