// The post-V19 reader is additive. Released manifests can still be replayed
// without the field collection or a different interpretation of their counts.
export const fieldFiles=['field-origins.json','field-archaeology.json','field-travellers.json','field-voices.json'];
export const fieldMediaFile='field-images.json';
export const fieldEdition='2026-12-12';
export function addFieldMedia(base,extra){
  return {...base,items:[...base.items,...extra.items],associations:[...(base.associations||[]),...(extra.associations||[])]};
}
const b=(en,zh)=>({en,zh});
function course(id,title,summary,stops,questions,activity){
  return {id:'course-field-'+id,kind:'course',title,summary,questions,activity,recordIds:Object.keys(stops),
    estimatedMinutes:Object.keys(stops).length*3,mapYears:stops,routeIds:[]};
}
export const fieldCourses=[
  course('underfoot',b('What survives underfoot?','脚下留下了什么？'),
    b('From a hearth in Jordan to a beach in British Columbia, look for the small traces that give a place a human history.','从约旦的炉灶到不列颠哥伦比亚的海滩，寻找让日常生活重现的细小痕迹。'),
    {'shubayqa-charred-bread':-12300,'calvert-island-footprints':-11000,'fa-hien-lena-forest-floor':-10800,'cloggs-cave-wood':-10200,'alor-shell-hooks':-9250,'nanchoc-house-floors':-8200,'takarkori-plant-waxes':-7000},
    [b('How could tracks in soft clay survive beneath a beach?','软泥里的脚印为何能在沙滩下保存下来？'),
     b('What can a charred crumb tell us that a grinding stone alone cannot?','一块炭化的食物碎屑比单独一块磨石多告诉了我们什么？')],
    b('Choose two sites. For each, name what was found, what was dated and what remains uncertain.','选两处遗址，分别说明出土了什么、测年的对象是什么、还有哪些疑问。')),
  course('dig',b('How old is a discovery?','发现的年代怎么算？'),
    b('Compare the date of a painting, a building, a grave and the publication of a new interpretation.','比较绘画、建筑、墓葬和新解释发表的年代。'),
    {'altamira-magdalenian-painters':-13000,'jericho-tell-es-sultan-tower':-8300,'nabta-playa-green-sahara':-6600,'jiahu-crane-flutes':-6400,'mehrgarh-bolan-granaries':-5000,'varna-copper-gold-workshops':-4450,'watson-brake-earthworks':-3200,'monte-verde-peat-camp':2026},
    [b('When does the date belong to the source of the evidence?','什么时候日期指的是证据来源的年代？'),
     b('How can two parts of one earthwork have different construction histories?','为什么同一遗址的两座土丘会有不同的营造历史？')],
    b('At Monte Verde, compare what volcanic ash and pollen contribute to the debate. Which evidence might change your mind?','看蒙特维德的争议。火山灰和花粉分别能说明什么？哪条证据可能改变你的判断？')),
  course('crossings',b('Who could cross a border?','谁能跨越边界？'),
    b('A patron, two travellers, a captive turned author, a statesman and a resistance leader reveal who could move and who decided.','一位资助者、两位旅行者、一位被俘后写作的人、一位政治家和一位反抗运动领袖，带你看谁能出行，又由谁决定。'),
    {'person-zubayda-bint-jafar':810,'person-benjamin-of-tudela':1170,'person-rabban-bar-sauma':1287,'person-al-hasan-al-wazzan':1526,'person-malik-ambar':1620,'person-gabriela-silang':1763},
    [b('Who provided water or safe passage? How did it affect the journey?','谁提供用水或通行保障？这如何改变了旅程？'),
     b('Where does a writer rely on somebody else’s account?','哪些地方的叙述来自他人转述？')],
    b('Pick a person who travelled by choice and one who was forced to move. Compare who preserved their stories.','分别选一位主动远行者和一位被迫迁徙者，比较谁保存了他们的故事。')),
  course('voices',b('Who gets to tell the story?','谁来讲述自己的故事？'),
    b('Read portraits, journeys, legal work and public protest alongside the words that survived them.','把肖像、远行、法律工作和公开抗争与留下的文字放在一起读。'),
    {'person-mai-omai':1774,'person-olaudah-equiano':1789,'person-munshi-abdullah':1849,'person-luiz-gama':1880,'person-te-whiti-o-rongomai':1881,'person-cornelia-sorabji':1892},
    [b('Who chose what a portrait or memoir would show?','由谁决定肖像或回忆录呈现什么？'),
     b('What changes when an interpreter, publisher or court stands between a speaker and a reader?','当讲述者与读者之间多了译者、出版者或法院，叙述会怎样变化？')],
    b('Choose one claim about a person. Find the earliest source given for it, then check what the later account adds.','选一个人物细节，找出条目所列的最早来源，再看看后来的叙述增添了什么。')),
  course('water',b('Who shares the water?','水由谁来分？'),
    b('Follow an eel channel, an underground gallery and a terrace network. Each depends on people coordinating work over time.','沿着捕鳗水道、地下暗渠和梯田水网，看看人们如何长期协作。'),
    {'budj-bim':1300,'qanat-water-communities':1100,'bali-subak-water-institutions':1500,'person-zubayda-bint-jafar':828,'person-malik-ambar':1620},
    [b('Where does gravity do the work?','哪些环节借助了重力？'),b('Who maintains a water supply when different communities depend on it?','当几个社群依赖同一水源时，谁来维护供水设施？')],
    b('Sketch one water system. Mark one place where damage would interrupt the flow and another where a decision changes who benefits.','画出一套水利系统，标出一处受损后可能断流的地方，再标出一处能决定谁受益的地方。')),
  course('memory',b('Knowledge you can hold','握在手里的知识'),
    b('Follow a tune, a print, a number and a swell. Try each illustration to see how much a physical object can carry.','循着音高、印迹、数字与涌浪，动手看看一件实物能保存多少知识。'),
    {'jiahu-crane-flutes':-6400,'diamond-sutra-868':868,'inka-quipu-recordkeeping':1500,'marshallese-navigation-charts':1925},
    [b('What does each object help a learner repeat?','每件物品能帮助学习者重复什么？'),
     b('Which skills still need a teacher?','哪些技能仍需要老师传授？')],
    b('Choose one object and describe a detail that could be copied. Then name a skill the copy would leave out.','选一件实物，说出一个可以复制的细节，再指出一项仅靠复制品无法学到的技能。'))
];
