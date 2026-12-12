import test from 'node:test';
import assert from 'node:assert/strict';
import {readAtlasData,loadConnectedRecords,loadReaderRecords} from '../scripts/lib/atlas-records.mjs';
import {applyChronicle,chronicleFiles} from '../dist/chronicle.mjs';
import {chronicleRows,periods} from '../dist/chronicle-reader.mjs';
import {filterRecords,relatedRecords,validateRecords} from '../dist/core.mjs';
import {localizedSourceNote} from '../dist/source-notes.mjs';

const previous=loadConnectedRecords().records;
const original=new Map(previous.map(r=>[r.id,r]));
const {records}=loadReaderRecords();
const active=chronicleRows(records);
const groups=chronicleFiles.map(readAtlasData);
const expected=previous.filter(r=>r.title.en===r.summary.en&&r.title.zh===r.summary.zh);

test('the six chronological files address every inherited title stub exactly once',()=>{
 assert.equal(expected.length,837);
 assert.equal(chronicleFiles.length,6);
 assert.deepEqual(new Set(active.map(r=>r.id)),new Set(expected.map(r=>r.id)));
 assert.equal(active.length,837);
 assert.equal(records.length,2148);
 assert.deepEqual(validateRecords(records),[]);
 assert.deepEqual(new Set(active.map(r=>r.provenance.periodId)),new Set(Object.keys(periods)));
 for(const lang of ['en','zh']){
  assert.equal(new Set(active.map(r=>r.summary[lang])).size,837);
  for(const row of active){
   assert.notEqual(row.title[lang].trim(),row.summary[lang].trim(),row.id);
   assert.match(row.summary[lang],lang==='zh'?/[\u3400-\u9fff]/u:/[a-z]/i);
  }
 }
 for(const row of records.filter(r=>r.provenance?.status!=='contextualized'))assert.deepEqual(row,original.get(row.id));
});

test('new text retains original evidence, chronology, aliases, relationships and earlier corrections',()=>{
 const index=new Map(records.map(r=>[r.id,r]));
 for(const row of active){
  const old=original.get(row.id),p=row.provenance;
  assert.deepEqual(p.originalText,old.provenance.originalText??{title:old.title,summary:old.summary});
  if(old.provenance.originalText)assert.deepEqual(p.previousText,{title:old.title,summary:old.summary});
  for(const field of ['id','kind','start','end','location','locationPrecision','dateNote','theme','region'])
   assert.deepEqual(row[field],old[field],row.id+' '+field);
  for(const field of ['sourceCommit','sourceRecords','periodId','reviewIssues'])
   assert.deepEqual(p[field],old.provenance[field],row.id+' '+field);
  for(const id of old.relatedIds||[])assert.ok(row.relatedIds.includes(id));
  for(const alias of old.aliases||[])assert.ok(row.aliases.includes(alias));
  if(row.title.en!==old.title.en)assert.ok(row.aliases.includes(old.title.en));
  if(row.title.zh!==old.title.zh)assert.ok(row.aliases.includes(old.title.zh));
  assert.ok(row.relatedIds.length>0,row.id);
  assert.ok(row.relatedIds.every(id=>index.has(id)&&id!==row.id),row.id);
  assert.equal(relatedRecords(records,row)[0].id,row.relatedIds[0]);
  assert.deepEqual(row.sources,[...p.contextSources,...old.sources]);
  for(const source of p.contextSources){
   assert.equal(localizedSourceNote(source,'zh').text,source.evidenceNoteZh);
   assert.ok(source.evidenceNote.length&&source.checkedAt);
  }
 }
 for(const {sources,entries} of groups){
  assert.deepEqual(new Set(entries.flatMap(e=>e.sourceKeys)),new Set(Object.keys(sources)));
  for(const entry of entries){
   assert.ok(entry.sourceKeys.length>0,entry.id);
   assert.ok(entry.relatedIds.length>0,entry.id);
  }
 }
});

test('chronicle refuses stale targets, duplicate edits, missing evidence and dangling cross-links',()=>{
 const group=groups[0],entry=group.entries[0];
 const apply=edits=>applyChronicle(previous,[{...group,entries:edits}]);
 assert.throws(()=>apply([{...entry,id:'missing'}]),/target/);
 assert.throws(()=>apply([entry,entry]),/duplicate/);
 assert.throws(()=>apply([{...entry,summary:original.get(entry.id).title}]),/text/);
 assert.throws(()=>apply([{...entry,relatedIds:[entry.id]}]),/link/);
 assert.throws(()=>apply([{...entry,relatedIds:['missing']}]),/link/);
 assert.throws(()=>apply([{...entry,sourceKeys:['constructor']}]),/evidence/);
 assert.throws(()=>applyChronicle(records,[group]),/target/);
});

test('search finds new prose and former headings in both languages',()=>{
 for(const group of groups){
  const {id}=group.entries.find(e=>e.title);
  const row=active.find(r=>r.id===id);
  for(const v of [original.get(id).title,row.summary])for(const lang of ['en','zh']){
   const query=v[lang].slice(0,40);
   assert.ok(filterRecords(active,{query,mode:'all'}).some(r=>r.id===id),id);
  }
 }
});
