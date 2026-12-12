import {chronicleFiles,applyChronicle} from '../../dist/chronicle.mjs';
// Node-side assembly for audits and release builders; mirrors the reader's reviews.
import {collections,connectedFiles,depthFile,applyDepth} from '../../dist/connected-edition.mjs';
import fs from 'node:fs';
import {fieldFiles,fieldCourses,addFieldMedia,fieldMediaFile} from '../../dist/field-edition.mjs';
import {CONTENT_MANIFEST, partitionExpansion, applyEvidenceReviews, applySummaryEdits, applyChronologyEdits} from '../../dist/content-expansion.mjs';
import {applyChinaReviews, linkChinaContext} from '../../dist/china-review.mjs';
import {applySearchUpdate, applyReviewedUpdate} from '../../dist/upstream-intake.mjs';
import {applyPlaceLabelTranslations} from '../../dist/place-labels.mjs';
import {applyReaderCorrections} from '../../dist/jiangshan-corrections.mjs';

const root=new URL('../../',import.meta.url);
export const readAtlasData=file=>JSON.parse(fs.readFileSync(new URL('dist/data/'+file,root),'utf8'));
// Named releases replay exactly. Use loadReaderRecords for the current app,
// which also applies the post-release historical corrections.
export const loadFieldRecords=()=>loadAtlasRecords(CONTENT_MANIFEST,{readerCorrections:true});
export const loadConnectedRecords=()=>loadAtlasRecords(CONTENT_MANIFEST,{readerCorrections:true,connected:true});
export function loadReaderRecords(){
 const edition=loadConnectedRecords();
 return {...edition,records:applyChronicle(edition.records,chronicleFiles.map(readAtlasData))};
}
export const loadReaderMedia=()=>addFieldMedia(readAtlasData(readAtlasData(CONTENT_MANIFEST).mediaFile),readAtlasData(fieldMediaFile));
export function loadAtlasRecords(manifestFile=CONTENT_MANIFEST,{chinaReviewsFile,readerCorrections=false,connected=false}={}){
 const manifest=typeof manifestFile==='string'?readAtlasData(manifestFile):manifestFile,chinaManifest=readAtlasData('china-import-manifest.json');
 let library=readAtlasData('china-library.json');
 for(const file of library.placeFiles||[])Object.assign(library,readAtlasData(file.path||file.file));
 const fieldRows=readerCorrections?fieldFiles.flatMap(readAtlasData):[];
 if(connected)fieldRows.push(...connectedFiles.flatMap(readAtlasData));
 const additions=partitionExpansion([...manifest.files.flatMap(file=>readAtlasData(file.file)),...fieldRows]);
 let histories=['history.json','china-depth-v7.json','china-donor-stories.json','civilization-stories.json','world-depth-v7.json','modern-continuity-v7.json'].flatMap(readAtlasData);
 histories.push(...additions.histories);
 let people=[...readAtlasData('people.json'),...additions.people];
 const evidence=manifest.evidenceReviewsFile?readAtlasData(manifest.evidenceReviewsFile):[];
 const reviewed=new Map(applyEvidenceReviews([...histories,...people],evidence).map(record=>[record.id,record]));
 histories=histories.map(record=>reviewed.get(record.id));people=people.map(record=>reviewed.get(record.id));
 const baseline=applyChinaReviews(chinaManifest.eventFiles.flatMap(file=>readAtlasData(file.path||file.file)),library,readAtlasData('china-reviews.json'));
 let current={events:baseline.events,people,library:applySearchUpdate(baseline.library,readAtlasData('jiangshan-search-update.json'))};
 for(const file of ['jiangshan-reviewed-update.json','jiangshan-followup-v15.json','jiangshan-reviewed-followup-v16.json'])current=applyReviewedUpdate(current.events,current.people,current.library,readAtlasData(file));
 const reviewFile=chinaReviewsFile||manifest.chinaReviewsFile;
 if(reviewFile){const updated=applyChinaReviews(current.events,current.library,readAtlasData(reviewFile));current={...current,...updated};}
 const captions=manifest.placeLabelsFile?readAtlasData(manifest.placeLabelsFile):{items:[]};
 const events=linkChinaContext(current.events,[...histories,...current.people]);
 const edited=readerCorrections?applyReaderCorrections(events):events;
 const activeEvents=connected?applyDepth(edited,readAtlasData(depthFile)):edited;
 const records=applyChronologyEdits(applySummaryEdits(applyPlaceLabelTranslations([...histories,...current.people,...activeEvents],captions),manifest.summaryEditsFile?readAtlasData(manifest.summaryEditsFile):{items:[]}),manifest.chronologyEditsFile?readAtlasData(manifest.chronologyEditsFile):{items:[]});
 if(new Set(records.map(record=>record.id)).size!==records.length)throw new Error('Duplicate assembled atlas identity');
 return {manifest,records,people:records.filter(record=>record.kind==='person'),library:current.library,courses:[...readAtlasData('courses.json'),...readAtlasData(manifest.coursesFile),...(readerCorrections?fieldCourses:[]),...(connected?collections:[])]};
}
