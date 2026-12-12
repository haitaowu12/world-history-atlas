import test from 'node:test';
import assert from 'node:assert/strict';
import {fieldFiles} from '../dist/field-edition.mjs';
import {loadAtlasRecords,loadReaderRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {applyReaderCorrections} from '../dist/jiangshan-corrections.mjs';
import {relatedRecords,validateRecords} from '../dist/core.mjs';
import {localizedSourceNote} from '../dist/source-notes.mjs';

const frozen=loadAtlasRecords().records;
const live=loadReaderRecords().records;
const byId=new Map(live.map(row=>[row.id,row]));
const canal='china-event-sui-006', temple='china-landmark-375', cities='china-landmark-467';

test('the three post-release corrections retain source identities, dates and map points',()=>{
  assert.deepEqual(validateRecords(live),[]);
  const added=new Set(fieldFiles.flatMap(readAtlasData).map(r=>r.id));
  assert.deepEqual(live.map(r=>r.id).filter(id=>!added.has(id)),frozen.map(r=>r.id));
  for(const row of frozen){
    const updated=byId.get(row.id);
    if(![canal,temple,cities].includes(row.id)){assert.deepEqual(updated,row,row.id);continue;}
    for(const key of ['start','end','location','locationPrecision','aliases'])assert.deepEqual(updated[key],row[key]);
    assert.equal(row.provenance.status,'inherited');
    assert.equal(updated.provenance.status,'reviewed');
    assert.equal(updated.provenance.sourceCommit,row.provenance.sourceCommit);
    assert.deepEqual(updated.provenance.sourceRecords,row.provenance.sourceRecords);
    assert.deepEqual(updated.provenance.originalText,{title:row.title,summary:row.summary});
    assert.deepEqual(updated.sources.slice(2),row.sources);
    assert.deepEqual(updated.provenance.reviewSources,updated.sources.slice(0,2));
    for(const source of updated.provenance.reviewSources){
      const note=localizedSourceNote(source,'zh');
      assert.equal(note.translated,true);
      assert.equal(note.machine,false);
      assert.match(note.text,/[\u3400-\u9fff]/u);
      assert.equal(note.original,source.evidenceNote);
    }
    for(const id of updated.relatedIds)assert.ok(byId.has(id),id);
    for(const id of row.relatedIds)assert.ok(updated.relatedIds.includes(id),id);
  }
});

test('the 608 order keeps conflicting workforce figures separate and links both adjacent projects',()=>{
  const row=byId.get(canal);
  assert.match(row.title.en,/orders the Yongji Canal/);
  assert.match(row.title.zh,/下诏/);
  assert.match(row.dateNote.en,/no completion date/);
  assert.match(row.dateNote.zh,/未给出竣工日期/);
  assert.match(row.sources[0].url,/隋書\/卷03$/);
  assert.match(row.sources[0].evidenceNoteZh,/百余万/);
  assert.match(row.sources[1].url,/資治通鑑\/卷181$/);
  assert.match(row.sources[1].evidenceNoteZh,/五百余万/);
  for(const id of ['china-event-sui-005','china-event-sui-008','china-person-yangguang']){
    assert.ok(relatedRecords(live,byId.get(id)).includes(row));
  }
});

test('the 832 temple account and the later name have different supporting texts',()=>{
  const row=byId.get(temple);
  assert.match(row.title.en,/restore Xiangshan Temple/);
  assert.match(row.title.zh,/修缮香山寺/);
  assert.match(row.dateNote.en,/832.*retirement.*Huichang.*no exact date/);
  assert.match(row.dateNote.zh,/832年.*会昌.*未说明初用/);
  assert.match(row.sources[0].url,/修香山寺記$/);
  assert.match(row.sources[1].url,/舊唐書\/卷166$/);
  assert.ok(relatedRecords(live,byId.get('china-person-baijuyi')).includes(row));
});

test('the 1642 record distinguishes two places, two people and two lunar months',()=>{
  const row=byId.get(cities);
  assert.match(row.summary.en,/captured Hong Chengchou.*Songshan.*Zu Dashou.*Jinzhou.*following lunar month/);
  assert.match(row.summary.zh,/洪承畴被俘.*祖大寿.*次月/);
  assert.match(row.dateNote.zh,/二月.*三月.*农历/);
  assert.match(row.sources[0].url,/明史\/卷24$/);
  assert.match(row.sources[1].url,/his\.ntnu\.edu\.tw/);
  assert.match(row.provenance.originalText.title.en,/last Ming field armies/);
});

test('a new date, missing target or intervening review requires reconciliation',()=>{
  const rows=frozen.filter(row=>[temple,canal,cities].includes(row.id));
  assert.throws(()=>applyReaderCorrections(rows.slice(1)),/Review target changed/);
  assert.throws(()=>applyReaderCorrections(rows.map(r=>({...r,start:r.start+1}))),/Review target changed/);
  assert.throws(()=>applyReaderCorrections(live),/Review target changed/);
});
