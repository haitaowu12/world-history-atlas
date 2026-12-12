import {safeSourceURL} from './core.mjs';

// Each source key is local to its period file. Reuse one citation object per
// key while keeping its relationship to each chronicle entry explicit.
export const chronicleFiles=['early','hanjin','mingyuan','tang','song','modern'].map(key=>'chronicle-'+key+'.json');
const bilingual=value=>['en','zh'].every(lang=>typeof value?.[lang]==='string'&&value[lang].trim());
const thin=row=>row?.provenance?.dataset==='jiangshan'&&row.provenance.status==='inherited'&&
 row.title.en===row.summary.en&&row.title.zh===row.summary.zh;
const distinct=list=>Array.isArray(list)&&new Set(list).size===list.length;
export function applyChronicle(records,groups){
 const byId=new Map(records.map(r=>[r.id,r])),updated=new Map();
 for(const {entries,sources} of groups){
  const refs=new Map(Object.entries(sources).map(([key,s])=>{
   if(!safeSourceURL(s.url)||![s.publisher,s.title,s.evidenceNote,s.evidenceNoteZh].every(v=>typeof v==='string'&&v.trim()))
    throw Error('Incomplete chronicle source '+key);
   return [key,{checkedAt:'2026-12-12',...s}];
  }));
  for(const {id,title,summary,sourceKeys,relatedIds} of entries){
   const row=byId.get(id);
   if(!thin(row)||updated.has(id))throw Error('Changed or duplicate chronicle target '+id);
   const name=title??row.title;
   if(!bilingual(name)||!bilingual(summary)||['en','zh'].some(lang=>[name[lang],row.title[lang]].includes(summary[lang])))
    throw Error('Missing chronicle text '+id);
   if(!distinct(relatedIds)||!relatedIds.length||relatedIds.some(peer=>peer===id||!byId.has(peer)))throw Error('Invalid chronicle link '+id);
   if(!distinct(sourceKeys)||sourceKeys.some(key=>!refs.has(key))||!sourceKeys.length)
    throw Error('Invalid chronicle evidence '+id);
   const evidence=sourceKeys.map(k=>refs.get(k));
   const earlier={title:row.title,summary:row.summary};
   const original=row.provenance.originalText??earlier;
   const provenance={...row.provenance,status:'contextualized',originalText:original,
    ...(original!==earlier?{previousText:earlier}:{}),
    originalRecord:row.provenance.originalRecord??{start:row.start,end:row.end,location:row.location,dateNote:row.dateNote},
    contextSources:evidence};
   updated.set(id,{...row,title:name,summary,provenance,
    aliases:[...new Set([...(row.aliases||[]),...(title?[row.title.en,row.title.zh]:[])])],
    sources:[...evidence,...row.sources],
    relatedIds:[...new Set([...relatedIds,...(row.relatedIds||[])])]});
  }
 }
 return records.map(r=>updated.get(r.id)??r);
}
