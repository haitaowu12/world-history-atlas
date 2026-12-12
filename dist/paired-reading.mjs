import {formatYear} from './core.mjs';
import {adjacentPair} from './perspective.mjs';
import {mediaThumbnail} from './history-media.mjs?v=7';
import {uiIcon} from './ui-icons.mjs';

export function pairedReading({pair,pairs,year,lang,esc,historyMedia,compare,locator}) {
  const text=(en,zh)=>lang==='zh'?zh:en;
  const stamp=y=>formatYear(y,lang);
  const nav=(direction,caption)=>{
    const next=adjacentPair(pairs,pair,year,direction);
    return `<button type="button" data-action="visit-pair" data-id="${next.year}" data-direction="${direction}" aria-label="${caption} · ${stamp(next.year)}" title="${stamp(next.year)} · ${esc(next.question[lang])}">${uiIcon(direction>0?'arrow':'back')}</button>`;
  };
  const picker=`<div class="pair-nav">
    <button data-action="pair-library" class="pair-index">${text('Across the world','同一时代')}<span>${pair?pairs.indexOf(pair)+1+' / ':''}${pairs.length}</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" aria-hidden="true"><path d="m3 5 4 4 4-4"/></svg></button>
    ${nav(-1,text('Previous pairing','上一组'))}${nav(1,text('Next pairing','下一组'))}
  </div>`;
  if (!pair) return picker;
  const replace=compare.some(id=>!pair.sides.some(side=>side.id===id));
  return `<section class="pair-feature pair-curated">${picker}
    <h1 tabindex="-1">${esc(pair.question[lang])}</h1>
    <div class="pair-sides">${pair.sides.map((side,i)=>`<button class="pair-side" data-action="select" data-id="${esc(side.id)}" data-side="${i}">
        <span class="pair-art" data-kind="${esc(historyMedia.primary(side.id)?.kind)}">${mediaThumbnail(historyMedia.primary(side.id),lang,esc)||locator(side.id)}<span class="pair-letter">${'AB'[i]}</span></span>
        <strong>${esc(side.name[lang])} ${uiIcon('external')}</strong>
        <span class="pair-copy">${esc(side.text[lang])}</span>
        ${side.caption?`<small class="pair-caption">${esc(side.caption[lang])}</small>`:''}</button>`).join('')}</div>
    <button class="pair-open" data-action="compare-pair">${text(replace?'Replace comparison':'Compare stories',replace?'替换对照条目':'对照阅读')} ${uiIcon('arrow')}</button>
    <p class="pair-caption">${stamp(year)}${text(' falls within both stories. Open either for image dates and sources.','在两则故事的时段内。点开条目查看图像年代与出处。')}</p>
  </section>`;
}

export function pairLibrary(pairs,year,lang,esc) {
  return `<p class="eyebrow">${lang==='zh'?'同一时代':'Across the world'}</p>
    <h2>${lang==='zh'?'选择一组故事':'Explore two stories at a time'}</h2>
    <div class="pair-list">${pairs.map(p=>`<button data-action="visit-pair" data-id="${p.year}" ${p.year===year?'aria-current="true"':''}>
      <time>${formatYear(p.year,lang)}</time><span><strong>${esc(p.question[lang])}</strong>
      <small>${p.sides.map(side=>esc(side.name[lang])).join('  ·  ')}</small></span>${uiIcon('arrow')}</button>`).join('')}</div>`;
}

// The pin stays at the representative coordinate. Displace the badge, never
// its geographic anchor, when neighbouring locations share a few pixels.
export function placeBadges(points,width,height,compact=false) {
  const blocks=[];
  const near=points.length===2&&Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y)<90;
  return points.map(({x,y,name},index)=>{
    const w=compact?30:Math.ceil([...name].reduce((n,c)=>n+(c.charCodeAt(0)>255?13:7.4),0))+44;
    const h=30;
    const left=Math.max(4,Math.min(width-w-4,x-w/2));
    const above=y-h-15, below=y+15;
    const candidates=near&&index===1?[below,above]:[above,below];
    const inside=t=>t>=3 && t+h<=height-3;
    const clear=t=>inside(t)&&!blocks.some(b=>left<b.x+b.w+3&&left+w+3>b.x&&t<b.y+b.h+3&&t+h+3>b.y);
    const top=[...candidates,below+h+4,above-h-4].find(clear)??candidates.find(inside)??above;
    const box={x:left,y:top,w,h};
    blocks.push(box);
    return box;
  });
}

// For custom comparisons keep both entries in the reader, but mark only those
// whose date ranges actually include the map year.
export function comparisonMap({sides,lang,year,esc,historyMedia,markers,locator}){
 const zh=lang==='zh';
 return `<section class="pair-feature">
   <div class="compare-tools"><span class="eyebrow">${zh?'对照地图':'Compare on map'}</span>
     <button class="text-button" data-action="leave-comparison">${zh?'返回浏览':'Back to stories'}</button></div>
   <h1 tabindex="-1">${formatYear(year,lang)}</h1>
   <div class="pair-sides">${sides.map((s,i)=>`<button class="pair-side" data-action="select" data-id="${esc(s.id)}" data-side="${i}">
     <span class="pair-art" data-kind="${esc(historyMedia.primary(s.id)?.kind)}">${mediaThumbnail(historyMedia.primary(s.id),lang,esc)||locator(s.id)}<span class="pair-letter">${'AB'[i]}</span></span>
     <strong>${esc(s.name[lang])}</strong><span class="pair-place">${esc(s.place)}</span><span>${esc(s.period)}</span>
     <span class="pair-copy">${s.active?(zh?'时段内':'In this period'):(zh?'时段外':'Outside this period')}</span></button>`).join('')}</div>
   <button class="pair-open" data-action="review-comparison">${zh?'查看对照时间轴':'View comparison timeline'} ${uiIcon('arrow')}</button>
   <p class="pair-caption">${markers?(zh?'只标出时段涵盖所选年份的条目。图钉为地点参照，不代表当年行踪。':'Pins appear only within each story’s period. Places are reference points, not a person’s whereabouts that year.'):(zh?'故事图钉已隐藏。请在地图视图中开启。':'Story pins are hidden in Map view.')}</p>
 </section>`;
}
