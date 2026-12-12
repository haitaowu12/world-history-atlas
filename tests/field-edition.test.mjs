import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {loadAtlasRecords,loadReaderRecords,loadReaderMedia,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {activeAt,filterRecords,validateRecords} from '../dist/core.mjs';
import {fieldCourses,fieldFiles,fieldMediaFile} from '../dist/field-edition.mjs';
import {scenes,fieldContext} from '../dist/field-guide.mjs';
import {digits,cordExamples,fluteHz,flutePitches,footprints} from '../dist/field-illustrations.mjs';
import {auditExpansion} from '../dist/content-expansion.mjs';
import {localizedSourceNote} from '../dist/source-notes.mjs';
import {createHistoryMedia,auditHistoryMedia} from '../dist/history-media.mjs';
import {journeys,earlySettlements} from '../dist/journeys.mjs';
import {buildReadingCatalog,filterReadings} from '../dist/reading-catalog.mjs';

const base=loadAtlasRecords(),{manifest,records,courses,people}=loadReaderRecords();
const additions=fieldFiles.flatMap(readAtlasData);
const byId=new Map(records.map(r=>[r.id,r]));
const languages=['en','zh'];
function bilingual(x){
 assert.match(x.en,/[A-Za-z]/);
 assert.match(x.zh,/[\u3400-\u9fff]/u);
}
function checkSource(src){
 assert.equal(new URL(src.url).protocol,'https:');
 assert.ok(src.title&&src.publisher&&src.checkedAt);
 const note=localizedSourceNote(src,'zh');
 assert.equal(note.machine,false);
 bilingual({en:note.original,zh:note.text});
}

test('field histories are additional, searchable in both languages and covered by the expansion audit',()=>{
 assert.equal(base.records.length,2091);
 assert.equal(additions.length,27);
 assert.equal(people.length,290);
 assert.equal(records.length,2118);
 assert.deepEqual(validateRecords(records),[]);
 assert.deepEqual(auditExpansion([...manifest.files.flatMap(f=>readAtlasData(f.file)),...additions],manifest,records),[]);
 const old=new Set(base.records.map(r=>r.id));
 assert.equal(additions.flatMap(r=>r.sources).length,76);
 for(const row of additions){
  assert.ok(!old.has(row.id)&&byId.has(row.id),row.id);
  for(const key of ['title','summary','dateNote'])bilingual(row[key]);
  assert.ok(row.sources.length>=2,row.id);
  row.sources.forEach(checkSource);
  for(const id of row.relatedIds)assert.ok(byId.has(id)&&id!==row.id,id);
  for(const lang of languages){
   const hits=filterRecords(records,{mode:'all',query:row.title[lang]});
   assert.ok(hits.some(r=>r.id===row.id),row.id+' '+lang);
  }
 }
 const lives=additions.filter(r=>r.kind==='person');
 assert.equal(lives.length,12);
 assert.equal(lives.flatMap(r=>r.milestones).length,60);
 for(const person of lives){
  let last=person.start;
  for(const m of person.milestones){
   assert.ok(activeAt(person,m.year)&&last<=m.year,person.id);
   bilingual(m.title);bilingual(m.description);
   assert.ok(Number.isFinite(m.location.lat)&&Number.isFinite(m.location.lon));
   last=m.year;
  }
 }
});

test('dates keep the modern Monte Verde disagreement separate from proposed occupation windows',()=>{
 const debate=byId.get('monte-verde-peat-camp');
 assert.deepEqual([debate.start,debate.end],[2026,2026]);
 assert.ok(debate.sources.length>=3);
 const countSingle=list=>{
  const early=list.filter(r=>r.start<-3000);
  let count=0;
  for(let y=-13000;y<=-3001;y++){
   const regions=new Set(early.filter(r=>activeAt(r,y)).map(r=>r.region));
   assert.ok(regions.size>0,String(y));
   if(regions.size===1)count++;
  }
  return count;
 };
 assert.equal(countSingle(base.records),5398);
 assert.equal(countSingle(records),1807);
});

test('all 36 guided stops land on active records and cover each new history and illustration',()=>{
 const catalog=buildReadingCatalog([...journeys,earlySettlements],courses,byId);
 assert.equal(catalog.length,111);
 const stops=fieldCourses.flatMap(c=>c.recordIds);
 assert.equal(fieldCourses.length,6);
 assert.equal(stops.length,36);
 for(const r of [...additions,...scenes])assert.ok(stops.includes(r.id),r.id);
 for(const c of fieldCourses){
  [c.title,c.summary,c.activity,...c.questions].forEach(bilingual);
  for(const lang of languages)assert.ok(filterReadings(catalog,{query:c.title[lang]}).some(r=>r.id===c.id),c.id);
  for(const id of c.recordIds)assert.ok(activeAt(byId.get(id),c.mapYears[id]),id);
 }
});

test('reviewed images retain credits, file hashes and previous primary illustrations',()=>{
 const catalog=loadReaderMedia(),extra=readAtlasData(fieldMediaFile);
 const media=createHistoryMedia(catalog),before=createHistoryMedia(readAtlasData(manifest.mediaFile));
 assert.deepEqual(auditHistoryMedia(catalog,byId.keys()),[]);
 assert.equal(extra.items.length,43);
 assert.equal(media.items().length,612);
 assert.equal(media.coveredIds().length,1087);
 assert.equal(media.coveredIds().length-before.coveredIds().length,41);
 for(const id of before.coveredIds())assert.equal(media.primary(id).id,before.primary(id).id);
 for(const item of extra.items){
  const bytes=readFileSync(new URL('../dist/'+item.file,import.meta.url));
  assert.equal(bytes.length,item.bytes,item.file);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256,item.id);
 }
});

test('each illustrated step has complete copy, cited scope and a self-contained drawing in both languages',()=>{
 assert.equal(new Set(scenes.map(s=>s.id)).size,9);
 for(const s of scenes){
  assert.ok(byId.has(s.id)&&s.sources.length);
  s.sources.forEach(checkSource);
  [s.title,s.place,s.scope].forEach(bilingual);
  assert.equal(s.steps.length,3);
  for(const lang of languages){
   const drawings=s.steps.map((step,k)=>{
    bilingual(step.title);bilingual(step.text);
    const svg=s.draw(k,'scope',lang);
    assert.doesNotMatch(svg,/NaN|undefined|Infinity|<script|<foreignObject|href="https?:/i);
    const ids=[...svg.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(ids.length,new Set(ids).size);
    for(const [,id] of svg.matchAll(/url\(#([^)]+)\)/g))assert.ok(ids.includes(id),s.id+' '+id);
    return svg;
   });
   assert.equal(new Set(drawings).size,3,s.id);
  }
 }
});

test('overlapping measurements, empty tens and octave intervals survive rendering',()=>{
 assert.equal(footprints.length,18);
 assert.equal(new Set(footprints.map(([id])=>id)).size,18);
 assert.equal(new Set(footprints.map(([,x,y])=>x+','+y)).size,16);
 assert.deepEqual(cordExamples.map(digits),[[2,4,3],[2,0,1],[3,2,9]]);
 assert.deepEqual(flutePitches.map((_,i)=>Math.round(fluteHz(i))),[1760,1480,1319,1175,1047,988,880]);
});

test('only a known illustration and bounded step can replace a restored view',()=>{
 const fallback={panel:'atlas'},id=scenes[0].id;
 assert.equal(fieldContext('#illustration=constructor&frame=2',fallback),fallback);
 for(const frame of ['-1','3','99','1.5','x'])assert.equal(fieldContext('#illustration='+id+'&frame='+frame,fallback).frame,0);
 assert.deepEqual(fieldContext('#illustration='+id+'&frame=2',fallback),{panel:'illustration',id,frame:2});
});
