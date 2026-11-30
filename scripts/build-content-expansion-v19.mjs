// Add a bounded public-health reading and individually reviewed media to V18.
// Historical images retain their own dates, rights and source-specific meaning.
// This builder
// never rebuilds historical releases or writes their manifests and media files.
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {loadAtlasRecords,readAtlasData} from './lib/atlas-records.mjs';
import {imageDimensions} from './lib/image-dimensions.mjs';
import {auditExpansion,expansionCoverage} from '../dist/content-expansion.mjs';
import {auditHistoryMedia} from '../dist/history-media.mjs';
import {validateRecords,validYear} from '../dist/core.mjs';
import {buildDiscoveryIndex} from '../dist/discovery.mjs';
import {buildReadingCatalog} from '../dist/reading-catalog.mjs';
import {journeys} from '../dist/journeys.mjs';
import {visualCoverage} from '../dist/visual-library.mjs';
import {applyPlaceLabelTranslations,auditPlaceLabelTranslations} from '../dist/place-labels.mjs';

const root=new URL('../',import.meta.url),data=new URL('dist/data/',root);
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const write=(file,value)=>fs.writeFileSync(new URL(file,root),JSON.stringify(value,null,2)+'\n');
const readBytes=file=>fs.readFileSync(new URL(file,data));
const version='0.25.0',reviewedAt='2026-11-30',baselineFile='content-expansion-v18.json';
const pinned={
 'content-expansion-v18.json':'7f33e0a3f699d5c01588fd71e876ba8817ff3942bca06831fbee7dcf8d402130',
 'history-media-v18.json':'0044d8de96102402e5de373f8c47f385d4429bcc3d3341406c3b7fcaf625dc7a',
 'place-labels-reviewed-v18.json':'22485fd9711abdaef2e6abefcbd3a1298eb32d7fddc01cd2709dcb9177a2ed08'
};
for(const [file,expected] of Object.entries(pinned))if(hash(readBytes(file))!==expected)throw Error(file+': frozen V18 input changed');
const baseline=readAtlasData(baselineFile),previous=loadAtlasRecords(baselineFile);
for(const receipt of baseline.files){
 const bytes=readBytes(receipt.file);
 if(hash(bytes)!==receipt.sha256||bytes.length!==receipt.bytes||JSON.parse(bytes).length!==receipt.records)throw Error(receipt.file+': frozen narrative receipt changed');
}

const storyFile='expansion-public-health-v19.json',storyBytes=readBytes(storyFile),stories=JSON.parse(storyBytes);
const placeLabelsFile='place-labels-reviewed-v19.json',placeLabelBytes=readBytes(placeLabelsFile),placeLabels=JSON.parse(placeLabelBytes);
const previousLabels=readAtlasData(baseline.placeLabelsFile),placeLabelAdditions=placeLabels.items.slice(previousLabels.items.length);
if(storyBytes.length>450000)throw Error(storyFile+': split this content file before publication');
if(stories.some(row=>row.expansion?.release!==13||row.expansion?.edition!=='v19'))throw Error('Every V19 story needs release 13 and edition v19');
const files=[...baseline.files,{file:storyFile,records:stories.length,sha256:hash(storyBytes),bytes:storyBytes.length}];
const workstreams=[...baseline.workstreams,{
 id:'HC1',title:{en:'Community health, water and disaster preparedness',zh:'社区健康、供水与灾害防备'},region:'global',status:'expanded-selection',
 coverageMeaning:{en:'Four connected investigations and programmes across regions. The selection does not measure global public-health or disaster-history completeness.',zh:'跨地区选取四项相互联系的调查与计划，并不衡量全球公共卫生或灾害史是否完整收录。'}
}];
// Use the old course file while assembling the new records; the new course file
// is a derived output and must not be required to exist before the first build.
const {records,library}=loadAtlasRecords({...baseline,files,workstreams,placeLabelsFile});
const byId=new Map(records.map(row=>[row.id,row])),expansion=files.flatMap(row=>readAtlasData(row.file));
const errors=[...validateRecords(stories),...auditExpansion(expansion,{...baseline,workstreams},records),...auditPlaceLabelTranslations(placeLabels,records)];
if(JSON.stringify(placeLabels.items.slice(0,previousLabels.items.length))!==JSON.stringify(previousLabels.items))errors.push(placeLabelsFile+': frozen V18 translations changed');
const relatedIds=new Set(stories.flatMap(row=>row.relatedIds||[]));
const untranslatedRelated=previous.records.filter(row=>relatedIds.has(row.id)&&!row.location?.labelI18n?.zh).map(row=>row.id).sort();
if(JSON.stringify(placeLabelAdditions.map(row=>row.recordId).sort())!==JSON.stringify(untranslatedRelated))errors.push(placeLabelsFile+': additions must be exactly the previously untranslated records linked by V19');
// Only exact reviewed display translations may differ from an assembled V18
// record. This application preserves the English label, coordinates, dates and
// every other field; it cannot rewrite historical content or an authored label.
for(const old of applyPlaceLabelTranslations(previous.records,{items:placeLabelAdditions}))if(JSON.stringify(byId.get(old.id))!==JSON.stringify(old))errors.push(old.id+': released assembled content changed beyond reviewed display translations');
for(const row of stories){
 if(row.regionalAssociation!=='omit-broad-point')errors.push(row.id+': broad story point must not infer modern regional membership');
 for(const lang of ['en','zh'])if(!row.location?.labelI18n?.[lang]?.trim())errors.push(row.id+': missing bilingual location meaning');
 if(row.sources?.some(source=>source.retrieval!=='opened-page'||!source.evidenceNoteZh?.trim()))errors.push(row.id+': source review is incomplete');
}

const readingFile='story-readings-public-health-v19.json',readingBytes=readBytes(readingFile),readings=JSON.parse(readingBytes);
const courses=[...readAtlasData(baseline.coursesFile),...readings];
if(new Set(courses.map(course=>course.id)).size!==courses.length)errors.push('Duplicate reading identity');
for(const course of readings){
 if(!course.recordIds?.length||course.recordIds.some(id=>!byId.has(id)))errors.push(course.id+': missing reading stop');
 for(const id of course.recordIds||[]){
  const row=byId.get(id),year=course.mapYears?.[id];
  if(!row||!validYear(year)||year<row.start||year>row.end)errors.push(course.id+': map year outside the entry focus for '+id);
 }
 if(!(course.routeIds?.length===0))errors.push(course.id+': this comparison is a reading, not a reconstructed route');
}

const mediaFile='visual-assets-public-health-v19.json',mediaBytes=readBytes(mediaFile),media=JSON.parse(mediaBytes);
if(!Array.isArray(media.items)||!Array.isArray(media.associations))errors.push(mediaFile+': expected items and associations');
const oldCatalog=readAtlasData(baseline.mediaFile),catalog={...oldCatalog,reviewedAt,items:[...oldCatalog.items,...media.items],associations:[...(oldCatalog.associations||[]),...media.associations]};
errors.push(...auditHistoryMedia(catalog,records.map(row=>row.id)));
for(const item of media.items){
 for(const key of ['creator','date','institution'])if(item.metadataI18n?.[key]?.en!==item[key]||!item.metadataI18n?.[key]?.zh?.trim())errors.push(item.id+': missing bilingual '+key+' admission metadata');
 if(!item.retrieval?.includes('visually inspected')||!item.contextSources?.length)errors.push(item.id+': missing source-specific review receipt');
}
for(const item of catalog.items){
 try{
  const bytes=fs.readFileSync(new URL('dist/'+item.file,root)),size=imageDimensions(bytes);
  if(hash(bytes)!==item.sha256||bytes.length!==item.bytes)errors.push(item.id+': image bytes differ from admission receipt');
  if(size.width!==item.width||size.height!==item.height)errors.push(item.id+': encoded dimensions differ from admission receipt');
 }catch(error){errors.push(item.id+': '+error.message);}
}
if(errors.length)throw Error(errors.join('\n'));

const mediaReceipt={file:mediaFile,bytes:mediaBytes.length,sha256:hash(mediaBytes),assets:media.items.length,associations:media.associations.length};
const shards=[...baseline.visualExpansion.shards,mediaReceipt];
const coverage=visualCoverage(catalog,records),target=Math.ceil(coverage.total/2);
const visualSummary={schemaVersion:1,reviewedAt,baselineManifest:baselineFile,...coverage,target,targetMet:coverage.covered>=target,remaining:Math.max(0,target-coverage.covered),
 regions:Object.fromEntries([...new Set(records.map(row=>row.region))].sort().map(region=>{const rows=records.filter(row=>row.region===region);return [region,{total:rows.length,covered:rows.filter(row=>coverage.coveredIds.includes(row.id)).length}];})),
 types:Object.fromEntries([...new Set(catalog.items.map(item=>item.representation))].sort().map(type=>[type,catalog.items.filter(item=>item.representation===type).length])),
 shards,assetBytes:catalog.items.reduce((total,item)=>total+item.bytes,0),
 verification:'All admitted files match their SHA-256, byte count and encoded dimensions. Source identity, reuse rights, pixel review and entry relevance require the individual editorial records; structural validation does not establish those facts.'};
// Target enforcement is read-only on failure. A normal build remains truthful
// about an unmet target rather than assigning unrelated images to reach it.
if(process.argv.includes('--require-target')&&!visualSummary.targetMet)throw Error(`Visual target unmet: ${visualSummary.covered}/${visualSummary.total}; need ${target}`);
const counts=rows=>({records:rows.length,biographies:rows.filter(row=>row.kind==='person').length,biographyMilestones:rows.reduce((total,row)=>total+(row.milestones?.length||0),0),politicalOverviews:rows.filter(row=>row.kind==='polity').length,sourceURLs:new Set(rows.flatMap(row=>row.sources.map(source=>source.url))).size});
const manifest={...baseline,version,preparedAt:reviewedAt,baseline:{manifest:baselineFile,records:previous.records.length},files,workstreams,placeLabelsFile,
 placeLabelTranslations:{records:placeLabels.items.length,bytes:placeLabelBytes.length,sha256:hash(placeLabelBytes)},
 coursesFile:'expansion-courses-v19.json',mediaFile:'history-media-v19.json',geographicIndexFile:'us-canada-history-index-v19.json',regionalHistoryFile:'regional-history-v19.json',
 counts:{...counts(expansion),readingPaths:courses.length,releases:Object.fromEntries([...new Set(expansion.map(row=>row.expansion.release))].map(release=>[release,expansion.filter(row=>row.expansion.release===release).length]))},
 runtimeCounts:{records:records.length,biographies:records.filter(row=>row.kind==='person').length,people:buildDiscoveryIndex({records,library}).people.length,guidedReadings:buildReadingCatalog(journeys,[...readAtlasData('courses.json'),...courses],byId).length},
 addition:{edition:'v19',release:13,files:[storyFile],...counts(stories),recordIds:stories.map(row=>row.id),readings:[{file:readingFile,bytes:readingBytes.length,sha256:hash(readingBytes),records:readings.length}],placeLabels:{file:placeLabelsFile,bytes:placeLabelBytes.length,sha256:hash(placeLabelBytes),added:placeLabelAdditions.length,recordIds:placeLabelAdditions.map(row=>row.recordId)},regions:Object.fromEntries([...new Set(stories.map(row=>row.region))].map(region=>[region,counts(stories.filter(row=>row.region===region))]))},
 coverage:expansionCoverage(expansion,workstreams).map(({sourceURLs,...stream})=>({...stream,sourceCount:sourceURLs.length})),
 visualExpansion:{baselineManifest:baselineFile,shards,coverageFile:'visual-coverage-v19.json',assets:visualSummary.assets,covered:visualSummary.covered,total:visualSummary.total,target},
 researchService:{...baseline.researchService,followup:{method:'Original English and Chinese public-health and disaster-preparedness histories from opened institutional sources; chronological disagreements are resolved in claim-level notes. Images have separate source, rights, byte and visual reviews; retrieval limits and individual interpretation are recorded.',checkedAt:reviewedAt,notesFile:'docs/V19_PUBLIC_HEALTH_RESEARCH.md',visualNotesFile:'docs/V19_IMAGE_REVIEW.md'}},
 method:{en:`V19 adds four connected histories of water, disease investigation, eradication and disaster warning, a guided comparison, ${media.items.length} individually reviewed images, and ${placeLabelAdditions.length} reviewed Chinese display translations for linked older entries. Frozen V18 files remain unchanged; the active display overlay preserves every original English label, coordinate, date and historical field.`,zh:`V19新增四段有关供水、疾病调查、根除行动与灾害预警的关联历史、一条比较阅读、${media.items.length}幅逐一审核的图像，以及${placeLabelAdditions.length}条所链接旧条目的核定中文地点显示译文。V18冻结文件不变；当前显示层保留所有原英文地点说明、坐标、年代与历史字段。`}
};

// Broad representative points add no inferred regional associations.
for(const key of ['geographicIndexFile','regionalHistoryFile'])write('dist/data/'+manifest[key],{...readAtlasData(baseline[key]),contentVersion:version});
const notice=['# Historical images: credits and reuse','',`Reviewed ${reviewedAt}. ${catalog.items.length} images. Image-specific rights are separate from the atlas application and text licenses. Dates describe the depicted artwork, object, photograph or publication as indicated.`,'','Historical artifacts, surviving places and later depictions retain their source identities. No generated reconstructions are included in this catalogue.',''];
for(const item of catalog.items)notice.push(`## ${item.title.en} / ${item.title.zh}`,'',`- File: ${item.file.split('/').at(-1)}`,`- Creator: ${item.creator}`,`- Date: ${item.date}`,`- Collection: ${item.institution}`,`- Source: ${item.sourceUrl}`,`- Rights: ${item.rights.label} (${item.rights.url})`,`- Rights evidence: ${item.rightsSourceUrl}`,'',item.rights.note.en,'',item.transformation.en,'');
fs.writeFileSync(new URL('dist/assets/history-media/NOTICE.md',root),notice.join('\n'));
write('dist/data/expansion-courses-v19.json',courses);
write('dist/data/history-media-v19.json',catalog);
write('dist/data/visual-coverage-v19.json',visualSummary);
write('dist/data/content-expansion-v19.json',manifest);
console.log(JSON.stringify({version,records:records.length,addedStories:stories.length,guidedReadings:manifest.runtimeCounts.guidedReadings,assets:visualSummary.assets,covered:visualSummary.covered,total:visualSummary.total,percent:visualSummary.percent,target,targetMet:visualSummary.targetMet,remaining:visualSummary.remaining},null,2));
