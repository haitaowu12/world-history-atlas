import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {CONTENT_MANIFEST,auditExpansion} from '../dist/content-expansion.mjs';
import {loadAtlasRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {imageDimensions} from '../scripts/lib/image-dimensions.mjs';
import {validateRecords} from '../dist/core.mjs';
import {visualCoverage} from '../dist/visual-library.mjs';
import {createHistoryMedia,mediaMetadata} from '../dist/history-media.mjs';
import {buildReadingCatalog,filterReadings} from '../dist/reading-catalog.mjs';
import {journeys} from '../dist/journeys.mjs';
import {applyPlaceLabelTranslations} from '../dist/place-labels.mjs';

const root=new URL('../',import.meta.url),hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const current=loadAtlasRecords(),prior=loadAtlasRecords('content-expansion-v18.json');
const {manifest,records}=current,byId=new Map(records.map(row=>[row.id,row]));
const stories=readAtlasData('expansion-public-health-v19.json'),readings=readAtlasData('story-readings-public-health-v19.json');
const catalog=readAtlasData(manifest.mediaFile),media=readAtlasData('visual-assets-public-health-v19.json'),receipt=readAtlasData(manifest.visualExpansion.coverageFile);

test('V19 preserves prior content except the reviewed additive place-display translations',()=>{
 assert.equal(CONTENT_MANIFEST,'content-expansion-v19.json');
 for(const [file,expected] of Object.entries({'content-expansion-v18.json':'7f33e0a3f699d5c01588fd71e876ba8817ff3942bca06831fbee7dcf8d402130','history-media-v18.json':'0044d8de96102402e5de373f8c47f385d4429bcc3d3341406c3b7fcaf625dc7a'}))assert.equal(hash(fs.readFileSync(new URL('dist/data/'+file,root))),expected,file);
 const oldLabels=readAtlasData(prior.manifest.placeLabelsFile),labels=readAtlasData(manifest.placeLabelsFile),addedLabels=labels.items.slice(oldLabels.items.length);
 assert.deepEqual(labels.items.slice(0,oldLabels.items.length),oldLabels.items);
 for(const row of applyPlaceLabelTranslations(prior.records,{items:addedLabels}))assert.deepEqual(byId.get(row.id),row,row.id);
 const labelReceipt=manifest.addition.placeLabels,labelBytes=fs.readFileSync(new URL('dist/data/'+labelReceipt.file,root));
 assert.equal(labelReceipt.sha256,hash(labelBytes));assert.equal(labelReceipt.bytes,labelBytes.length);
 assert.deepEqual(labelReceipt.recordIds,addedLabels.map(item=>item.recordId));
 assert.deepEqual(manifest.placeLabelTranslations,{records:labels.items.length,bytes:labelBytes.length,sha256:hash(labelBytes)});
 for(const file of prior.manifest.files)assert.deepEqual(manifest.files.find(row=>row.file===file.file),file,file.file);
 for(const course of prior.courses)assert.deepEqual(current.courses.find(row=>row.id===course.id),course,course.id);
 const oldMedia=readAtlasData(prior.manifest.mediaFile);
 for(const item of oldMedia.items)assert.deepEqual(catalog.items.find(row=>row.id===item.id),item,item.id);
 assert.deepEqual(catalog.associations,oldMedia.associations);
 for(const key of ['geographicIndexFile','regionalHistoryFile'])assert.deepEqual(readAtlasData(manifest[key]),{...readAtlasData(prior.manifest[key]),contentVersion:manifest.version});
 assert.equal(records.length,prior.records.length+stories.length);
 assert.equal(manifest.runtimeCounts.records,records.length);
 assert.equal(manifest.runtimeCounts.biographies,prior.manifest.runtimeCounts.biographies);
});

test('the new public-health histories expose bilingual evidence and bounded location meanings',()=>{
 assert.equal(stories.length,4);
 assert.deepEqual(validateRecords(stories),[]);
 assert.deepEqual(auditExpansion(manifest.files.flatMap(row=>readAtlasData(row.file)),manifest,records),[]);
 const oldIds=new Set(prior.records.map(row=>row.id));
 for(const story of stories){
  assert.ok(!oldIds.has(story.id));
  assert.ok(story.sources.length>=2,story.id+' independent source pages');
  assert.equal(story.regionalAssociation,'omit-broad-point');
  for(const lang of ['en','zh'])assert.ok(story.location.labelI18n[lang]&&story.expansion.reviewLimit[lang]);
  for(const source of story.sources)assert.ok(source.retrieval==='opened-page'&&source.evidenceNote&&source.evidenceNoteZh);
  for(const related of story.relatedIds)assert.ok(byId.has(related)&&related!==story.id);
 }
 const published=manifest.files.find(row=>row.file==='expansion-public-health-v19.json'),bytes=fs.readFileSync(new URL('dist/data/'+published.file,root));
 assert.equal(published.bytes,bytes.length);assert.equal(published.sha256,hash(bytes));
 const wrongEdition=structuredClone(stories);wrongEdition[0].expansion.edition='v18';
 assert.ok(auditExpansion(wrongEdition,{workstreams:manifest.workstreams.filter(row=>['HC1','EU3','AF3','SA3','SE3'].includes(row.id))},records).some(error=>error.includes('missing V19 edition')));
});

test('chronology separates observation, intervention, later publication and institutional milestones',()=>{
 const snow=byId.get('london-cholera-water-evidence'),smallpox=byId.get('smallpox-eradication-1967-1980'),cyclone=byId.get('bangladesh-cyclone-preparedness-1970-1973'),tsunami=byId.get('indian-ocean-tsunami-warning-2004-2011');
 assert.match(snow.summary.en,/8 September/);assert.match(snow.summary.en,/December 1854/);assert.match(snow.summary.en,/July 1855/);
 assert.match(snow.summary.zh,/1854年12月/);assert.match(snow.summary.zh,/1855年7月/);
 assert.match(smallpox.summary.en,/variola major in 1975/);assert.match(smallpox.summary.en,/variola minor in 1977/);assert.match(smallpox.summary.en,/8 May 1980/);
 assert.match(smallpox.dateNote.en,/laboratory-associated outbreak followed in 1978/);
 assert.match(smallpox.summary.zh,/1975年.*重型天花/);assert.match(smallpox.summary.zh,/1977年.*轻型天花/);
 assert.match(cyclone.summary.en,/then East Pakistan/);assert.match(cyclone.summary.en,/In 1972/);assert.match(cyclone.summary.en,/July 1973/);
 assert.match(tsunami.dateNote.en,/2004.*2005.*2011/);assert.match(tsunami.location.label,/city, not the offshore earthquake epicentre/);
});

test('the new reading is reachable from coverage, searchable in both languages and uses meaningful years within each focus interval',()=>{
 const paths=buildReadingCatalog(journeys,current.courses,byId),course=readings[0],path=paths.find(row=>row.id===course.id);
 assert.equal(course.id,'course-expansion-hc1');assert.equal(course.workstream,'HC1');
 assert.ok(manifest.workstreams.some(row=>row.id===course.workstream));
 assert.deepEqual(path.stops,stories.map(row=>row.id));assert.deepEqual(course.routeIds,[]);
 assert.equal(manifest.runtimeCounts.guidedReadings,paths.length);
 for(const id of course.recordIds){const row=byId.get(id),year=course.mapYears[id];assert.ok(Number.isInteger(year)&&year!==0&&year>=row.start&&year<=row.end);}
 assert.equal(course.mapYears['smallpox-eradication-1967-1980'],1977);
 assert.equal(course.mapYears['bangladesh-cyclone-preparedness-1970-1973'],1972);
 for(const query of ['cholera','天花','海啸'])assert.ok(filterReadings(paths,{query,minutes:'20'}).some(row=>row.id===course.id),query);
});

test('new images retain source-specific dates, locations, Chinese metadata and their actual download bytes',()=>{
 const index=createHistoryMedia(catalog);
 assert.deepEqual(media.associations,[]);
 assert.equal(new Set(media.items.map(item=>item.id)).size,media.items.length);
 for(const item of media.items){
  const bytes=fs.readFileSync(new URL('dist/'+item.file,root)),size=imageDimensions(bytes);
  assert.equal(hash(bytes),item.sha256);assert.equal(bytes.length,item.bytes);
  assert.deepEqual({width:size.width,height:size.height},{width:item.width,height:item.height});
  for(const key of ['creator','date','institution'])assert.equal(mediaMetadata(item,key,'zh'),item.metadataI18n[key].zh);
  for(const id of item.recordIds)assert.ok(index.forRecord(id).some(image=>image.id===item.id),id);
 }
 const map=media.items.find(item=>item.id==='v19-snow-cholera-map'),photo=media.items.find(item=>item.id==='v19-smallpox-nigeria-1967');
 assert.match(map.caption.en,/July 1855/);assert.match(map.caption.en,/September 1854/);
 assert.match(photo.caption.en,/1967.*Nigerian/);assert.match(photo.interpretation.en,/1977 case in Somalia/);
 assert.deepEqual(index.forRecord('bangladesh-cyclone-preparedness-1970-1973'),[]);
 assert.deepEqual(index.forRecord('indian-ocean-tsunami-warning-2004-2011'),[]);
 const oldCoverage=new Set(visualCoverage(readAtlasData(prior.manifest.mediaFile),prior.records).coveredIds),oldIds=new Set(prior.records.map(row=>row.id));
 const newlyIllustrated=records.filter(row=>oldIds.has(row.id)&&!oldCoverage.has(row.id)&&index.forRecord(row.id).length);
 assert.ok(newlyIllustrated.length>=15,'the follow-up closes at least fifteen existing, previously unillustrated entries');
 const newById=new Map(media.items.map(item=>[item.id,item]));
 assert.match(newById.get('v19-alcatraz-water-tower').caption.en,/2011–2012/);
 assert.match(newById.get('v19-alcatraz-water-tower').interpretation.en,/not a photograph of the 1969 occupation/);
 assert.match(newById.get('v19-gandhi-pogany').caption.en,/drawing/);
 assert.match(newById.get('v19-perfect-eat-delano-1942').caption.en,/does not identify every person as a migrant/);
 assert.match(newById.get('v19-webb-carina-2022').caption.en,/12 July 2022.*3 June/);
 const authoredMap=newById.get('v19-champlain-1632-nypl');
 assert.deepEqual(authoredMap.recordIds,['person-samuel-de-champlain','champlain-mapping-knowledge-exchange']);
 assert.match(authoredMap.interpretation.en,/cartographic work rather than his appearance/);
});

test('coverage uses the whole active corpus and meets the unchanged half-corpus target',()=>{
 const actual=visualCoverage(catalog,records);
 for(const key of ['total','covered','assets','percent','coveredIds','uncoveredIds'])assert.deepEqual(receipt[key],actual[key],key);
 assert.equal(receipt.target,Math.ceil(records.length/2));assert.equal(receipt.remaining,Math.max(0,receipt.target-actual.covered));assert.equal(receipt.targetMet,true);
 assert.ok(actual.covered>=receipt.target);
 assert.equal(new Set([...receipt.coveredIds,...receipt.uncoveredIds]).size,records.length);
});

test('target enforcement on an isolated under-covered corpus fails before writing any release output',()=>{
 // Exercise the production builder and its actual write ordering with a smaller
 // media selection. The production threshold is never overridden for a test.
 const fixture=fs.mkdtempSync(path.join(os.tmpdir(),'atlas-v19-target-'));
 try{
  const dist=path.join(fixture,'dist'),scripts=path.join(fixture,'scripts');
  fs.mkdirSync(dist,{recursive:true});fs.mkdirSync(scripts,{recursive:true});
  for(const file of fs.readdirSync(new URL('dist/',root)).filter(file=>file.endsWith('.mjs')))fs.copyFileSync(new URL('dist/'+file,root),path.join(dist,file));
  fs.cpSync(new URL('dist/data/',root),path.join(dist,'data'),{recursive:true});
  fs.cpSync(new URL('scripts/lib/',root),path.join(scripts,'lib'),{recursive:true});
  fs.copyFileSync(new URL('scripts/build-content-expansion-v19.mjs',root),path.join(scripts,'build-content-expansion-v19.mjs'));
  const assets=path.join(dist,'assets','history-media');fs.mkdirSync(assets,{recursive:true});
  for(const item of catalog.items)fs.symlinkSync(fileURLToPath(new URL('dist/'+item.file,root)),path.join(assets,path.basename(item.file)));
  fs.copyFileSync(new URL('dist/assets/history-media/NOTICE.md',root),path.join(assets,'NOTICE.md'));
  const storyIds=new Set(stories.map(row=>row.id)),reduced={...media,items:media.items.filter(item=>item.recordIds.some(id=>storyIds.has(id))),associations:[]};
  fs.writeFileSync(path.join(dist,'data','visual-assets-public-health-v19.json'),JSON.stringify(reduced,null,2)+'\n');
  const oldCatalog=readAtlasData(prior.manifest.mediaFile),underCovered=visualCoverage({...oldCatalog,items:[...oldCatalog.items,...reduced.items]},records);
  assert.ok(underCovered.covered<receipt.target);
  const outputs=['content-expansion-v18.json','history-media-v18.json','content-expansion-v19.json','history-media-v19.json','visual-coverage-v19.json','expansion-courses-v19.json','us-canada-history-index-v19.json','regional-history-v19.json'].map(file=>path.join(dist,'data',file));
  outputs.push(path.join(assets,'NOTICE.md'));
  const before=outputs.map(file=>hash(fs.readFileSync(file)));
  const run=spawnSync(process.execPath,['scripts/build-content-expansion-v19.mjs','--require-target'],{cwd:fixture,encoding:'utf8'});
  assert.equal(run.status,1);assert.ok(run.stderr.includes(`Visual target unmet: ${underCovered.covered}/${records.length}; need ${receipt.target}`),run.stderr);
  assert.deepEqual(outputs.map(file=>hash(fs.readFileSync(file))),before);
 }finally{fs.rmSync(fixture,{recursive:true,force:true});}
});
