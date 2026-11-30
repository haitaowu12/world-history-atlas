import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {applyPlaceLabelTranslations,auditPlaceLabelTranslations} from '../dist/place-labels.mjs';
import {CONTENT_MANIFEST,applyEvidenceReviews} from '../dist/content-expansion.mjs';
import {loadAtlasRecords} from '../scripts/lib/atlas-records.mjs';

const read=file=>JSON.parse(fs.readFileSync(new URL('../dist/data/'+file,import.meta.url)));
const imported=read('china-import-manifest.json').eventFiles.flatMap(file=>read(file.path));

test('frozen imported place pairs supply Chinese captions without changing evidence, labels or geometry',()=>{
 const before=JSON.stringify(imported),translated=applyPlaceLabelTranslations(imported);
 assert.equal(translated.filter(r=>r.location.labelProvenance==='inherited-source-place-pair').length,974);
 for(const [i,record] of translated.entries()){
  assert.equal(record.location.label,imported[i].location.label);
  assert.equal(record.location.lon,imported[i].location.lon);assert.equal(record.location.lat,imported[i].location.lat);
  assert.strictEqual(record.provenance,imported[i].provenance);
  assert.strictEqual(record.sources,imported[i].sources);
 }
 assert.equal(JSON.stringify(imported),before,'frozen input objects are not mutated');
 const disputed=translated.find(r=>r.id==='china-event-sanguo-008');
 assert.match(disputed.location.label,/disputed identification/);
 assert.match(disputed.location.labelI18n.zh,/地望有争议/);
 assert.doesNotMatch(disputed.location.labelI18n.zh,/台湾/,'an amended Yizhou label must not revert to the inherited Taiwan identification');
 assert.equal(disputed.location.labelProvenance,'reviewed-amended-source-label');
});

test('reviewed captions match the exact record and English text and never overwrite an authored translation',()=>{
 const record={id:'place-a',location:{lon:12,lat:34,label:'Findspot; workshop unknown'}};
 const catalog={schemaVersion:1,checkedAt:'2026-11-09',method:{en:'Display translation',zh:'显示译文'},items:[{recordId:record.id,en:record.location.label,zh:'出土地；工坊地点不详'}]};
 assert.deepEqual(auditPlaceLabelTranslations(catalog,[record]),[]);
 const result=applyPlaceLabelTranslations([record],catalog)[0];
 assert.deepEqual(result.location.labelI18n,{en:record.location.label,zh:'出土地；工坊地点不详'});
 assert.equal(record.location.labelI18n,undefined);
 const changed={...record,location:{...record.location,label:'Another place'}};
 assert.ok(auditPlaceLabelTranslations(catalog,[changed]).length);
 assert.strictEqual(applyPlaceLabelTranslations([changed],catalog)[0],changed);
 const authored={...record,location:{...record.location,labelI18n:{en:record.location.label,zh:'已有核定地点'}}};
 assert.strictEqual(applyPlaceLabelTranslations([authored],catalog)[0],authored);
 assert.ok(auditPlaceLabelTranslations(catalog,[authored]).length);
 assert.ok(auditPlaceLabelTranslations({...catalog,items:[...catalog.items,...catalog.items]},[record]).length);
});

test('frozen V17 and V18 caption catalogues retain their counts and exact file content',()=>{
 for(const [file,count,sha256] of [
  ['place-labels-reviewed-v17.json',149,'b5e10aaf2248672c42b17aa93ab48cc65d4881cd419d2a87b26435b4b02673b0'],
  ['place-labels-reviewed-v18.json',151,'22485fd9711abdaef2e6abefcbd3a1298eb32d7fddc01cd2709dcb9177a2ed08']
 ]){
  const bytes=fs.readFileSync(new URL('../dist/data/'+file,import.meta.url));
  assert.equal(JSON.parse(bytes).items.length,count);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),sha256,file);
 }
 const v18=read('place-labels-reviewed-v18.json');
 for(const frozen of read('place-labels-reviewed-v17.json').items)assert.deepEqual(v18.items.find(item=>item.recordId===frozen.recordId),frozen);
});

test('every older record directly linked from V17, V18 or V19 stories and readings has a Chinese place caption',()=>{
 const manifest=read(CONTENT_MANIFEST),catalog=read(manifest.placeLabelsFile);
 const base=['history.json','people.json','china-depth-v7.json','china-donor-stories.json','civilization-stories.json','world-depth-v7.json','modern-continuity-v7.json'].flatMap(read);
 const records=applyEvidenceReviews([...base,...imported,...manifest.files.flatMap(file=>read(file.file))],read(manifest.evidenceReviewsFile));
 for(const frozen of read('place-labels-reviewed-v18.json').items)assert.deepEqual(catalog.items.find(item=>item.recordId===frozen.recordId),frozen);
 assert.deepEqual(auditPlaceLabelTranslations(catalog,records),[]);
 const translated=applyPlaceLabelTranslations(records,catalog),byId=new Map(translated.map(record=>[record.id,record]));
 const releases=['content-expansion-v17.json','content-expansion-v18.json','content-expansion-v19.json'].map(read);
 const fresh=[...new Set(releases.flatMap(release=>release.addition.files))].flatMap(read),linked=new Set(fresh.flatMap(record=>record.relatedIds||[]));
 const readingFiles=new Set(['story-readings-africa-west-europe-v17.json','story-readings-asia-v17.json','story-readings-americas-pacific-v17.json',...releases.flatMap(release=>(release.addition.readings||[]).map(item=>item.file))]);
 for(const file of readingFiles)for(const course of read(file))for(const id of course.recordIds)linked.add(id);
 for(const id of linked)assert.match(byId.get(id)?.location?.labelI18n?.zh||'',/[\u3400-\u9fff]/u,id+' Chinese caption');
});

test('V19 adds only the five needed display translations while preserving English, coordinates, dates and historical fields',()=>{
 const prior=loadAtlasRecords('content-expansion-v18.json'),current=loadAtlasRecords();
 const oldLabels=read(prior.manifest.placeLabelsFile),labels=read(current.manifest.placeLabelsFile),added=labels.items.slice(oldLabels.items.length);
 const expectedIds=['person-florence-nightingale','mohenjo-daro','samoa-influenza-1918','bangladesh-liberation','minamata-pollution-recognition'];
 assert.equal(current.manifest.placeLabelsFile,'place-labels-reviewed-v19.json');
 assert.deepEqual(labels.items.slice(0,oldLabels.items.length),oldLabels.items);
 assert.deepEqual(added.map(item=>item.recordId),expectedIds);
 assert.equal(labels.items.length,156);
 const byId=new Map(current.records.map(record=>[record.id,record])),addById=new Map(added.map(item=>[item.recordId,item]));
 for(const old of prior.records){
  const next=byId.get(old.id),item=addById.get(old.id);
  if(!item){assert.deepEqual(next,old,old.id);continue;}
  assert.equal(old.location.labelI18n?.zh,undefined);
  assert.equal(item.en,old.location.label);
  assert.deepEqual(next,{...old,location:{...old.location,labelI18n:{en:old.location.label,zh:item.zh},labelProvenance:'reviewed-display-translation'}},old.id);
  assert.equal(next.location.label,old.location.label);assert.equal(next.location.lat,old.location.lat);assert.equal(next.location.lon,old.location.lon);
  assert.equal(next.start,old.start);assert.equal(next.end,old.end);
 }
 assert.match(addById.get('person-florence-nightingale').zh,/圣托马斯医院.*培训学校.*参考/);
 assert.match(addById.get('samoa-influenza-1918').zh,/入境港口.*殖民行政背景/);
 assert.match(addById.get('minamata-pollution-recognition').zh,/受影响社群.*代表性/);
});
