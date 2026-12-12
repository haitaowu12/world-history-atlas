import test from 'node:test';
import assert from 'node:assert/strict';
import {loadFieldRecords,loadConnectedRecords,loadReaderRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {activeAt,filterRecords,validateRecords} from '../dist/core.mjs';
import {collections,connectedFiles,depthFile,applyDepth,byKey} from '../dist/connected-edition.mjs';
import {objects} from '../dist/connected-objects.mjs';
import {fieldFiles} from '../dist/field-edition.mjs';
import {auditExpansion} from '../dist/content-expansion.mjs';
import {journeys,earlySettlements} from '../dist/journeys.mjs';
import {buildReadingCatalog,filterReadings} from '../dist/reading-catalog.mjs';
import {localizedSourceNote} from '../dist/source-notes.mjs';

const previous=loadFieldRecords(),{records,people,courses,manifest}=loadReaderRecords();
const index=rows=>new Map(rows.map(row=>[row.id,row]));
const before=index(previous.records),now=index(records);
const additions=connectedFiles.flatMap(readAtlasData),reviews=readAtlasData(depthFile);
const languages=['en','zh'];
function bilingual(text){
 assert.match(text.en,/[A-Za-z0-9]/);
 assert.match(text.zh,/\p{Script=Han}/u);
}
function unique(values,label){
 assert.equal(new Set(values).size,values.length,label);
}

test('the connected edition adds 30 histories without losing earlier identities or biographies',()=>{
 assert.equal(before.size,2118);
 assert.equal(now.size,2148);
 assert.equal(people.length,290);
 assert.deepEqual(people.map(r=>r.id),previous.people.map(r=>r.id));
 assert.deepEqual(validateRecords(records),[]);
 const expansion=[...manifest.files.flatMap(f=>readAtlasData(f.file)),...fieldFiles.flatMap(readAtlasData),...additions];
 assert.deepEqual(auditExpansion(expansion,manifest,records),[]);
 assert.deepEqual(connectedFiles.map(f=>readAtlasData(f).length),[10,10,10]);
 assert.deepEqual(new Set(now.keys()),new Set([...before.keys(),...additions.map(r=>r.id)]));
 for(const row of additions){
  assert.ok(!before.has(row.id),row.id);
  assert.deepEqual(now.get(row.id),row);
  for(const value of [row.shortTitle,row.dateNote,row.location.labelI18n,row.expansion.reviewLimit])bilingual(value);
  assert.ok(row.sources.length>=2,row.id);
  assert.ok(Number.isInteger(row.start)&&Number.isInteger(row.end)&&row.start<=row.end,row.id);
  assert.ok(Math.abs(row.location.lat)<=90&&Math.abs(row.location.lon)<=180,row.id);
 }
});

test('30 reviewed entries retain their original wording, dates, map points, sources and links',()=>{
 const titleOnly=rows=>rows.filter(r=>languages.every(lang=>r.title[lang]===r.summary[lang]));
 assert.equal(titleOnly(previous.records).length,867);
 assert.equal(titleOnly(loadConnectedRecords().records).length,837);
 assert.equal(titleOnly(records).length,0);
 assert.equal(reviews.length,30);
 for(const entry of reviews){
  const old=before.get(entry.id),row=now.get(entry.id),p=row.provenance;
  assert.equal(old.provenance.status,'inherited');
  assert.deepEqual(old.title,old.summary);
  assert.equal(p.status,'reviewed');
  assert.deepEqual(p.originalText,{title:old.title,summary:old.summary});
  assert.equal(p.sourceCommit,old.provenance.sourceCommit);
  assert.deepEqual(p.sourceRecords,old.provenance.sourceRecords);
  for(const key of ['start','end','dateNote','location'])assert.deepEqual(row[key],old[key],entry.id);
  for(const key of ['lat','lon'])assert.equal(p.originalRecord.location[key],old.location[key]);
  assert.deepEqual(p.reviewSources,entry.sources);
  assert.deepEqual(row.sources,[...entry.sources,...old.sources]);
  assert.deepEqual(row.relatedIds,[...new Set([...(old.relatedIds||[]),...entry.relatedIds])]);
 }
 const entry=reviews[0],old=before.get(entry.id);
 assert.throws(()=>applyDepth([old],[entry,entry]),/duplicate/i);
 assert.throws(()=>applyDepth([now.get(entry.id)],[entry]),/source changed/i);
 assert.throws(()=>applyDepth([{...old,summary:entry.summary}],[entry]),/source changed/i);
});

test('both languages distinguish debated and later dates from the map year',()=>{
 const min=now.get('china-event-wudai-002'),beijing=now.get('china-landmark-058');
 assert.equal(min.start,909);
 for(const lang of languages)assert.match(min.summary[lang],/909.*910/u);
 assert.equal(beijing.start,938);
 assert.match(beijing.summary.en,/Youdu.*938.*Xijin.*1012/u);
 assert.match(beijing.summary.zh,/938年.*幽都府.*1012年.*析津府/u);
});

test('all 60 narratives are searchable and have bilingual evidence and working internal links',()=>{
 const rows=[...additions,...reviews],sources=rows.flatMap(row=>row.sources);
 unique(rows.map(r=>r.id),'record identities');
 for(const key of ['evidenceNote','evidenceNoteZh'])unique(sources.map(s=>s[key]),key);
 for(const entry of rows){
  const row=now.get(entry.id);
  assert.deepEqual(row.title,entry.title);
  assert.deepEqual(row.summary,entry.summary);
  bilingual(row.title);
  bilingual(row.summary);
  for(const lang of languages){
   assert.notEqual(row.summary[lang],row.title[lang]);
   const hits=filterRecords(records,{mode:'all',query:row.title[lang]});
   assert.ok(hits.some(r=>r.id===row.id),row.id+' '+lang);
  }
  assert.ok(entry.relatedIds.length&&entry.sources.length,row.id);
  unique(entry.relatedIds,row.id);
  for(const id of entry.relatedIds)assert.ok(now.has(id)&&id!==row.id,row.id+' → '+id);
  unique(entry.sources.map(s=>s.url),row.id);
  for(const source of entry.sources){
   assert.equal(new URL(source.url).protocol,'https:');
   assert.ok(source.title.trim()&&source.publisher.trim()&&source.retrieval.trim(),source.url);
   assert.equal(new Date(source.checkedAt).toISOString().slice(0,10),source.checkedAt);
   const note=localizedSourceNote(source,'zh');
   assert.equal(note.machine,false);
   bilingual({en:note.original,zh:note.text});
  }
 }
});

test('eight courses have bilingual readings and 52 active stops reaching every new history within one link',()=>{
 const catalog=buildReadingCatalog([...journeys,earlySettlements],courses,now);
 assert.equal(catalog.length,119);
 assert.equal(collections.length,8);
 unique(catalog.map(r=>r.id),'catalogue identities');
 const stops=collections.flatMap(c=>c.recordIds);
 assert.equal(stops.length,52);
 const reachable=new Set([...stops,...stops.flatMap(id=>now.get(id).relatedIds||[])]);
 for(const row of additions)assert.ok(reachable.has(row.id),row.id);
 for(const c of collections){
  assert.equal(byKey(c.key),c);
  assert.deepEqual(Object.keys(c.mapYears),c.recordIds);
  assert.equal(c.labels.length,c.recordIds.length);
  assert.ok(c.questions.length>0);
  [c.name,c.title,c.summary,c.activity,...c.labels,...c.questions].forEach(bilingual);
  for(const lang of languages)assert.ok(filterReadings(catalog,{query:c.title[lang]}).some(r=>r.id===c.id),c.id);
  for(const id of c.recordIds)assert.ok(Number.isInteger(c.mapYears[id])&&activeAt(now.get(id),c.mapYears[id]),id);
 }
});

test('42 comparisons retain catalogue identities, units, dimensions and bilingual labels',()=>{
 const all=Object.values(objects).flat();
 assert.equal(all.length,42);
 unique(all.map(o=>o.code),'accessions');
 unique(all.map(o=>o.url),'catalogue links');
 for(const [key,count] of Object.entries({pacific:15,silver:12,cotton:15})){
  assert.ok(byKey(key),key);
  assert.equal(objects[key].length,count);
  for(const item of objects[key]){
   [item.title,item.place,item.date].forEach(bilingual);
   assert.ok(item.code.trim());
   assert.match(item.url,/^https:\/\/www\.metmuseum\.org\/art\/collection\/search\/\d+$/);
   assert.ok(Number.isFinite(item.cm)&&item.cm>0,item.code);
   assert.match(item.axis,/^[DAHSWL]$/);
   assert.ok(['dish','bowl','jar','ewer','tile','coin','disc'].includes(item.shape),item.code);
  }
 }
 // The catalogue gives the Charles III medal diameter in millimetres.
 assert.equal(objects.silver.find(o=>o.code==='07.251.44').cm,5.7);
});
