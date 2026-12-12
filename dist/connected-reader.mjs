import {mediaFigures} from './history-media.mjs';
import {byKey,collections,progressFor,phaseCount} from './connected-edition.mjs';
import {ceramicPlates,ceramicCSS} from './connected-ceramics.mjs';
import {workshopPlates,workshopCSS} from './connected-workshops.mjs';
import {cityPlates,cityCSS} from './connected-cities.mjs';
import {planetPlates} from './connected-planet.mjs';
import {hoursPlates} from './connected-hours.mjs';
import {printPlates} from './connected-print.mjs';
import {scenes} from './field-guide.mjs';
import {flows,initialFlow,networkSVG,placeSVG} from './connected-map.mjs';
import {gallery} from './connected-gallery.mjs';
import {objects} from './connected-objects.mjs';
import {evidence,checkChoices} from './connected-evidence.mjs';
import {formatYear,formatPeriod} from './core.mjs';

export const plates={...ceramicPlates,...workshopPlates,...cityPlates,...planetPlates,...hoursPlates,...printPlates};
const field=new Map(scenes.map(s=>[s.id,{...s,steps:s.steps.map(t=>({label:t.title,caption:t.text}))}]));
const artFor=id=>plates[id]||field.get(id);
const storageKey='atlas-connected-history-v1',covers=new Map();
const coverIds=['pacific-porcelain-fragments','silver-mountain','cotton-pattern','china-song-urban-markets','china-landmark-058','jikji-metal-type','british-factory-act-1833','aral-water-diversion'];
const defaults={pacific:[0,3],silver:[2,11],cotton:[0,6]};
function memory(){
 try{return JSON.parse(localStorage.getItem(storageKey))||{};}catch{return {};}
}
function cover(key,lang){
 const cacheKey=key+lang;
 if(!covers.has(cacheKey)){
  const id=coverIds[collections.findIndex(c=>c.key===key)];
  const art=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" style="font-family:system-ui,sans-serif">${plates[id].draw(key==='pacific'?2:1,'prev',lang)}</svg>`;
  covers.set(cacheKey,`<img alt="" width="640" height="360" src="data:image/svg+xml,${encodeURIComponent(art)}">`);
 }
 return covers.get(cacheKey);
}
export function invitation(lang,recordId='',compact=false){
 const saved=memory(),last=byKey(saved.last),zh=lang==='zh';
 const match=recordId?collections.find(c=>c.recordIds.includes(recordId)):last||collections[0];
 if(!match)return '';
 const stop=recordId?match.recordIds.indexOf(recordId):progressFor(match.key,saved[match.key]).stop;
 const tag=recordId?match.name[lang]:last?(zh?'继续探究':'Resume investigation'):(zh?'相连的世界':'The connected world');
 return `<button class="cw-launch ${compact?'cw-compact':''}" data-action="open-investigation" data-id="${match.key}" data-index="${stop}">${cover(match.key,lang)}
  <span><small>${tag} · ${stop+1}/${match.recordIds.length}</small><strong>${match.title[lang]}</strong></span><b aria-hidden="true">→</b></button>`;
}
export function connectedIndex(lang){
 const saved=memory();
 return `<details class="cw-index"><summary>${lang==='zh'?'相连的世界 · 8 条互动导读':'The connected world · 8 investigations'}</summary><div>${collections.map(c=>{
  const p=progressFor(c.key,saved[c.key]);
  return `<button data-action="open-investigation" data-id="${c.key}" data-index="${p.stop}">${cover(c.key,lang)}<small>${c.name[lang]} · ${p.stop+1}/${c.recordIds.length}</small><strong>${c.title[lang]}</strong></button>`;
 }).join('')}</div></details>`;
}
const icons={right:'M4 12H20M14 5L21 12L14 19',left:'M20 12H4M10 5L3 12L10 19',play:'M6 4L20 12L6 20Z',pause:'M8 5V19M16 5V19',rotate:'M3 9A9 9 0 1 1 4 17M3 3V9H9',plus:'M4 12H20M12 4V20',minus:'M4 12H20',reset:'M9 4H4V9M15 4H20V9M4 15V20H9M20 15V20H15'};
const icon=k=>`<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;

export function createConnectedReader({byId,getLand,getMedia,getPhotoURL,getLanguage,setLanguage,openDialog,sourceLink,escape:esc,updateURL,beginNavigation}){
 let guard,session;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function stop(){
  if(!guard)return;
  guard.abort();guard=null;session=null;
  const home=document.querySelector('#reading-start .cw-launch');
  if(home)home.outerHTML=invitation(getLanguage());
 }
 function resume(key,stop){
  const p=progressFor(key,memory()[key]);
  show(stop===undefined||p?.stop===stop?p:progressFor(key,{stop}));
 }
 function show(request){
  if(!request||!byKey(request.id))return;
  const book=byKey(request.id),key=book.key,ids=book.recordIds;
  const saved=memory(),answers=checkChoices(key,saved[key]?.answers);
  const pair=defaults[key]?.slice();
  if(pair&&Array.isArray(saved[key]?.pair)&&saved[key].pair.length===2&&new Set(saved[key].pair).size===2&&saved[key].pair.every(k=>Number.isInteger(k)&&objects[key][k]))pair.splice(0,2,...saved[key].pair);
  let {stop:index,view,frame}=progressFor(key,request);
  let row,art,lang,playing=false,timer,scale=1,angle=0,panX=0,panY=0,drag,selected=-1,answerIndex=0;
  const T=(en,cn)=>lang==='zh'?cn:en;
  const loc=x=>esc(x?.[lang]||x?.en||'');
  const q=k=>root.querySelector(k);
  const btn=(action,text,aria)=>`<button type="button" data-cw="${action}" aria-label="${aria}" title="${aria}">${text}</button>`;
  function choose(){
   row=byId(ids[index]);art=artFor(row.id);lang=getLanguage();
   if(view==='picture'&&!art){view='map';frame=flows[key]?initialFlow(key,index):0;}
   if(view==='objects'){frame=0;if(!pair)view='map';}
   if(view==='map'&&!flows[key])frame=0;
   if(view==='evidence'){answerIndex=Math.min(frame,evidence[key].length-1);frame=answerIndex;}
  }
  choose();
  openDialog(`<article id="cw-reader" data-key="${key}"><h2>${loc(book.title)}</h2></article>`,{nav:'journeys-nav'});
  const root=document.getElementById('cw-reader'),dialog=root.closest('dialog');
  guard=new AbortController();
  const {signal}=guard;
  session=()=>progressFor(key,{stop:index,view,frame});
  function save(){
   if(signal.aborted)return;
   try{
    const s=memory();
    localStorage.setItem(storageKey,JSON.stringify({...s,last:key,[key]:{stop:index,view,frame,pair,answers}}));
   }catch{ /* private browsing still supports URL navigation */ }
   updateURL();
  }
  function tab(name,label){
   return `<button data-cw="view" data-view="${name}" aria-pressed="${view===name}">${label}</button>`;
  }
  function plate(){
   const step=art.steps[frame];
   return `<div class="cw-stage" tabindex="0" role="group" aria-label="${T('Illustration. Pan with arrow keys when enlarged.','图解。放大后用方向键移动。')}">
    <svg class="cw-art" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">${art.draw(frame,'cwp',lang)}</svg><span class="cw-meter"></span></div>
    <div class="cw-controls">
    <button data-cw="play"></button>
    ${art.steps.map((s,i)=>`<button data-cw="phase" data-k="${i}" aria-label="${loc(s.label)}" aria-pressed="${frame===i}">${i+1}</button>`).join('')}
    <span class="cw-spacer"></span>
    ${btn('out',icon('minus'),T('Zoom out','缩小'))}${btn('in',icon('plus'),T('Zoom in','放大'))}
    ${row.id===ids[0]&&key==='pacific'?btn('rotate',icon('rotate'),T('Turn the fragment','转动瓷片')):''}
    ${btn('reset',icon('reset'),T('Reset view','重置视图'))}
    </div><div class="cw-note" aria-live="polite"><h3>${loc(step.label)}</h3><p>${loc(step.caption)}</p></div>`;
  }
  function map(){
   if(!flows[key]){
    return `<div class="cw-stage">${placeSVG(d3,getLand(),row,book.labels[index],lang)}</div>
    <div class="cw-note"><h3>${esc(row.location.labelI18n?.[lang]||row.location.label)}</h3><p>${loc(row.dateNote)||esc(formatPeriod(row,lang))}</p></div>`;
   }
   const options=flows[key],net=options[frame],detail=selected<0?null:byId(net.pins[selected].record);
   const attributes=[...new Set([net.story,...net.pins.map(x=>x.record)])].flatMap(id=>byId(id).sources);
   const links=[...net.sources,...attributes].filter((s,i,all)=>all.findIndex(x=>x.url===s.url)===i);
   return `<div class="cw-stage">${networkSVG(d3,getLand(),net,lang,selected)}</div>
    <div class="cw-controls"><button data-cw="play"></button>${options.map((s,i)=>`<button data-cw="phase" data-k="${i}" aria-pressed="${frame===i}">${loc(s.name)}</button>`).join('')}</div>
    <div class="cw-note" aria-live="polite"><h3>${T('Explore the connections','探索联系')}</h3><p>${loc(net.caption)}</p></div>
    <div class="cw-pins">${net.pins.map((pin,i)=>`<button data-cw="pin" data-k="${i}" aria-pressed="${selected===i}">${loc(pin.name)}</button>`).join('')}</div>
    ${detail?`<section class="cw-note cw-place"><strong>${loc(detail.shortTitle||detail.title)} · ${formatPeriod(detail,lang)}</strong><p>${loc(detail.summary)}</p></section>`:''}
    <details><summary>${T('Map sources and limits','地图来源与限制')}</summary><p>${T('The lines show selected links, not precise itineraries. Animation speed carries no time scale. Coastlines use Natural Earth at world scale.','线路表示选取的联系，不能作为精确行程。动画速度没有时间比例。海岸线取自 Natural Earth 世界尺度资料。')}</p>
    <ol>${links.map(x=>`<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)} ↗</a></li>`).join('')}</ol></details>`;
  }
  function lab(){
   const list=evidence[key],test=list[answerIndex],given=answers[answerIndex],match=given===test.correct,count=list.filter((t,i)=>t.correct===answers[i]).length;
   const note=given===null?null:byId(ids[given]).sources[0];
   const hint=note?(lang==='zh'?note.evidenceNoteZh:note.evidenceNote):'';
   return `<div class="cw-lab">
    <div class="cw-tests">${list.map((t,k)=>`<button data-cw="question" data-k="${k}" aria-pressed="${k===answerIndex}">${k+1}${t.correct===answers[k]?' ✓':''}</button>`).join('')}<small>${count} / ${list.length} ${T('supported','已有依据')}</small></div>
    <h3>${loc(test.question)}</h3>
    ${test.choices.map(k=>{const candidate=byId(ids[k]);return `<button class="cw-answer" data-cw="answer" data-k="${k}" aria-pressed="${given===k}"><span>${formatYear(book.mapYears[ids[k]],lang)}</span>${loc(candidate.shortTitle||candidate.title)}</button>`;}).join('')}
    <div class="cw-response" role="status">${given===null?T('Choose the record you would cite.','选择你会引用的记录。'):
     `<strong>${match?T('This record supports the claim.','这条记录能支持判断。'):T('Look again at what the source records.','再看这条史料实际记录了什么。')}</strong><p>${match?loc(test.why):hint?esc(hint):loc(byId(ids[given]).summary)}</p>
     <button data-cw="inspect" data-k="${given}">${T('Read this evidence','查看这条证据')} →</button>
     ${match&&count<list.length?`<button data-cw="question" data-k="${list.findIndex((t,k)=>t.correct!==answers[k])}">${T('Next question','下一题')} →</button>`:''}`}</div>
    ${count===list.length?`<div class="cw-recap"><strong>${T('Try your own explanation','试着自己解读')}</strong><p>${loc(book.activity)}</p></div>`:''}
   </div>`;
  }
  function controls(){
   const play=q('[data-cw=play]');
   if(!play)return;
   play.innerHTML=playing?icon('pause')+T('Pause','暂停'):reduced.matches?icon('right')+T('Next','下一步'):icon('play')+T(frame===phaseCount(key,view)-1?'Replay':'Play',frame===phaseCount(key,view)-1?'重播':'播放');
   play.setAttribute('aria-pressed',String(playing));
  }
  function playback(on=false){
   clearTimeout(timer);
   playing=!!on&&!reduced.matches&&!!q('[data-cw=play]');
   root.classList.toggle('connected-playing',playing);controls();
   if(playing)timer=setTimeout(()=>{
    if(signal.aborted||!root.isConnected)return;
    if(frame===phaseCount(key,view)-1){playback();return;}
    movePhase(frame+1,true);
   },9000);
  }
  function reset(){scale=1;angle=0;panX=0;panY=0;drag=null;}
  function transform(){
   const stage=q('.cw-stage'),svg=stage?.querySelector('svg');
   if(!svg||view!=='picture')return;
   const maxX=(scale-1)*stage.clientWidth/2,maxY=(scale-1)*stage.clientHeight/2;
   panX=Math.min(maxX,Math.max(-maxX,panX));panY=Math.min(maxY,Math.max(-maxY,panY));
   stage.classList.toggle('zoomed',scale>1);
   svg.style.transform=`translate(${panX}px,${panY}px) scale(${scale})`;
   const fragment=svg.querySelector('[data-fragment]');
   if(fragment)fragment.setAttribute('transform',`rotate(${angle} 320 162)`);
   svg.querySelectorAll('[data-callout]').forEach(g=>g.style.visibility=angle?'hidden':'');
   q('[data-cw=out]').disabled=scale<=1;
   q('[data-cw=in]').disabled=scale>=3;
  }
  function inspectPhoto(trigger,side){
   const item=objects[key][pair[side]];
   const viewer=document.createElement('dialog');
   viewer.className='cw-enlarge';
   viewer.setAttribute('aria-labelledby','cw-object-name');
   viewer.innerHTML=`<header><strong id="cw-object-name">${loc(item.title)} · ${esc(item.code)}</strong>
    <button type="button" aria-pressed="false">${T('Zoom in','放大')}</button>
    <button type="button" autofocus>${T('Close','关闭')}</button></header>
    <div tabindex="0"><img src="${esc(trigger.querySelector('img').src)}" alt="${loc(item.title)} · ${loc(item.place)} · ${loc(item.date)}"></div>
    <small>The Metropolitan Museum of Art · ${esc(item.credit)} · ${T('Public domain','公有领域')}</small>`;
   const [zoom,close]=viewer.querySelectorAll('button');
   const area=viewer.querySelector('div');
   function magnify(){
    const expanded=area.classList.toggle('expanded');
    zoom.textContent=expanded?T('Fit','适应屏幕'):T('Zoom in','放大');
    zoom.setAttribute('aria-pressed',String(expanded));
    area.scrollLeft=(area.scrollWidth-area.clientWidth)/2;
    area.scrollTop=(area.scrollHeight-area.clientHeight)/2;
   }
   zoom.onclick=magnify;
   area.querySelector('img').onclick=magnify;
   close.onclick=()=>viewer.close();
   viewer.onclose=()=>{viewer.remove();trigger.focus({preventScroll:true});};
   viewer.onclick=e=>e.stopPropagation();
   root.append(viewer);viewer.showModal();
  }
  function stageHTML(){
   return view==='evidence'?lab():view==='objects'?gallery(key,pair,lang,esc,getPhotoURL):view==='map'?map():plate();
  }
  function present(selector,play=false){
   q('.cw-scene').innerHTML=stageHTML();transform();playback(play);
   if(selector)q(selector)?.focus({preventScroll:true});
   save();
  }
  function movePhase(k,auto=false){
   const target=document.activeElement?.dataset?.cw;
   frame=k;selected=-1;reset();
   present(target==='play'?'[data-cw=play]':`[data-cw=phase][data-k="${k}"]`,auto);
  }
  function historicalImages(){
   const media=getMedia();
   const links={'pacific-kiln':'china-batch-05-kendi','cotton-pattern':'world-batch-04-met-231243','silver-mountain':'global-stories-27-potosi-1553'};
   const items=[...media.forRecord(row.id)];
   const comparison=media.items().find(x=>x.id===links[row.id]);
   if(comparison&&!items.some(x=>x.id===comparison.id))items.push(comparison);
   return items.length?`<details class="cw-archive"><summary>${T('Historical images for comparison','历史图像对读')} · ${items.length}</summary>${mediaFigures(items,lang,esc)}</details>`:'';
  }
  function render(focus=''){
   playback();reset();selected=-1;choose();
   const storyYear=book.mapYears[row.id],ends=index===ids.length-1;
   const badge=T('The connected world','相连的世界'),section=T('Choose an investigation','选择探究主题');
   const label=art?T('Illustration','图解'):'';
   const sourceItems=(sources)=>`<ol class="detail-sources">${sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol>`;
   const name=loc(row.title);
   const extras=pair?({pacific:['pacific-cebu','pacific-guam','pacific-puebla'],silver:['silver-panama','silver-manila','silver-iwami'],cotton:['cotton-fustat','cotton-lowell','cotton-bombay']})[key]:[];
   root.innerHTML=`<style>@media(prefers-reduced-motion:no-preference){${ceramicCSS}${workshopCSS}${cityCSS}}</style>
    <header class="cw-bar-top"><strong>${badge}</strong>
     <select data-series aria-label="${section}">${collections.map((c,i)=>`<option value="${c.key}" ${key===c.key?'selected':''}>${String(i+1).padStart(2,'0')} · ${loc(c.name)}</option>`).join('')}</select>
     <button data-cw="language">${T('中文','English')}</button></header>
    <h2 tabindex="-1" id="dialog-title">${loc(book.title)}</h2>
    <nav class="cw-rail" aria-label="${T('Chapters in reading order','按阅读顺序排列的章节')}" style="--count:${ids.length}">${ids.map((id,i)=>`<button data-cw="stop" data-k="${i}" aria-current="${index===i?'step':'false'}" aria-label="${i+1} · ${loc(book.labels[i])} · ${formatYear(book.mapYears[id],lang)}"><b>${i+1}</b><span>${loc(book.labels[i])}<small>${formatYear(book.mapYears[id],lang)}</small></span></button>`).join('')}</nav>
    <div class="cw-main">
    <div class="cw-left">
    <div class="cw-tabs" role="group" aria-label="${T('Explore the evidence','探索证据')}">
     ${art?tab('picture',label):''}${tab('map',flows[key]?T('Routes','路线'):T('Location','位置'))}
     ${pair?tab('objects',T('Objects','器物')):''}${tab('evidence',T('Investigate','探究'))}
    </div>
    <div class="cw-scene"></div>
    </div>
    <div class="cw-read">
     <div class="cw-dateline">${formatYear(storyYear,lang)} · ${loc(book.labels[index])}</div>
     <h3 tabindex="-1">${name}</h3>
     <div class="cw-body">${row.summary[lang].split(/\n+/).map(t=>`<p>${esc(t)}</p>`).join('')}</div>
     <button class="cw-atlas" data-action="connected-map" data-id="${book.id}" data-index="${index}">${T('Open on the atlas','在地图上查看')} ${icon('right')}</button>
     ${storyYear===1600?`<button class="cw-atlas" data-action="ming-places">${T('Compare China in 1600','对照 1600 年的中国')} ↗</button>`:''}
     ${historicalImages()}
     <details class="cw-sources"><summary>${T('Dates and sources','年代与来源')} · ${row.sources.length+(art?.sources?.length||0)}</summary>
     <small>${esc(formatPeriod(row,lang))}</small><p>${loc(row.dateNote)}</p>${sourceItems(row.sources)}
     ${art?`<h4>${T('Drawing references','图解资料')}</h4>${art.scope?`<p>${loc(art.scope)}</p>`:''}${sourceItems(art.sources)}`:''}</details>
     ${extras.length?`<details><summary>${T('Alongside this story','延伸阅读')} · 3</summary>${extras.map(id=>{
       const x=byId(id);return `<details><summary>${loc(x.shortTitle||x.title)}</summary><small>${formatPeriod(x,lang)}</small><p>${loc(x.summary)}</p>${sourceItems(x.sources)}<button class="cw-atlas" data-action="open-dialog-story" data-id="${id}">${T('Open on the atlas','在地图上查看')} →</button></details>`;
     }).join('')}</details>`:''}
    </div></div>
    <footer class="cw-bottom"><button data-cw="previous" ${index===0?'disabled':''}>${icon('left')} ${T('Previous','上一章')}</button>
    <span>${String(index+1).padStart(2,'0')} / ${String(ids.length).padStart(2,'0')}</span>
    <button data-cw="next">${ends?view==='evidence'?T('More readings','更多阅读'):T('Test the evidence','检验证据'):loc(book.labels[index+1])} ${icon('right')}</button></footer>`;
   root.lang=lang==='zh'?'zh-CN':'en';
   present(focus);
   const rail=q('.cw-rail'),button=q('.cw-rail [aria-current=step]');
   rail.scrollLeft=button.offsetLeft-(rail.clientWidth-button.offsetWidth)/2;
   if(!focus){dialog.scrollTop=0;q('h2').focus({preventScroll:true});}
  }
  function step(i){
   if(i<0||i>=ids.length||i===index)return;
   beginNavigation();index=i;frame=0;view='picture';render();
  }
  function goView(next){
   view=next;frame=view==='map'&&flows[key]?initialFlow(key,index):view==='evidence'?answerIndex:0;
   render(`[data-view="${view}"]`);
  }
  signal.addEventListener('abort',()=>{clearTimeout(timer);root.classList.remove('connected-playing');},{once:true});
  reduced.addEventListener?.('change',()=>playback(),{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)playback();},{signal});
  root.addEventListener('toggle',e=>{if(e.target.open)playback();},{capture:true,signal});
  root.addEventListener('change',e=>{
   if(e.target.hasAttribute('data-series')){
    const next=e.target.value;beginNavigation();
    show(progressFor(next,memory()[next]));return;
   }
   if(e.target.hasAttribute('data-piece')){
    const side=Number(e.target.dataset.piece);
    pair[side]=Number(e.target.value);present(`[data-piece="${side}"]`);
   }
  },{signal});
  root.addEventListener('click',async e=>{
   const pin=e.target.closest('[data-network-pin]');
   if(pin){q('.cw-pins button[data-k="'+pin.dataset.networkPin+'"]')?.click();return;}
   const el=e.target.closest('[data-cw]');if(!el)return;
   const action=el.dataset.cw,k=Number(el.dataset.k);
   if(action==='photo'){inspectPhoto(el,k);return;}
   if(action==='language'){
    playback();el.disabled=true;
    await setLanguage(lang==='zh'?'en':'zh');
    if(!signal.aborted)render('[data-cw=language]');
   }else if(action==='view')goView(el.dataset.view);
   else if(action==='stop')step(k);
   else if(action==='inspect'){
    step(k);playback();const details=q('.cw-sources');details.open=true;
    details.querySelector('summary').focus();details.scrollIntoView({block:'nearest'});
   }
   else if(action==='next'){
    if(index<ids.length-1)step(index+1);
    else if(view!=='evidence'){goView('evidence');dialog.scrollTop=0;}
    else{beginNavigation();document.getElementById('journeys-nav').click();}
   }else if(action==='previous')step(index-1);
   else if(action==='phase')movePhase(k);
   else if(action==='play'){
    if(reduced.matches)movePhase((frame+1)%phaseCount(key,view));
    else if(playing)playback();
    else if(frame===phaseCount(key,view)-1)movePhase(0,true);
    else playback(true);
   }else if(action==='pin'){
    selected=selected===k?-1:k;present(`[data-cw=pin][data-k="${k}"]`);
   }else if(action==='question'||action==='answer'){
    if(action==='question')frame=answerIndex=k;
    else answers[answerIndex]=k;
    present(`[data-cw="${action}"][data-k="${k}"]`);
   }else{
    playback();
    if(action==='in')scale=Math.min(3,scale+.5);
    if(action==='out')scale=Math.max(1,scale-.5);
    if(action==='rotate')angle=(angle+45)%360;
    if(action==='reset')reset();
    transform();
   }
  },{signal});
  root.addEventListener('keydown',e=>{
   const dir={ArrowRight:[-1,0],ArrowLeft:[1,0],ArrowDown:[0,-1],ArrowUp:[0,1]}[e.key];
   if(!e.target.matches('.cw-stage.zoomed')||!dir)return;
   e.preventDefault();panX+=dir[0]*36;panY+=dir[1]*36;transform();
  },{signal});
  root.addEventListener('pointerdown',e=>{
   const stage=e.target.closest('.cw-stage.zoomed');if(!stage||!e.isPrimary)return;
   stage.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX-panX,y:e.clientY-panY};
  },{signal});
  root.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return;
   panX=e.clientX-drag.x;panY=e.clientY-drag.y;transform();
  },{signal});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])root.addEventListener(event,()=>{drag=null;},{signal});
  render();
 }
 return {show,stop,resume,context:()=>session?.()};
}
