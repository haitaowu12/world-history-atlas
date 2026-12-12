import {activeAt, filterRecords, formatPeriod, formatYear, toOrdinal} from './core.mjs';
import {locationCaption} from './pair-locations.mjs';
import {rankRecords} from './atlas-model.mjs';
import {comparePeriods, probePeriods} from './perspective.mjs';
import {readerDateNote, readerSourceListHTML} from './reader-copy.mjs?v=1';
import {mediaFigures,mediaThumbnail} from './history-media.mjs?v=7';

export function createComparison({getState,records,byId,openDialog,regionName,historyMedia,esc,t,sourceLink,sourceReviewLabel,pairs}) {
  const state=()=>getState(), lang=()=>state().lang;
  const say=(en,zh)=>lang()==='zh'?zh:en;
  const label=r=>esc(r.title[lang()]);
  const stamp=year=>formatYear(year,lang());
  const period=r=>formatPeriod(r,lang());
  const entry=(r,i)=>`<section class="compare-column">
    <p class="pair-kicker"><span class="pair-letter">${'AB'[i]}</span> ${esc(regionName(r.region))}</p>
    <h3>${label(r)}</h3><p class="comparison-year">${period(r)}</p>
    <div class="compare-tools"><button class="secondary-button" data-action="open-dialog-story" data-id="${esc(r.id)}">${say('Read on map','在地图上阅读')}</button>
    <button class="text-button" data-action="compare-remove-dialog" data-id="${esc(r.id)}">${t('removeCompareAction')}</button></div>
    <p class="compare-place"><strong>${say('Map point','地图参照点')}</strong> · ${esc(locationCaption(r,lang()))}</p>
    ${r.summary[lang()].trim()===r.title[lang()].trim()?'':'<p>'+esc(r.summary[lang()])+'</p>'}
    ${r.provenance?.dataset==='jiangshan'?'<p class="compare-provenance">'+esc(sourceReviewLabel(r))+'</p>':''}
    ${mediaFigures(historyMedia.forRecord(r.id).slice(0,1),lang(),esc)}
    <p><strong>${t('dateContext')}</strong><br>${esc(readerDateNote(r,lang()))}</p>
    ${readerSourceListHTML(r,lang(),sourceLink)}</section>`;

  function fillPicker(input) {
    const query=input.value.trim(), selected=state().compare;
    const candidates=query ? filterRecords(records,{mode:'all',query}) : records.filter(r=>activeAt(r,state().year));
    const matches=rankRecords(candidates.filter(r=>!selected.includes(r.id)),state().year,query);
    const count=matches.length;
    const picker=input.closest('.compare-picker');
    const list=picker.querySelector('.compare-results'),more=picker.querySelector('.more-matches');
    list.replaceChildren();
    let offset=0;
    function appendBatch(){
      const shown=matches.slice(offset,offset+12);
      const start=offset;
      offset+=shown.length;
      const heading=query?say(`Showing ${offset} of ${count} results across all dates`,`全部年代共 ${count} 条，显示 ${offset} 条`)
        :say('Suggestions for ','推荐条目 · ')+stamp(state().year);
      picker.querySelector('[role=status]').textContent=count?heading:
        say('No matches. Try another name or year on the map.','未找到条目。请换个名称，或在地图上选择其他年份。');
      list.insertAdjacentHTML('beforeend',shown.map(r=>`<button data-action="compare-pick" data-id="${esc(r.id)}">
        ${mediaThumbnail(historyMedia.primary(r.id),lang(),esc)}<span>${label(r)}<small>${esc(regionName(r.region))} · ${period(r)}</small></span>
        <b aria-hidden="true">＋</b></button>`).join(''));
      more.hidden=offset===count;
      if(start)list.children[start]?.focus();
    }
    more.onclick=appendBatch;
    appendBatch();
  }

  function show() {
    const rows=state().compare.map(byId).filter(Boolean);
    const [a,b]=rows;
    if (!b) {
      openDialog(`<section class="compare-picker"><p class="eyebrow">${say('Compare histories','历史对读')} · ${rows.length+1} / 2</p>
        <h2>${a?say('Choose a second story','选择第二则故事'):say('Choose a first story','选择第一则故事')}</h2>
        ${a?`<div class="compare-current"><strong>${label(a)}</strong><button data-action="compare-remove-dialog" data-id="${esc(a.id)}" class="text-button">${t('removeCompareAction')}</button></div>`:''}
        <label for="compare-search">${say('Search all dates, places and people','搜索所有年代、地点和人物')}</label>
        <input type="search" id="compare-search" autocomplete="off" maxlength="200" placeholder="${say('Try Hangzhou or Harriet Tubman','试试杭州或哈丽雅特')}">
        <p role="status"></p><div class="compare-results"></div>
        <button class="secondary-button more-matches" type="button" hidden>${say('Show more stories','更多条目')}</button></section>`);
      const input=document.querySelector('#compare-search');
      fillPicker(input);
      input.addEventListener('input',e=>{if(!e.isComposing)fillPicker(input);});
      input.addEventListener('compositionend',()=>fillPicker(input));
      input.focus({preventScroll:true});
      return;
    }
    const chart=comparePeriods(a,b);
    const pair=pairs.find(p=>p.sides.every(side=>state().compare.includes(side.id)));
    const axis=chart.rows.map((r,i)=>`<div class="span-row">
      <div><span class="pair-letter">${'AB'[i]}</span><strong>${label(rows[i])}</strong><time>${period(r)}</time></div>
      <div class="span-track" aria-hidden="true"><i style="left:${r.left}%;right:${r.right}%"></i>
      ${chart.overlap?`<b style="left:${chart.overlap.left}%;right:${chart.overlap.right}%"></b>`:''}</div></div>`).join('');
    const duration=chart.overlap?toOrdinal(chart.overlap.end)-toOrdinal(chart.overlap.start)+1:0;
    const conclusion=chart.overlap?say(duration+' shared '+(duration===1?'year':'years')+' · ','重叠 '+duration+' 年 · ')+period(chart.overlap):
      (chart.gap?say(`${chart.gap.toLocaleString('en')} full ${chart.gap===1?'year':'years'} between the two periods`,`两个时段之间相隔 ${chart.gap} 个完整年份`):say('Adjacent years · no overlap','两个时段相邻，年份没有重叠'));
    openDialog(`<section class="comparison"><p class="eyebrow">${say('Compare histories','历史对读')}</p>
      <h2>${pair?esc(pair.question[lang()]):t('compareTitle')}</h2>
      ${pair?`<p class="pair-insight">${esc(pair.insight[lang()])}</p>`:''}
      <div class="period-chart">
        <h3>${conclusion}</h3>
        <div class="span-axis">${axis}
          <input type="range" id="compare-year" min="${chart.low}" max="${chart.high-1}" step="1" aria-label="${say('Inspect year on a linear scale','按等距时间轴查看年份')}" ${chart.high-chart.low===1?'disabled':''}>
        </div>
        <div class="span-scale"><time>${stamp(chart.first)}</time><span>${say('Equal years','等距年份')}</span><time>${stamp(chart.last)}</time></div>
        <div class="span-controls"><output for="compare-year"></output><button data-action="compare-year" class="secondary-button">${say('Show year on map','查看该年地图')}</button></div>
        <p>${say('Bars show the periods covered by these entries. Stripes mark shared years.','横条表示条目涵盖的时段，斜线标示重叠年份。')} ${t('compareCaution')}</p>
      </div>
      <div class="compare-grid">${rows.map(entry).join('')}</div></section>`,{wide:true});
    const input=document.querySelector('#compare-year'), frame=input.closest('.period-chart');
    const update=()=>{
      const probe=probePeriods(chart,Number(input.value));
      const [x,y]=probe.active;
      const status=x&&y?say('Both periods','两个时段'):x?say('A only','仅 A'):y?say('B only','仅 B'):say('Neither period','均不在内');
      const text=stamp(probe.year)+' · '+status;
      input.setAttribute('aria-valuetext',text);
      frame.querySelector('output').textContent=text;
      frame.querySelector('button').dataset.year=probe.year;
      frame.style.setProperty('--probe',probe.percent+'%');
    };
    input.value=toOrdinal(state().year>=chart.first&&state().year<=chart.last?state().year:chart.initial);
    input.addEventListener('input',update);
    update();
  }
  return {show};
}
