// Execute the actual app in a DOM simulator, with local fixture fetches.
// This detects integration failures. It is not a layout, browser, or real IME test.
// ATLAS_JSDOM_PATH may point to a separately installed jsdom 26.1.0 entry point.
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const root=fileURLToPath(new URL('../',import.meta.url)),dist=path.join(root,'dist');
const {JSDOM,VirtualConsole}=await import(process.env.ATLAS_JSDOM_PATH?pathToFileURL(process.env.ATLAS_JSDOM_PATH).href:'jsdom');
const consoleErrors=[];
const virtualConsole=new VirtualConsole();
virtualConsole.on('jsdomError',error=>consoleErrors.push(error.message));
const dom=new JSDOM(await fs.readFile(path.join(dist,'index.html'),'utf8'),{
 url:'https://atlas.test/#year=1200&lang=en',runScripts:'outside-only',pretendToBeVisual:true,virtualConsole
});
const {window}=dom,{document}=window;
for(const name of ['window','document','location','history','localStorage','navigator','Element','HTMLElement','SVGElement','Event','CustomEvent'])
 Object.defineProperty(globalThis,name,{value:window[name]??window,configurable:true,writable:true});
globalThis.matchMedia=window.matchMedia=query=>({matches:query.includes('prefers-reduced-motion'),media:query,addEventListener(){},removeEventListener(){}});
globalThis.ResizeObserver=class {constructor(callback){this.callback=callback;}observe(){this.callback([]);}disconnect(){}};
globalThis.requestAnimationFrame=window.requestAnimationFrame.bind(window);
globalThis.cancelAnimationFrame=window.cancelAnimationFrame.bind(window);
window.HTMLElement.prototype.scrollIntoView=function(){};
window.HTMLElement.prototype.getBoundingClientRect=function(){return {x:0,y:0,top:0,left:0,right:960,bottom:420,width:960,height:420,toJSON(){return this;}};};
window.SVGElement.prototype.getBoundingClientRect=window.HTMLElement.prototype.getBoundingClientRect;
window.SVGElement.prototype.getBBox=function(){return {x:0,y:0,width:30,height:14};};
window.HTMLDialogElement.prototype.showModal=function(){this.setAttribute('open','');};
window.HTMLDialogElement.prototype.close=function(){if(!this.open)return;this.removeAttribute('open');setTimeout(()=>this.dispatchEvent(new window.Event('close')),0);};
const scenario=process.argv.find(arg=>arg.startsWith('--scenario='))?.slice(11)||'navigation';
assert.ok(['navigation','geometry-failure'].includes(scenario),'Unknown smoke scenario');
const mapIndex=JSON.parse(await fs.readFile(path.join(dist,'data/historical-layer-index.json'),'utf8'));
const {requiredHistoricalLayers}=await import(pathToFileURL(path.join(dist,'historical-layer-loader.mjs')).href);
const snapshots=JSON.parse(await fs.readFile(path.join(dist,'data/map-snapshots.json'),'utf8')).snapshots;
const initialRequired=requiredHistoricalLayers(mapIndex,snapshots,1200).map(row=>'/data/'+row.file);
const blockedGeometry=new Set(scenario==='geometry-failure'?[initialRequired[0]]:[]),deferredGeometry=new Map();
const requested=[];
globalThis.fetch=async input=>{
 const url=new URL(String(input),'https://atlas.test/');
 assert.equal(url.origin,'https://atlas.test');
 const file=path.resolve(dist,'.'+decodeURIComponent(url.pathname));
 assert.ok(file.startsWith(dist+path.sep),'Only local atlas fixtures may load');
 requested.push(url.pathname);
 if(deferredGeometry.has(url.pathname))await deferredGeometry.get(url.pathname);
 if(blockedGeometry.has(url.pathname))return new Response('Injected offline fixture',{status:503});
 try{return new Response(await fs.readFile(file),{status:200,headers:{'content-type':'application/json'}});}
 catch{return new Response('Not found',{status:404});}
};
window.eval(await fs.readFile(path.join(dist,'assets/d3.v7.9.0.min.js'),'utf8'));
globalThis.d3=window.d3;
const checks=[];
const wait=async(predicate,message)=>{
 for(let i=0;i<200;i++){if(predicate())return;await new Promise(resolve=>setTimeout(resolve,20));}
 throw Error(message);
};
const mark=name=>checks.push(name);
const click=selector=>{const element=document.querySelector(selector);assert.ok(element,selector);element.click();};
const input=(selector,value)=>{const element=document.querySelector(selector);assert.ok(element,selector);element.value=value;element.dispatchEvent(new window.Event('input',{bubbles:true}));};
const settle=()=>new Promise(resolve=>setTimeout(resolve,30));
try{
 await import(pathToFileURL(path.join(dist,'app.mjs')).href);
 await wait(()=>window.atlasAPI,'App failed to initialize: '+document.querySelector('#atlas-load-status').textContent);
 assert.equal(document.querySelector('#atlas-load-status').hidden,true);
 assert.equal(window.atlasAPI.version,'0.25.0');
 assert.equal(window.atlasAPI.contentCoverage().total,2118);
 assert.equal(window.atlasAPI.contentCoverage().biographies,290);
 mark('Actual app initializes and exposes its content API');

 const allGeometry=new Set(mapIndex.layers.map(row=>'/data/'+row.file));
 const initialGeometry=requested.filter(file=>allGeometry.has(file));
 assert.deepEqual([...new Set(initialGeometry)].sort(),requiredHistoricalLayers(mapIndex,snapshots,1200).map(row=>'/data/'+row.file).sort());
 assert.equal(initialGeometry.length,initialRequired.length,'No repeated geometry requests');
 mark('Startup requests only the required historical layers');

 if(scenario==='geometry-failure'){
  assert.equal(window.atlasAPI.inspect().geometryReady,false);
  assert.equal(document.querySelector('#map-load-status').hidden,false);
  assert.equal(document.querySelector('#retry-map').hidden,false);
  const provisional=[...document.querySelectorAll('path.territory')];
  assert.ok(provisional.length && provisional.every(p=>p.dataset.selectedYear==='1200'&&p.dataset.partial==='true'));
  assert.ok(provisional.every(p=>!mapIndex.layers.find(l=>'/data/'+l.file===initialRequired[0]).featureIds.includes(p.dataset.id)),'Never show a missing layer');
  mark('A failed startup layer leaves the app usable and advertises retry');
  blockedGeometry.clear();click('#retry-map');
  await wait(()=>window.atlasAPI.inspect().geometryReady,'Retry failed to restore current geometry');await settle();
  assert.equal(document.querySelector('#map-load-status').hidden,true);
  assert.ok(document.querySelectorAll('path.territory').length>0);
  for(const file of initialRequired)assert.equal(requested.filter(request=>request===file).length,file===initialRequired[0]?2:1,'Retry should retain successfully cached layers');
  mark('Retry reloads the failed layer and retains successful cached geometry');

  const nextRequired=requiredHistoricalLayers(mapIndex,snapshots,200).map(row=>'/data/'+row.file);
  const missing=nextRequired.find(file=>!initialRequired.includes(file));assert.ok(missing,'The new year should need uncached geometry');
  blockedGeometry.add(missing);
  const chooseYear=year=>{
   document.querySelector('#year-input').value=String(Math.abs(year));
   document.querySelector('#era').value=year<0?'bce':'ce';
   document.querySelector('#year-form').dispatchEvent(new window.Event('submit',{bubbles:true,cancelable:true}));
  };
  chooseYear(200);
  assert.ok([...document.querySelectorAll('path.territory')].every(el=>el.dataset.selectedYear==='200'&&el.dataset.partial==='true'&&
    el.__data__.properties.contextValidity?.start<=200&&el.__data__.properties.contextValidity?.end>=200),
    'Changing year drops stale polygons and marks any surviving eligible outlines as partial');
  await wait(()=>!document.querySelector('#retry-map').hidden,'The new-year failure was not exposed');
  assert.equal(window.atlasAPI.inspect().geometryReady,false);
  assert.equal(window.atlasAPI.inspect().mapCoverage,'unavailable');
  mark('An unavailable year removes stale polygons and reports unavailable coverage');

  blockedGeometry.clear();let release;
  deferredGeometry.set(missing,new Promise(resolve=>{release=resolve;}));
  click('#retry-map');await settle();
  chooseYear(1200);const visibleHash=location.hash;
  assert.equal(window.atlasAPI.inspect().geometryReady,true);
  assert.equal(document.querySelector('#map-load-status').hidden,true);
  release();deferredGeometry.delete(missing);
  await wait(()=>window.atlasAPI.inspect({year:200}).geometryReady,'The background year did not finish loading');await settle();
  assert.equal(window.atlasAPI.inspect().year,1200);
  assert.equal(location.hash,visibleHash,'Late geometry must not replace the visible year or URL');
  assert.ok([...document.querySelectorAll('path.territory')].every(element=>element.dataset.selectedYear==='1200'));
  mark('Late geometry completion does not replace a newer cached map selection');
 }else{
 input('#search','water');
 assert.equal(document.querySelector('#stories-dialog').open,false);
 assert.equal(document.querySelector('#stories').childElementCount,0,'Hidden results wait for the reader');
 assert.match(document.querySelector('#search-feedback').textContent,/results/);
 document.querySelector('#search').dispatchEvent(new window.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 assert.equal(document.querySelector('#stories-dialog').open,true);
 assert.equal(document.querySelector('#search').value,'water');
 assert.ok(document.querySelector('#stories').childElementCount>0,'Opening results renders the current search');
 const search=document.querySelector('#search');
 search.dispatchEvent(new window.CompositionEvent('compositionstart'));
 search.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true,isComposing:true}));
 assert.equal(document.querySelector('#stories-dialog').open,true,'Escape during composition should stay with the input method');
 search.dispatchEvent(new window.CompositionEvent('compositionend'));
 const escape=new window.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true});
 search.dispatchEvent(escape);await settle();
 assert.equal(escape.defaultPrevented,true,'Closing the browser must suppress native search-field clearing');
 assert.equal(document.querySelector('#stories-dialog').open,false);
 assert.equal(search.value,'water');
 assert.equal(document.activeElement.id,'browse-stories');
 mark('Search filters in place, opens on Enter, and closes on Escape without losing the query');

 const storyId='london-cholera-water-evidence';
 const storyLayer=requiredHistoricalLayers(mapIndex,snapshots,1855).map(row=>'/data/'+row.file).find(file=>!initialRequired.includes(file));
 assert.ok(storyLayer,'The story year must need an unloaded map layer');
 let finishStoryMap;
 deferredGeometry.set(storyLayer,new Promise(resolve=>{finishStoryMap=resolve;}));
 input('#search','London cholera');
 click('#browse-stories');
 click(`#stories-dialog [data-action="select"][data-id="${storyId}"]`);
 await settle();
 const storyTitle=document.querySelector('#detail h2');
 assert.equal(document.activeElement,storyTitle);
 assert.equal(window.atlasAPI.inspect().geometryReady,false);
 finishStoryMap();deferredGeometry.delete(storyLayer);
 await wait(()=>document.querySelector('#map-load-status').hidden,'Story map failed to finish');
 await settle();
 assert.equal(document.activeElement,storyTitle,'Loading the map must preserve reading focus');
 click('#detail [data-action="close-detail"]');
 const chip=document.querySelector('#reading-start [data-action="clear-search"]');
 assert.match(chip.textContent,/London cholera/);
 chip.click();
 assert.equal(search.value,'');
 assert.equal(new URLSearchParams(location.hash.slice(1)).has('q'),false);
 assert.equal(window.atlasAPI.inspect().year,1855);
 assert.equal(document.activeElement,document.querySelector('#reading-start h1'));
 input('#search','missing landmark zxq');
 click('#browse-stories');
 click('#stories-dialog [data-action="clear-search"]');
 assert.equal(search.value,'');
 assert.equal(document.activeElement,search);
 click('#stories-close');await settle();
 click('#brand-home');await settle();
 mark('Multi-term search opens a story, keeps reading focus through map loading, and clears from either result view');

 const originalHash=location.hash;
 click('#people-nav');await settle();
 input('#discovery-search','Xuanzang');
 click('[data-action="discovery-person"][data-id="person-xuanzang"]');await settle();
 assert.match(location.hash,/person=/);
 const profileHash=location.hash;
 const biography=document.querySelector('#dialog [data-action="open-dialog-story"][data-id="person-xuanzang"]');
 assert.ok(biography,'The profile should offer its biography');biography.click();await settle();
 assert.equal(document.querySelector('#dialog').open,false);
 assert.match(location.hash,/entry=person-xuanzang/);
 history.back();await wait(()=>location.hash===profileHash&&document.querySelector('#dialog').open,'Back failed to restore the profile');
 await settle();assert.match(location.hash,/person=/,'A late close event must not erase the restored profile');
 history.back();await wait(()=>document.querySelector('#discovery-search'),'Back failed to restore the directory');
 assert.equal(document.querySelector('#discovery-search').value,'Xuanzang');
 history.forward();await wait(()=>location.hash===profileHash&&!document.querySelector('#discovery-search'),'Forward failed to restore selected profile');
 mark('People → profile → biography → Back/Forward preserves directory query and selected identity');

 click('#dialog [data-action="close-dialog"]');await settle();
 click('#places-nav');await settle();
 input('#discovery-search','London');
 click('#discovery-results [data-action="discovery-place"]');await settle();
 const placeProfileHash=location.hash;assert.match(placeProfileHash,/place=/);
 click('#dialog [data-action="discovery-locate"]');await settle();
 assert.equal(document.querySelector('#dialog').open,false);assert.match(location.hash,/trace=/);
 history.back();await wait(()=>location.hash===placeProfileHash&&document.querySelector('#dialog').open,'Back failed to restore the place profile');
 await settle();assert.ok(document.querySelector('#dialog [data-action="discovery-locate"]'));
 history.back();await wait(()=>document.querySelector('#discovery-search'),'Back failed to restore the Places directory');
 assert.equal(document.querySelector('#discovery-search').value,'London');
 mark('Places → profile → Explore on the map → Back restores the profile and directory query');

 location.hash='#year=1942&lang=en&view=history&layers=markers,corridors,occupations&ww2=1&compareRegion=east-asia&compareFocus=china&compareSpan=300';
 await wait(()=>window.atlasAPI.inspect().year===1942,'Shared year did not restore');await settle();
 assert.equal(document.querySelector('#dialog').open,false);
 assert.equal(document.querySelector('#compact-region').value,'east-asia');
 assert.equal(document.querySelector('#compact-window').value,'300');
 assert.equal(document.querySelector('#war-map-toggle').getAttribute('aria-pressed'),'true');
 click('#layer-menu-button');
 assert.equal(document.querySelector('[data-layer="labels"]').checked,false);
 assert.equal(document.querySelector('[data-layer="corridors"]').checked,true);
 mark('Shared map settings restore the intended layers, WWII mode and comparison');

 const beforeInspect=location.hash;
 const beforeInspectGeometry=new Set(requested.filter(file=>allGeometry.has(file)));
 const inspect=await window.atlasAPI.inspectAsync({year:200});
 assert.equal(inspect.geometryReady,true);assert.ok(inspect.mappedFeatures>0);
 assert.ok(requested.some(file=>allGeometry.has(file)&&!beforeInspectGeometry.has(file)),'Passive inspection should exercise an unopened geometry source');
 assert.equal(location.hash,beforeInspect,'Passive inspection must not navigate the visible atlas');
 mark('Passive asynchronous map inspection loads geometry without navigating');

 location.hash='#year=1854&lang=zh&reading=course-expansion-hc1&step=0';
 await wait(()=>document.querySelector('#detail h2')?.textContent.includes('霍乱'),'The new Chinese reading failed to resolve its first entry');
 await settle();
 assert.match(location.hash,/entry=london-cholera-water-evidence/);
 assert.ok(document.querySelector('#detail img[src*="v19-snow-cholera-map"]'),'The entry should render its reviewed source image');
 assert.ok(document.querySelector('#entry-sources'));
 mark('The new bilingual reading opens its dated entry, source section and admitted image');
 }
 assert.deepEqual(consoleErrors,[]);
 console.log(JSON.stringify({result:'passed',scenario,checks,initialGeometryRequests:initialGeometry,limits:'DOM simulation; no visual layout, real browser, native IME, touch or assistive-technology claim.'},null,2));
}finally{dom.window.close();}
