import {b} from './connected-edition.mjs';
// A claim can be tested against the particular material that bears on it.
// The choices address adjacent subjects, so the reader needs to distinguish their roles.
const test=(en,zh,correct,choices,why,reason)=>({question:b(en,zh),correct,choices,why:b(why,reason)});
export const evidence={
 pacific:[
 test('Which evidence dates the loss of the ship?','哪项证据能确定船只失事的年代？',4,[0,4,1],
 'Accounts of the anchorage and the wreck place the loss in November 1595. An excavation records when objects came to light. A kiln date can narrow when a piece was made.','锚泊与失事的记载把沉船定在 1595 年 11 月。考古记录说明何时发现器物，窑场的年代只能帮助判断制作时间。'),
 test('Where could you look for decisions people made after the cargo came ashore?','要了解货物上岸后人们如何选择，你会查哪项材料？',5,[5,3,2],
 'Worked fragments can show an object gaining another use. A fragment alone cannot tell us the intention of everyone who handled it.','加工痕迹可以提示器物有了新用途。仅凭碎片无法知道每位使用者的意图。'),
 test('Which source can explain the large northern arc across the Pacific?','哪项证据能解释为何东行航线向北大幅绕行？',3,[6,4,3],
 'Compare the positions of the westerlies and trade winds. A general wind pattern cannot fix a ship’s position on a particular day.','比较西风带与信风带的位置。常见风向无法确定某艘船在某一天的具体位置。')],
 silver:[
 test('A coin survives. Which other source identifies communities forced to supply labour?','银币留了下来，哪项材料还能说明哪些社群被迫出人服役？',1,[4,2,1],
 'A labour roll assigns obligations to communities. A mint mark can identify a mint but cannot give us that list.','征调名册把劳役分配给社群。铸币标记能指向铸币厂，却列不出这些社群。'),
 test('Which record would help explain how a dry season could interrupt processing?','哪份记录能帮助解释旱季为何影响加工？',2,[2,6,5],
 'Water stored above Potosí powered a chain of mills. An interruption upstream could affect several sites.','波托西上方的蓄水带动一连串磨坊，上游中断会影响多处。'),
 test('Where can you see a tax obligation change form without tracing a shipment?','在哪里能看到赋税形式改变，却无法追溯某批货物？',6,[3,6,4],
 'The Jiangxi levy shows how a payment could be expressed in silver. It offers no mine of origin for a coin.','江西的征收记录说明如何用白银计付，却不能确定某枚钱币的矿源。')],
 cotton:[
 test('What evidence would distinguish a woven motif from colour applied to a finished surface?','要区分织出的纹样与布面上染出的花样，应看哪里？',2,[1,2,0],
 'Follow the supplementary thread across only part of the weave. Look on both sides before relying on colour alone.','沿着只穿过部分织面的附加纬线观察。在凭颜色判断之前，先看布料两面。'),
 test('Which source records coercion in a worker’s own account?','哪份材料记录了劳动者亲述的强迫劳动？',5,[5,4,6],
 'Solomon Northup describes the weighing of cotton and its consequences. A parliamentary debate records different voices.','所罗门·诺瑟普讲述了棉花过秤及其后果。议会辩论记录的是另外一些人的声音。'),
 test('Which example shows an Indian maker responding to a European market?','哪件实例显示了印度工匠如何回应欧洲市场？',3,[4,0,3],
 'The Coromandel hanging was made for Dutch buyers. The Toraja example asks a different question about local choices.','科罗曼德尔海岸的挂布面向荷兰买家。托拉查织物则引出有关当地选择的另一个问题。')],
 city:[test('Which record links the arrival of the imperial court to the loss of a northern capital?','哪则记录把朝廷南迁与北方都城失守联系起来？',3,[0,3,4],
 'The political narrative explains the move. A bustling marketplace alone cannot date the court’s arrival.','政治史解释了迁移的原因。仅凭街市繁华无法确定朝廷何时到来。')],
 power:[test('Which record tests whether a capital’s administrative name changed at a later date?','哪则记录可用来核对都城的行政名称是否在后来才改变？',7,[4,5,7],
 'Separate the agreement over territory from a city’s elevation and later renaming. Those events need distinct dates.','要分清有关领土的约定、城市升格与后来的改名，三者应分别确定年代。')],
 ideas:[test('Which text survives as evidence of movable metal type in Korea?','哪本文献可以证明朝鲜半岛的金属活字印刷？',2,[0,2,3],
 'The surviving Jikji volume is dated 1377. The date alone cannot establish a chain of transmission to Mainz.','现存《直指》卷册的纪年为 1377 年。仅凭日期无法证明这种工艺传到了美因茨。')],
 daily:[test('Which evidence concerns the legal limits of a child’s working week?','哪份证据涉及儿童每周工时的法定上限？',4,[4,2,5],
 'The statute specifies the limits. To establish actual hours one would need workplace evidence.','法令写明限制。实际工作了多久还需查找工场记录。')],
 planet:[test('Where could you investigate how river diversions changed a receiving body of water?','哪处可以研究河流改道如何改变下游水体？',3,[5,1,3],
 'The Aral basin links diversion upstream to the changing lake downstream. Compare the dates and what each measurement represents.','咸海流域把上游引水与下游湖泊变化联系起来。比较各项测量的日期与含义。')]
};
export function checkChoices(key,answers={}){
 return evidence[key].map((row,i)=>row.choices.includes(answers?.[i])?answers[i]:null);
}
