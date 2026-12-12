import {investigationContext} from '../dist/connected-edition.mjs';
import {fieldContext} from '../dist/field-guide.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {boundedIndex,navigationContext} from '../dist/navigation-state.mjs';
import {stateFromHash,normalizeYear,activeAt} from '../dist/core.mjs';
import {safeMapState,midpoint,reviewedIntervalContains} from '../dist/atlas-model.mjs';
import {readingRange,chaptersFor} from '../dist/reading-catalog.mjs';
import {traceFromHash} from '../dist/share-context.mjs';
import {createRegionalExplorer} from '../dist/regional-explorer.mjs';

const source=readFileSync(new URL('../dist/app.mjs',import.meta.url),'utf8');
function appFunction(name){
 const start=source.search(new RegExp('^(?:async )?function '+name+'\\(','m'));
 assert.ok(start>=0,name+' is a production function');
 const rest=source.slice(start),next=rest.slice(1).search(/\n(?:async )?function /);
 return next<0?rest:rest.slice(0,next+1);
}
function load(names,values){const context=vm.createContext({fieldContext,fieldGuide:null,connectedReader:null,investigationContext,...values});for(const name of names)vm.runInContext(appFunction(name),context);return context;}
const plain=value=>JSON.parse(JSON.stringify(value));
const deferred=()=>{let resolve,reject;const promise=new Promise((done,fail)=>{resolve=done;reject=fail;});return {promise,resolve,reject};};

test('production directory capture retains filters, expanded results and both directory/detail scroll positions',()=>{
 const dialog={open:true,scrollTop:580},elements=new Map([
  ['#dialog',dialog],['#discovery-results',{}],['#people-nav',{classList:{contains:()=>true}}],
  ['#discovery-search',{value:'玄奘'}],['#discovery-region',{value:'east-asia'}],['#discovery-sort',{value:'chronological'}],
  ['.discovery-time-filter [data-action="discovery-time"]',{getAttribute:()=> 'true'}]
 ]);
 const context=load(['currentViewContext'],{$:key=>elements.get(key),document:{querySelectorAll:()=>Array(96).fill({})},
  state:{year:630},directorySelection:null,directorySnapshots:{person:null,place:null},navigationContext});
 const directory=context.currentViewContext();
 assert.deepEqual(plain(directory),{panel:'people',query:'玄奘',region:'east-asia',sort:'chronological',year:630,limit:96,scroll:580});
 elements.delete('#discovery-results');context.directorySelection={kind:'person',id:'person-xuanzang'};dialog.scrollTop=210;
 const person=context.currentViewContext();
 assert.equal(person.query,'玄奘');assert.equal(person.directoryScroll,580);assert.equal(person.scroll,210);
});

test('production Back restoration rebuilds directory state before restoring a person and its return button',()=>{
 const calls=[],dialog={open:true,scrollTop:0};
 const context=load(['restoreViewContext'],{navigationContext,initialNavigationContext:{panel:'atlas'},
  directorySelection:{kind:'person',id:'person-xuanzang'},directorySnapshots:{},$:()=>dialog,
  discovery:{showPeople:options=>calls.push(['directory',options]),person:(id,back)=>calls.push(['person',id,back])}});
 context.restoreViewContext({panel:'people',query:'玄奘',region:'east-asia',sort:'chronological',year:630,limit:96,scroll:210,directoryScroll:580});
 assert.equal(calls[0][0],'directory');assert.equal(calls[0][1].query,'玄奘');assert.equal(calls[0][1].limit,96);
 assert.deepEqual(plain(calls[1]),['person','person-xuanzang',{id:'person-xuanzang',scroll:580}]);
 assert.equal(dialog.scrollTop,210);
});

test('a queued dialog-close event cannot erase the selection restored by Back',()=>{
 let writes=0,cancellations=0,focusReturns=0;
 const dialog={open:true,close(){this.open=false;}};
 const context=load(['dismissDialogWithoutUpdate','handleDialogCancel','handleDialogClose'],{
  $:()=>dialog,suppressDialogClose:0,restoreComparisonFocus:()=>focusReturns++,directorySelection:{kind:'person',id:'old'},setActiveNav:()=>{},updateURL:()=>writes++,
  regionalExplorer:{cancelRestore:()=>cancellations++}
 });
 context.dismissDialogWithoutUpdate();
 context.directorySelection={kind:'person',id:'restored'};
 context.handleDialogClose();
 assert.equal(context.directorySelection.id,'restored');assert.equal(writes,0);assert.equal(cancellations,0);assert.equal(focusReturns,0);
 context.handleDialogClose();
 assert.equal(context.directorySelection,null);assert.equal(writes,1,'an ordinary Escape close still updates the map');
 assert.equal(focusReturns,1,'an ordinary comparison close returns focus');
 assert.equal(cancellations,1,'an ordinary close cancels pending regional work');
});

function restoreFixture(){
 const pending=deferred(),renders=[],restores=[],regional=[];
 let target={panel:'atlas'};
 const values={URLSearchParams,JSON,console,location:{hash:'#year=630&lang=zh&person=person-xuanzang'},
  state:{year:630,lang:'zh'},layers:{view:'history'},restoreSerial:0,activeRestorationKey:'',lastRestorationKey:'',
  directorySelection:null,route:null,journey:null,territorySelection:null,placeSelection:null,challenge:null,pendingHistoricalCountry:null,
  viewHistory:{current:()=>target,cancel:()=>{}},regionalExplorer:{cancelRestore:()=>{},restoreFromURL:(hash,options)=>regional.push({hash,options})},
  stopPlayback:()=>{},yearFrames:{cancel:()=>{}},dismissDialogWithoutUpdate:()=>{},closeStoryBrowser:()=>{},clearPaths:()=>{},clearSelection:()=>{},
  ensureChineseSourceNotes:()=>pending.promise,americasLoader:{ready:()=>true},restoreDatedDivisionFromURL:()=>{},applyLanguage:()=>{},focusCurrentSelection:()=>{},updateURL:()=>{}}
 const context=load(['navigationKey','restoreNavigation'],values);
 context.readURL=()=>{const p=new URLSearchParams(context.location.hash.slice(1));context.state={year:Number(p.get('year')),lang:p.get('lang')||'en',entry:p.get('entry')||''};};
 context.render=()=>renders.push({...context.state});context.restoreViewContext=value=>restores.push(value);
 return {context,pending,renders,restores,regional,setTarget:value=>{target=value;}};
}

function installURLWriter(f){
 let view=f.context.viewHistory.current();
 Object.assign(f.context,{
  hashFromState:value=>'#'+new URLSearchParams({year:value.year,lang:value.lang}),kind:'all',
  traceForHash:()=>'',sharedMilestone:()=>'',byId:()=>null,personIndex:0,
  appendSharedMapState:()=>{},compareOnMap:false,warMapActive:false,warFocusActive:false,compactRegion:'across',compactFocus:'',compactSpan:600,
  currentViewContext:()=>view
 });
 f.context.regionalExplorer.selection=()=>'';
 f.context.viewHistory.write=(hash,context)=>{f.context.location.hash=hash;f.setTarget(context);};
 f.context.restoreViewContext=context=>{view=context;f.restores.push(context);};
 vm.runInContext(appFunction('updateURL'),f.context);
 return {setView:context=>{view=context;}};
}

test('production restore ignores an older Chinese-source request after a newer Back/Forward target',async()=>{
 const f=restoreFixture(),older=f.context.restoreNavigation();
 f.context.location.hash='#year=1942&lang=en&entry=second-world-war';
 await f.context.restoreNavigation();
 f.pending.resolve();await older;
 assert.deepEqual(f.renders,[{year:1942,lang:'en',entry:'second-world-war'}]);
 assert.equal(f.regional.length,1);
 assert.equal(f.regional[0].options.focus,false,'a regional backdrop cannot replace the requested story');
});

test('popstate/hashchange duplication produces one restoration, including equal-hash directory transitions',async()=>{
 const f=restoreFixture(),first=f.context.restoreNavigation();
 await f.context.restoreNavigation(); // matching hashchange while popstate awaits sources
 f.pending.resolve();await first;
 await f.context.restoreNavigation(); // final matching event
 assert.equal(f.renders.length,1);
 f.setTarget({panel:'places',query:'Cairo'});await f.context.restoreNavigation();
 assert.equal(f.renders.length,2,'history state changes matter even when hashes match');
 assert.equal(f.restores.at(-1).panel,'places');
});

test('revisiting a restored hash after a normal year change restores the map again',async()=>{
 const f=restoreFixture();installURLWriter(f);
 const hash=f.context.location.hash='#year=1300&lang=en';
 await f.context.restoreNavigation();
 f.context.updateURL();await f.context.restoreNavigation();
 assert.equal(f.renders.length,1,'an unchanged render keeps duplicate event suppression');
 f.context.state.year=1400;f.context.updateURL();
 f.context.location.hash=hash;await f.context.restoreNavigation();
 assert.equal(f.context.state.year,1300);
 assert.equal(f.renders.length,2);
 await f.context.restoreNavigation();assert.equal(f.renders.length,2);
});

test('a changed directory context invalidates restoration dedup even when its hash stays the same',async()=>{
 const f=restoreFixture(),writer=installURLWriter(f);
 f.context.location.hash='#year=1300&lang=en';await f.context.restoreNavigation();
 writer.setView({panel:'people',query:'Xuanzang',scroll:120});f.context.updateURL();
 f.setTarget({panel:'atlas'});await f.context.restoreNavigation();
 assert.equal(f.renders.length,2);assert.equal(f.restores.at(-1).panel,'atlas');
 await f.context.restoreNavigation();assert.equal(f.renders.length,2);
});

test('production URL reader rejects malformed stops and lands at the selected reading chapter start',()=>{
 const course=JSON.parse(readFileSync(new URL('../dist/data/expansion-courses-v17.json',import.meta.url),'utf8')).find(row=>row.id==='course-expansion-na2');
 const reading={...course,stops:course.recordIds},chapter=chaptersFor(reading)[1];
 const records=reading.stops.map((id,i)=>({id,start:100+i,end:100+i}));
 const route={id:'route-test',stops:records.slice(0,4)};
 const context=load(['readURL'],{URLSearchParams,records,stateFromHash,safeMapState,boundedIndex,normalizeYear,activeAt,midpoint,readingRange,traceFromHash,
  location:{hash:'#year=100&route=route-test&stop=2junk',search:''},resolveRoute:id=>id===route.id?route:null,
  readingPaths:()=>[reading],resolveDirectoryEntity:()=>null,byId:id=>records.find(r=>r.id===id),readingStepYear:(r,s,y)=>y,
  restoreHistoricalCountryFromURL:()=>{},applySharedMapState:()=>{}});
 context.readURL();assert.equal(context.routeIndex,0);
 context.location.hash=`#year=100&reading=${reading.id}&chapter=${chapter.id}&step=4junk`;context.readURL();
 assert.equal(context.journeyIndex,chapter.start);assert.equal(context.state.entry,reading.stops[chapter.start]);
 context.location.hash=`#year=100&reading=${reading.id}&chapter=${chapter.id}&step=999`;context.readURL();
 assert.equal(context.journeyIndex,chapter.end-1);assert.equal(context.state.entry,reading.stops[chapter.end-1]);
});

function regionalFixture(load){
 const previousLocation=globalThis.location,previousFrame=globalThis.requestAnimationFrame,previousDocument=globalThis.document;
 globalThis.location={hash:''};globalThis.requestAnimationFrame=()=>1;
 const elements=new Map();globalThis.document={querySelector:selector=>{if(!elements.has(selector))elements.set(selector,{setAttribute(){},addEventListener(){}});return elements.get(selector);}};
 const actions=[],dialogs=[];
 const explorer=createRegionalExplorer({loadJSON:load,getState:()=>({lang:'en'}),getRoot:()=>null,
  setEnabled:()=>actions.push('enable'),closeDialog:()=>actions.push('close'),prepareMap:()=>actions.push('clear-selection'),
  onNavigate:()=>actions.push('url'),focusLocation:()=>actions.push('focus'),openDialog:html=>dialogs.push(html),esc:String});
 return {explorer,actions,dialogs,cleanup(){globalThis.location=previousLocation;globalThis.requestAnimationFrame=previousFrame;globalThis.document=previousDocument;}};
}
const regionalMetadata={role:'modern-reference',sourceRelease:'5.1.1',sources:[],scope:{en:'2022 reference'},countries:[{code:'CAN',name:{en:'Canada',zh:'加拿大'},count:0,layers:[{file:'can.geojson'}],center:[-100,55],bounds:[[-140,40],[-50,85]]}]};

test('a canceled regional metadata load cannot clear a newer selected story',async()=>{
 const metadata=deferred();
 const f=regionalFixture(file=>file==='data/regional-reference.json'?metadata.promise:Promise.resolve({sourceRelease:'5.1.1',items:[]}));
 try{
  const restoration=f.explorer.restoreFromURL('#regions=CAN');f.explorer.cancelRestore();metadata.resolve(regionalMetadata);await restoration;
  assert.deepEqual(f.actions,[]);
 }finally{f.cleanup();}
});

test('a regional background in a specific story link preserves the selected story',async()=>{
 const f=regionalFixture(file=>Promise.resolve(file==='data/regional-reference.json'?regionalMetadata:{sourceRelease:'5.1.1',items:[]}));
 try{
  assert.equal(await f.explorer.restoreFromURL('#regions=CAN&entry=canada-confederation'),true);
  assert.equal(f.explorer.selection(),'CAN');assert.deepEqual(f.actions,[]);
 }finally{f.cleanup();}
});

test('a regional country geometry response also respects cancellation after metadata is loaded',async()=>{
 const geometry=deferred(),started=deferred();
 const f=regionalFixture(file=>{
  if(file==='data/regional-reference.json')return Promise.resolve(regionalMetadata);
  if(file==='data/can.geojson'){started.resolve();return geometry.promise;}
  return Promise.resolve({sourceRelease:'5.1.1',items:[]});
 });
 try{
  const restoration=f.explorer.restoreFromURL('#regions=CAN');await started.promise;
  f.explorer.cancelRestore();geometry.resolve({features:[]});await restoration;
  assert.deepEqual(f.actions,[]);
 }finally{f.cleanup();}
});

test('native dialog cancellation prevents pending regional metadata from reopening the browser',async()=>{
 const metadata=deferred();
 const f=regionalFixture(file=>file==='data/regional-reference.json'?metadata.promise:Promise.resolve({sourceRelease:'5.1.1',items:[]}));
 try{
  const opening=f.explorer.showBrowser();
  const app=load(['handleDialogCancel'],{regionalExplorer:f.explorer});
  app.handleDialogCancel(); // The native cancel event occurs before the dialog closes.
  metadata.resolve(regionalMetadata);await opening;
  assert.deepEqual(f.dialogs,[]);
 }finally{f.cleanup();}
});

test('closing a dialog through its backdrop prevents a pending country response from reopening it',async()=>{
 const geometry=deferred(),started=deferred();
 const f=regionalFixture(file=>{
  if(file==='data/regional-reference.json')return Promise.resolve(regionalMetadata);
  if(file==='data/can.geojson'){started.resolve();return geometry.promise;}
  return Promise.resolve({sourceRelease:'5.1.1',items:[]});
 });
 try{
  f.explorer.handle('regions-country','CAN');await started.promise;
  const dialog={open:true,close(){this.open=false;}};
  const app=load(['handleDialogCancel','dismissDialogWithoutUpdate','closeDialog'],{
   regionalExplorer:f.explorer,$:()=>dialog,suppressDialogClose:0,directorySelection:null,setActiveNav(){},updateURL(){}
  });
  app.closeDialog();geometry.resolve({features:[]});
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(dialog.open,false);assert.deepEqual(f.dialogs,[]);
 }finally{f.cleanup();}
});

test('a regional failure shows retry only while its request remains current',async()=>{
 for(const cancel of [false,true]){
  const geometry=deferred(),started=deferred();
  const f=regionalFixture(file=>{
   if(file==='data/regional-reference.json')return Promise.resolve(regionalMetadata);
   if(file==='data/can.geojson'){started.resolve();return geometry.promise;}
   return Promise.resolve({sourceRelease:'5.1.1',items:[]});
  });
  try{
   f.explorer.handle('regions-country-map','CAN');await started.promise;
   if(cancel)f.explorer.cancelRestore();geometry.reject(new Error('Connection lost'));
   await new Promise(resolve=>setImmediate(resolve));
   assert.equal(f.dialogs.length,cancel?0:1);
   if(!cancel)assert.match(f.dialogs[0],/Connection lost.*Retry/);
  }finally{f.cleanup();}
 }
});

function historicalCountryFixture(loadGeometry){
 const f=restoreFixture(),ready=new Set(),requests=[];
 installURLWriter(f);
 Object.assign(f.context,{
  location:{hash:'#year=2012&lang=en&country=RUS',search:''},records:[],stateFromHash,safeMapState,boundedIndex,normalizeYear,
  resolveRoute:()=>null,readingPaths:()=>[],resolveDirectoryEntity:()=>null,traceFromHash,applySharedMapState(){},
  contemporaryData:JSON.parse(readFileSync(new URL('../dist/data/contemporary-world.json',import.meta.url),'utf8')),reviewedIntervalContains,
  contemporaryFeaturesAt:year=>ready.has(year)?[{properties:{contemporary:true,code:'RUS'}}]:[],
  layers:{view:'history',territories:true,ghost:false},selected:null,historicalPending:new Map(),historicalFailures:new Map(),
  root:{node:()=>({isConnected:true})},adoptHistoricalGeometry(){},console:{warn(){}},
  historicalLoader:{ready:year=>ready.has(year),load:async(year,options)=>{requests.push({year,options});await loadGeometry(year,requests.length);ready.add(year);}}
 });
 for(const name of ['clearSelection','historicalRequestKey','currentHistoricalRequest','restoreHistoricalCountryFromURL','loadHistoricalGeometry','readURL'])vm.runInContext(appFunction(name),f.context);
 f.context.render=()=>{f.renders.push({...f.context.state});f.context.updateURL();};
 return {...f,requests};
}

test('a restored supported country link survives geometry failure and resolves after retry',async()=>{
 const f=historicalCountryFixture(async(year,attempt)=>{if(attempt===1)throw new Error('Offline');});
 await f.context.restoreNavigation();
 assert.equal(new URLSearchParams(f.context.location.hash.slice(1)).get('country'),'RUS');
 assert.equal(f.context.territorySelection,null);
 assert.deepEqual(plain(f.context.pendingHistoricalCountry),{year:2012,code:'RUS'});
 await f.context.loadHistoricalGeometry(2012);
 assert.equal(f.context.territorySelection.properties.code,'RUS');
 assert.equal(f.context.pendingHistoricalCountry,null);
 assert.equal(new URLSearchParams(f.context.location.hash.slice(1)).get('country'),'RUS');
 assert.deepEqual(f.requests.map(request=>request.year),[2012,2012]);
 assert.ok(f.requests.every(request=>request.options.includeGhost===false));
 f.context.clearSelection();f.context.updateURL();
 assert.equal(new URLSearchParams(f.context.location.hash.slice(1)).has('country'),false);
});

test('an older country geometry restoration cannot override a newer Back or shared URL target',async()=>{
 const geometry=deferred(),f=historicalCountryFixture(()=>geometry.promise);
 const previous=f.context.restoreNavigation();
 assert.equal(f.requests.length,1);
 f.context.location.hash='#year=1942&lang=en';await f.context.restoreNavigation();
 geometry.resolve();await previous;
 assert.equal(f.context.state.year,1942);assert.equal(f.context.territorySelection,null);
 assert.equal(f.context.pendingHistoricalCountry,null);
 assert.deepEqual(f.renders.map(state=>state.year),[1942]);
 assert.equal(new URLSearchParams(f.context.location.hash.slice(1)).has('country'),false);
});

test('Escape followed immediately by a reading link cannot be overwritten by the delayed close event',()=>{
 let hash='ming',prevented=false,returnCount=0;
 const dialog={open:true,close(){this.open=false;}};
 const context=load(['cancelDialog','closeDialog','handleDialogCancel','dismissDialogWithoutUpdate','handleDialogClose'],{
  $:s=>s==='#dialog'?dialog:null,suppressDialogClose:0,directorySelection:null,
  setActiveNav(){},updateURL(){hash='map';},restoreComparisonFocus(){returnCount++;},regionalExplorer:null
 });
 context.cancelDialog({cancelable:true,preventDefault(){prevented=true;}});
 assert.ok(prevented&&!dialog.open);
 assert.equal(hash,'map');
 hash='silver';dialog.open=true;
 context.handleDialogClose();
 assert.equal(hash,'silver');
 assert.equal(returnCount,0);
});
