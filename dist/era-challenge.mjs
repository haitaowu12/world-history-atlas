// Pairs refer to specific, dated events. Neither an entry's title nor an
// illustration's creation date determines the answer.
import {formatYear, safeSourceURL, toOrdinal, validYear} from './core.mjs';
import {mediaMetadata, mediaThumbnail} from './history-media.mjs?v=7';

const event = (id, assetId, en, zh, source = 0) => ({id, assetId, en, zh, source});
const pair = (a, b, en, zh) => ({events:[a,b], en, zh});

// A game draws once per group. The final comparisons are close calls.
// Keep image identities explicit so a change of catalogue order cannot change the clue.
const groups = [
  [
    pair(
      event('china-yan-zhenqing-nephew-758', 'yan-requiem', 'Yan Zhenqing drafts a requiem for his nephew', '颜真卿写下《祭侄文稿》', 1),
      event('charlemagne-coronation', 'getty-images-02-charlemagne', 'Charlemagne is crowned emperor in Rome', '查理曼在罗马加冕称帝'),
      'Yan mourned his nephew during the Tang dynasty. The coronation came four decades later. The ink drawing of that ceremony dates from the nineteenth century.',
      '颜真卿在唐代写下祭文。四十多年后，查理曼才加冕称帝。描绘加冕典礼的墨笔画则是十九世纪的作品。'),
    pair(
      event('mbanza-kongo-christian-court', 'world-batch-02-met-318324', 'King Nzinga a Nkuwu of Kongo becomes a Christian', '刚果国王恩津加·恩库武皈依基督教'),
      event('aldus-griffo-portable-classics-1501', 'world-new-07-met-365313', 'Aldus prints a pocket edition of Virgil in Venice', '阿尔杜斯在威尼斯印行袖珍版维吉尔作品'),
      'The king converted a decade before the pocket Virgil. The Kongo crucifix is a later work, while the illustrated book came from an earlier collaboration at the same press.',
      '国王皈依十年后，袖珍版维吉尔作品才问世。图中的刚果十字架制作得更晚，插图书则出自这家印坊更早的一次合作。')
  ],
  [
    pair(
      event('jantar-mantar-jaipur', 'world-batch-05-jantar-mantar-jaipur', 'Builders finish Jaipur’s Jantar Mantar observatory', '斋浦尔简塔·曼塔天文台建成', 1),
      event('watt-separate-condenser', 'world-batch-06-watt', 'James Watt patents his separate condenser', '詹姆斯·瓦特取得分离式冷凝器专利'),
      'Rajasthan Tourism dates the observatory’s completion to 1734. Its masonry instruments measured the sky decades before Watt secured his patent.',
      '据拉贾斯坦邦旅游部门记载，天文台于1734年建成。早在瓦特取得专利数十年前，人们就用这里的砖石仪器观测天体。'),
    pair(
      event('tonga-constitution', 'world-batch-12-tupou-portrait', 'King George Tupou I grants Tonga’s constitution', '乔治·图普一世颁布汤加宪法'),
      event('australian-federation', 'oceania-awm-p00670-001', 'Six colonies form the Commonwealth of Australia', '六个殖民地组成澳大利亚联邦'),
      'Tonga’s parliament debated the constitution before the king granted it in November. Australia’s six colonies united more than a quarter of a century later.',
      '汤加议会先讨论宪法，国王于同年十一月颁布。又过了四分之一个多世纪，澳大利亚的六个殖民地才组成联邦。')
  ],
  [
    pair(
      event('canadian-confederation', 'canadian-pages-02-confederation', 'Four provinces form the Canadian federation', '四省组成加拿大联邦'),
      event('transcontinental-railroad', 'atlantic-rebuild-pacific-railway-act', 'Two US railroads meet at Promontory Summit', '美国两条铁路在普罗蒙特里峰接轨'),
      'The railway law predates Confederation, but the tracks met afterward. The other page lists conference delegates, including some from colonies that joined Canada later.',
      '美国铁路法案早于加拿大联邦成立，实际接轨却在其后。另一页列的是会议代表，其中一些代表来自后来才加入加拿大的殖民地。')
  ],
  [
    pair(
      event('meiji-restoration', 'world-batch-09-hheyrprn', 'Japan’s Meiji government issues the Charter Oath', '日本明治政府发布《五条誓文》'),
      event('suez-canal-opening', 'world-batch-09-zkgw8fsx', 'The Suez Canal opens to shipping', '苏伊士运河开通'),
      'Egyptian workers were already digging the canal when Japan issued the oath. The canal opened to shipping in November 1869.',
      '日本发布誓文时，埃及工人已经在开凿运河。次年十一月，也就是1869年，苏伊士运河才正式开通。'),
    pair(
      event('abu-simbel-relocation', 'getty-images-05-abussimbel', 'The Abu Simbel temples reopen on higher ground', '阿布辛贝神庙迁至高地后重新开放'),
      event('apollo-11', 'us-archives-04-apollo', 'Apollo 11 astronauts walk on the Moon', '阿波罗11号宇航员踏上月球'),
      'Engineers reassembled the temples block by block. The new site opened in September. Armstrong and Aldrin stepped onto the Moon the following July.',
      '工程人员将神庙逐块迁移、重新组装，新址在九月开放。次年七月，阿姆斯特朗和奥尔德林踏上月球。')
  ],
  [
    pair(
      event('webb-first-science-images', 'v19-webb-carina-2022', 'The Webb team releases its first full set of science images', '韦布团队公布首批完整科学影像', 1),
      event('chandrayaan-three-landing', 'v19-chandrayaan-landing-site', 'India’s Chandrayaan-3 lands on the Moon', '印度“月船三号”在月球着陆'),
      'The Webb team released its first set in July 2022. India’s Vikram lander touched down in August 2023. A NASA orbiter photographed the site four days later.',
      '韦布团队于七月公布首批影像。次年八月，也就是2023年，印度的维克拉姆号着陆器登月。四天后，美国航天局的轨道飞行器拍下了着陆点。')
  ]
];

const letters = ['A','B'];
const scale = 50;

export function eraRounds(byId, random = Math.random, previous = []) {
  return groups.map((group,i) => {
    const pool = group.length===1?group:group.filter(item=>!previous[i]?.events.some(e=>e.id===item.events[0].id));
    const item = pool[Math.floor(random()*pool.length)];
    const events = item.events.map(clue => {
      const record = byId(clue.id);
      if (!record || !validYear(record.start) || record.start !== record.end ||
          !safeSourceURL(record.sources?.[clue.source]?.url)) throw Error('Missing dated evidence for '+clue.id);
      return {...clue,year:record.start,source:record.sources[clue.source]};
    });
    if (random()<0.5) events.reverse();
    const difference = toOrdinal(events[1].year)-toOrdinal(events[0].year);
    if (!difference || Math.abs(difference)>scale) throw Error('Ambiguous or out-of-scale challenge');
    return {...item,events,gap:Math.abs(difference),first:difference>0?0:1};
  });
}

export function createEraChallenge({openDialog,byId,lang,historyMedia,esc}) {
  let rounds = [], picks = [], index = 0;
  const t = (en,zh) => lang()==='zh'?zh:en;
  const score = () => picks.filter((pick,i)=>pick===rounds[i].first).length;
  const asset = e => historyMedia.forRecord(e.id).find(item=>item.id===e.assetId);
  const opened = html => openDialog(`<section class="era-game">${html}</section>`,{nav:'challenge-nav'});
  const progress = () => `<div class="era-progress">
    <span>${t('Round '+(index+1)+' of '+rounds.length,'第 '+(index+1)+' 题，共 '+rounds.length+' 题')}</span>
    <span aria-hidden="true">${rounds.map((r,i)=>`<i class="${i<picks.length?(picks[i]===r.first?'hit':'miss'):i===index?'now':''}"></i>`).join('')}</span>
    <span>${t(score()+' correct','答对 '+score()+' 题')}</span></div>`;
  const credit = item => `<span>${esc(mediaMetadata(item,'creator',lang()))} ·
    <a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(mediaMetadata(item,'institution',lang()))} ↗</a> ·
    <a href="${esc(item.rights.url)}" target="_blank" rel="noopener noreferrer">${esc(item.rights.label)} ↗</a>${item.transformation?' · '+esc(item.transformation[lang()]):''}</span>`;
  function render() {
    const round=rounds[index], revealed=picks.length>index;
    const {events,first,gap}=round;
    const heading = !revealed?t('Which came first?','哪件事发生得更早？'):
      (picks[index]===first?t('Correct. ','答对了。'):t('You chose '+letters[picks[index]]+'. ','你选了 '+letters[picks[index]]+'。'))+
      t(letters[first]+' came first.',letters[first]+' 发生得更早。');
    const next = index===rounds.length-1?t('See results','查看结果'):t('Next pair','下一题');
    const cards = events.map((e,i)=>{
      const item=asset(e);
      const title=`<span class="era-title"><b>${letters[i]}</b> ${esc(e[lang()])}</span>`;
      const image=mediaThumbnail(item,lang(),esc);
      if(!revealed) return `<button class="era-option" data-action="era-pick" data-id="${index}-${i}">${image}${title}</button>`;
      return `<section class="era-result">${image}
        <div><strong class="era-date">${formatYear(e.year,lang())}</strong>${title}
        ${item?`<small>${t('Image date','图像年代')} · ${esc(mediaMetadata(item,'date',lang()))}</small>`:''}
        <div class="era-actions"><button class="text-button" data-action="open-dialog-story" data-id="${esc(e.id)}">${t('Read story','阅读故事')}</button>
        <a href="${esc(e.source.url)}" target="_blank" rel="noopener noreferrer">${t('Event source','事件来源')} ↗</a></div></div></section>`;
    }).join('');
    const credits=events.map((e,i)=>asset(e)?`<div>${letters[i]} · ${credit(asset(e))}</div>`:'').join('');
    opened(`${progress()}<h2>${heading}</h2>
      ${revealed?`<p>${esc(round[lang()])}</p>
        <div class="era-gap"><div><strong>${t('Difference in years','年份之差')} · ${gap}</strong><span>${t('50-year scale','全长50年')}</span></div>
        <div class="era-scale" aria-hidden="true"><span style="width:${gap/scale*100}%"></span></div></div>
        <button class="primary-button" data-action="era-next" data-id="${index}">${next} →</button>`:
        `<p>${t('Choose the earlier event. An image can come from a different year.','选出较早发生的事件。图像的年代可能和事件不同。')}</p>`}
      <div class="era-options">${cards}</div>
      ${credits?`<details class="era-credits"><summary>${t('Image credits','图像来源与授权')}</summary>${credits}</details>`:''}`);
  }
  function recap(){
    opened(`<h2>${t(score()+' of '+rounds.length+' correct','共 '+rounds.length+' 题，答对 '+score()+' 题')}</h2>
      <p>${t('Each pair runs from earlier to later. Open an event to see the evidence.','每组按时间先后排列。选择事件查看依据。')}</p>
      <button class="primary-button" data-action="era-replay">${t('Play again','再来一轮')}</button>
      <ol class="era-recap">${rounds.map(({first,events},i)=>`<li>
        <strong>${picks[i]===first?t('Correct','答对'):t('Missed','答错')}</strong>
        ${[events[first],events[1-first]].map(e=>`<button data-action="open-dialog-story" data-id="${esc(e.id)}"><b>${formatYear(e.year,lang())}</b>${esc(e[lang()])}</button>`).join('')}</li>`).join('')}</ol>`);
  }
  function start(){
    rounds=eraRounds(byId,Math.random,rounds);
    picks=[];index=0;render();
  }
  function handle(action,id) {
    if(action==='era-start'||action==='era-replay'){start();return true;}
    if(action==='era-pick'){
      const choice=rounds[index]?.events.findIndex((_,i)=>id===index+'-'+i);
      if(choice>=0&&picks.length===index){picks.push(choice);render();}
      return true;
    }
    if(action==='era-next'){
      if(rounds[index]&&id===String(index)&&picks.length===index+1){
        if(++index===rounds.length)recap();else render();
      }
      return true;
    }
    return false;
  }
  return {start,handle};
}
