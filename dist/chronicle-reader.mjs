import {formatPeriod,filterRecords} from './core.mjs';

export const periods={
 zhanguo:['Warring States','战国'],qin:['Qin','秦'],xihan:['Western Han','西汉'],donghan:['Eastern Han','东汉'],
 sanguo:['Three Kingdoms','三国'],xijin:['Western Jin','西晋'],dongjin:['Eastern Jin & Sixteen Kingdoms','东晋十六国'],
 nanbei:['Northern & Southern dynasties','南北朝'],sui:['Sui','隋'],tang:['Tang','唐'],wudai:['Five Dynasties','五代'],
 beisong:['Northern Song','北宋'],nansong:['Southern Song','南宋'],yuan:['Yuan','元'],ming:['Ming','明'],
 qing:['Qing','清'],roc:['Republican era','民国时期'],prc:['People’s Republic','中华人民共和国']
};
export function chronicleLink(lang){
 return `<button type="button" class="cr-link" data-action="chronicle">
  <svg viewBox="0 0 52 28" aria-hidden="true" width="52" height="28"><path stroke="currentColor" stroke-width="3" d="M2 26v-9M7 26V6M12 26v-5M17 26V9M22 26v-9M27 26V2M32 26v-11M37 26V8M42 26v-9M47 26V6"/></svg>
  ${lang==='zh'?'中国编年 · 检索 837 条记录':'China in 837 entries'} <span aria-hidden="true">→</span></button>`;
}
export function chronicleRows(records){
 return records.filter(r=>r.provenance?.status==='contextualized');
}
export function showChronicle({rows,lang,openDialog,sourceLink,esc,onMap}){
 const zh=lang==='zh',T=(a,b)=>zh?b:a,period=r=>r.provenance.periodId,era=k=>periods[k][zh?1:0];
 const calendar=r=>esc(formatPeriod(r,lang));
 const counts=new Map(Object.keys(periods).map(k=>[k,rows.filter(r=>period(r)===k).length]));
 const top=Math.max(...counts.values());
 const title=T('China in '+rows.length+' entries','中国编年 · '+rows.length+' 条记录');
 openDialog(`<section id="cr-reader">
  <h2>${title}</h2>
  <div class="cr-filter">
   <input type="search" placeholder="${T('Search in English or Chinese','中英文检索')}" aria-label="${T('Search these entries','检索编年记录')}">
   <select data-era aria-label="${T('Period','时期')}"><option value="">${T('All periods','全部时期')}</option>
    ${Array.from(counts,([k,n])=>`<option value="${k}">${era(k)} · ${n}</option>`).join('')}</select>
  </div>
  <div class="cr-strip" role="group" aria-label="${T('Entries by period','各时期收录条数')}">
   ${Array.from(counts,([k,n])=>`<button type="button" data-period="${k}" title="${era(k)} · ${n}" aria-label="${era(k)} · ${n}">
    <i style="height:${Math.round(32*n/top)+2}px"></i></button>`).join('')}
  </div>
  <div class="cr-label"><span>${era('zhanguo')}</span><span>${T('Entries per period','各时期条目数')}</span><span>${zh?'当代':'Modern'}</span></div>
  <div class="cr-step">
   <button type="button" data-delta="-1" aria-label="${T('Previous result','上一条')}">←</button>
   <select data-match aria-label="${T('Matching entries','符合条件的记录')}"></select>
   <button type="button" data-delta="1" aria-label="${T('Next result','下一条')}">→</button>
  </div>
  <article></article>
 </section>`,{wide:true});
 const root=document.getElementById('cr-reader'),q=selector=>root.querySelector(selector);
 const search=q('input'),select=q('[data-era]'),match=q('[data-match]'),article=q('article');
 let results=[],pos=0;
 function present(){
  const row=results[pos];
  match.disabled=!row;
  match.value=row?.id||'';
  q('[data-delta="-1"]').disabled=pos<=0;
  q('[data-delta="1"]').disabled=pos>=results.length-1;
  for(const button of root.querySelectorAll('[data-period]')){
   button.setAttribute('aria-pressed',String(button.dataset.period===select.value));
   button.classList.toggle('cr-here',button.dataset.period===(row&&period(row)));
  }
  if(!row){
   article.innerHTML=`<p role="status">${T('No entries match.','没有相符的记录。')}</p><button type="button" data-clear>${T('Clear filters','清除筛选')}</button>`;
   return;
  }
  const name=esc(row.title[lang]),place=esc(row.location.labelI18n?.[lang]||row.location.label);
  const raw=esc(row.provenance.originalText.title[lang]);
  article.innerHTML=`<header><div>${era(period(row))} · ${T('Atlas year','定位年份')} ${calendar(row)} · ${place}</div><span>${pos+1} / ${results.length}</span></header>
   <h3 aria-live="polite">${name}</h3>
   <p>${esc(row.summary[lang])}</p>
   ${onMap?`<button type="button" data-action="open-dialog-story" data-id="${row.id}">${T('Open on the atlas','在地图上查看')} ↗</button>`:''}
   <details><summary>${T('Sources and original wording','出处与原文')} · ${row.sources.length}</summary>
    <p>${T('Original heading','原始标题')} · ${raw}</p><p>${esc(row.dateNote[lang])}</p>
    <ol>${row.sources.map(s=>`<li>${sourceLink(s)}</li>`).join('')}</ol>
   </details>`;
 }
 function filter(){
  results=filterRecords(rows,{mode:'all',query:search.value}).filter(r=>!select.value||period(r)===select.value);
  pos=0;
  match.innerHTML=results.map(r=>`<option value="${r.id}">${calendar(r)} · ${esc(r.title[lang])}</option>`).join('');
  present();
 }
 search.oninput=filter;
 select.onchange=filter;
 match.onchange=()=>{pos=match.selectedIndex;present();};
 root.addEventListener('click',event=>{
  const b=event.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-period')){
   select.value=b.dataset.period===select.value?'':b.dataset.period;filter();
  }else if(b.hasAttribute('data-delta')){
   pos=Math.max(0,Math.min(results.length-1,pos+Number(b.dataset.delta)));present();
  }else if(b.hasAttribute('data-clear')){
   search.value='';select.value='';filter();search.focus();
  }
 });
 filter();
}
