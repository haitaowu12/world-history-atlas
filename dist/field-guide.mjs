import {waterScenes} from './field-water.mjs';
import {craftScenes,flutePitches,fluteHz,cordExamples,digits} from './field-illustrations.mjs';
import {fieldCourses} from './field-edition.mjs';
import {formatPeriod} from './core.mjs';

export const scenes=[waterScenes[0],craftScenes[0],craftScenes[4],waterScenes[1],craftScenes[2],craftScenes[1],craftScenes[5],waterScenes[2],craftScenes[3]];
const find=id=>scenes.find(s=>s.id===id);
const icon=(kind='play')=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">${kind==='pause'?'<path d="M5 4h5v16H5zM14 4h5v16h-5z"/>':kind==='play'?'<path d="M6 3L21 12L6 21Z"/>':'<path fill="none" stroke="currentColor" stroke-width="2" d="M5 12h14m-6-6 6 6-6 6"/>'}</svg>`;
const frame=(scene,step,uid,lang,options)=>`<svg class="field-art" aria-hidden="true" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">${scene.draw(step,uid,lang,options)}</svg>`;
const thumbs=new Map();
function thumbnail(scene,lang,slot){
 const key=slot+lang+scenes.indexOf(scene);
 // Keep all nine previews outside the active SVG tree. Repeated scene
 // changes can reuse the decoded image and only animate the current drawing.
 if(!thumbs.has(key)){
  const svg=frame(scene,1,key,lang).replace('<svg ','<svg style="font-family:system-ui,sans-serif" ');
  thumbs.set(key,`<img class="field-art" alt="" width="640" height="360" src="data:image/svg+xml,${encodeURIComponent(svg)}">`);
 }
 return thumbs.get(key);
}
export function fieldTeaser(lang,id='',slot='lead'){
 const scene=id?find(id):scenes[0],zh=lang==='zh';
 if(!scene)return '';
 const label=zh?'图说历史':'History in motion';
 return `<button type="button" class="field-teaser" data-action="field-scene" data-id="${scene.id}">
   <span class="field-preview">${thumbnail(scene,lang,slot)}<i>${icon()}</i></span>
   <span><strong>${id?scene.title[lang]:label}</strong><small>${id?(zh?'打开互动图解':'Explore the illustration'):(zh?'9 幅互动图解 · 6 条导读':'9 interactive illustrations · 6 readings')}</small></span>${icon('arrow')}</button>`;
}
export function fieldContext(hash,fallback){
 const p=new URLSearchParams(hash.replace(/^#/,''));
 const id=p.get('illustration');
 if(!find(id))return fallback;
 const frame=/^[012]$/.test(p.get('frame'))?Number(p.get('frame')):0;
 if(fallback?.panel==='illustration'&&fallback.id===id&&fallback.frame===frame)return fallback;
 return {panel:'illustration',id,frame};
}
export function createFieldGuide({byId,escape:esc,openDialog,getLanguage,updateURL,sourceLink}){
 let controller,ctx;
 const stop=()=>{
  controller?.abort();controller=null;
  if(ctx){
   const prior=ctx;ctx=null;
   if(prior.state!=='closed')prior.close().catch(()=>{});
  }
 };
 async function tone(index,status){
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   const active=ctx??=new Audio();
   if(active.state!=='running')await active.resume();
   if(active!==ctx||!status.isConnected)return;
   const osc=active.createOscillator(),volume=active.createGain(),t=active.currentTime;
   osc.frequency.value=fluteHz(index);
   volume.gain.setValueAtTime(0,t);
   volume.gain.linearRampToValueAtTime(.07,t+.04);
   volume.gain.exponentialRampToValueAtTime(.0001,t+.65);
   osc.connect(volume);volume.connect(active.destination);
   osc.onended=()=>{osc.disconnect();volume.disconnect();};
   osc.start(t);osc.stop(t+.67);
  }catch{status.textContent=getLanguage()==='zh'?'此设备暂时无法播放声音。':'Audio unavailable on this device.';}
 }
 function show(id,index=0){
  const item=find(id);
  if(!item)return;
  const lang=getLanguage(),zh=lang==='zh',t=(en,cn)=>zh?cn:en,L=x=>esc(x[lang]);
  const row=byId(id),isFlute=item.id==='jiahu-crane-flutes',isCord=item.id==='inka-quipu-recordkeeping';
  const i=scenes.indexOf(item);
  let stage=Number.isInteger(index)&&item.steps[index]?index:0;
  const duration=9000;
  let playing=false,timer,amount=243,hole;
  const controls=isFlute?flutePitches:isCord?cordExamples:[];
  const gallery=scenes.map(s=>`<button class="field-tile" data-action="field-scene" data-id="${s.id}" ${s===item?'aria-current="true"':''}><span>${thumbnail(s,lang,'tile')}</span>
    <strong>${L(s.title)}</strong><small>${L(s.place)}</small></button>`).join('');
  const courses=fieldCourses.map(c=>`<button class="field-course" data-action="open-course" data-id="${c.id}">
   <strong>${L(c.title)} ${icon('arrow')}</strong><span>${L(c.summary)}</span><small>${c.recordIds.length} ${t('stops','站')} · ${c.estimatedMinutes} ${t('min','分钟')}</small></button>`).join('');
  const interactive=controls.length?`<div class="field-interact"><div class="field-options" role="group" aria-label="${isFlute?t('Play a comparison tone','试听合成音'):t('Choose an example','选择示例')}">
    ${controls.map((v,k)=>`<button data-option="${k}" aria-pressed="false">${isFlute?`<small>${k+1}</small>`:''}${v}</button>`).join('')}</div>
    <div class="field-result" role="status"></div></div>`:'';
  openDialog(`<section id="field-guide" data-scene="${item.id}" data-frame="${stage}">
   <div class="field-heading"><button data-field="gallery">${t('History in motion','图说历史')} <span>${String(i+1).padStart(2,'0')} / 09 ↓</span></button>
    <button data-field="readings">${t('New readings','新导读')} ↓</button></div>
   <h2>${L(item.title)}</h2>
   <p class="field-meta">${L(item.place)} · ${esc(formatPeriod(row,lang))}</p>
   <div class="field-work"><div class="field-stage"><div class="field-diagram"></div>
   <div class="field-transport"><button data-field="play"></button>
    ${item.steps.map((step,k)=>`<button data-step="${k}" aria-label="${k+1}. ${L(step.title)}" aria-pressed="false">${k+1}</button>`).join('')}
   </div>${interactive}</div>
   <div class="field-copy"><div aria-live="polite" aria-atomic="true"><h3></h3><p class="field-narrative"></p></div>
    <button class="field-story" data-action="open-dialog-story" data-id="${id}">${t('Read the story on the map','在地图上阅读故事')} ${icon('arrow')}</button>
    <p class="field-scope">${L(item.scope)}</p>
    <details><summary>${t('Sources','参考资料')} · ${item.sources.length}</summary><ol class="detail-sources">${item.sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol></details>
   </div></div>
   <section class="field-shelf"><h3 id="field-gallery" tabindex="-1">${t('Explore all nine illustrations','浏览全部九幅图解')}</h3><div class="field-tiles">${gallery}</div></section>
   <section class="field-shelf"><h3 id="field-readings" tabindex="-1">${t('Six readings across the map','六条跨地区导读')}</h3><div class="field-courses">${courses}</div></section>
   </section>`,{nav:'journeys-nav'});
  const root=document.querySelector('#field-guide'),get=q=>root.querySelector(q),motion=matchMedia('(prefers-reduced-motion: reduce)');
  root.style.setProperty('--step-time',duration+'ms');
  controller=new AbortController();
  const {signal}=controller;
  signal.addEventListener('abort',()=>clearTimeout(timer),{once:true});
  function playback(on){
   clearTimeout(timer);playing=on&&!motion.matches;
   root.classList.toggle('field-playing',playing);
   const play=get('[data-field="play"]');
   play.innerHTML=icon(playing?'pause':'play')+(playing?t('Pause','暂停'):motion.matches?t('Next','下一步'):stage===2?t('Replay','重播'):t('Play','播放'));
   if(playing)timer=setTimeout(()=>{
    if(signal.aborted||!root.isConnected)return;
    if(stage===2){playback(false);return;}
    showStep(stage+1,true);
   },duration);
  }
  function draw(){
   get('.field-diagram').innerHTML=frame(item,stage,'full'+i,lang,{amount,hole})+'<span class="field-clock" aria-hidden="true"></span>';
   if(!controls.length)return;
   const active=isFlute?hole??[4,2,6][stage]:cordExamples.indexOf(amount);
   root.querySelectorAll('[data-option]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.option===active)));
   get('.field-result').textContent=isFlute?
    t('Tap a note for synthesized audio','点按音名试听合成音')+' · '+flutePitches[active]+' ≈ '+Math.round(fluteHz(active))+' Hz':
    t('Choose a number','选择数字')+' · '+digits(amount).map((n,i)=>n*[100,10,1][i]).join(' + ')+' = '+amount;
  }
  function showStep(k,auto){
   stage=k;hole=undefined;root.dataset.frame=String(k);
   get('.field-copy h3').textContent=item.steps[k].title[lang];
   get('.field-narrative').textContent=item.steps[k].text[lang];
   root.querySelectorAll('[data-step]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.step===k)));
   playback(auto);draw();updateURL();
  }
  motion.addEventListener?.('change',()=>playback(false),{signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)playback(false);},{signal});
  root.addEventListener('toggle',e=>{if(e.target.open)playback(false);},{signal,capture:true});
  root.addEventListener('click',e=>{
   const el=e.target.closest('button');
   if(!el)return;
   if(el.hasAttribute('data-step'))showStep(+el.dataset.step,false);
   if(el.hasAttribute('data-option')){
    playback(false);
    if(isFlute)hole=+el.dataset.option;
    else amount=cordExamples[+el.dataset.option];
    draw();
    if(isFlute)tone(hole,get('.field-result'));
   }
   const action=el.dataset.field;
   if(action==='play'){
    if(motion.matches)showStep((stage+1)%3,false);
    else if(playing)playback(false);
    else if(stage===2)showStep(0,true);
    else playback(true);
   }
   if(action==='gallery'||action==='readings'){
    playback(false);
    const anchor=get('#field-'+action);
    anchor.focus({preventScroll:true});anchor.scrollIntoView({block:'start',behavior:'instant'});
   }
  },{signal});
  showStep(stage,false);
 }
 return {show,stop};
}
