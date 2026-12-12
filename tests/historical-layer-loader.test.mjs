import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {buildHistoricalLayerIndex,historicalFeatureInterval} from '../scripts/build-historical-layer-index.mjs';
import {createHistoricalLayerLoader,requiredHistoricalLayers} from '../dist/historical-layer-loader.mjs';
import {historicalContextFeatures,mapCoverage,exactSnapshot,previousSnapshot,contemporaryFeaturesAt} from '../dist/atlas-model.mjs';
import {composeCountryPeriodContext} from '../dist/regional-country-context.mjs';
import {selectCshapesAt} from '../dist/cshapes-history.mjs';
import {MIN_YEAR,MAX_YEAR,validYear,toOrdinal,fromOrdinal} from '../dist/core.mjs';

const read=file=>JSON.parse(fs.readFileSync(new URL('../dist/data/'+file,import.meta.url),'utf8'));
const index=read('historical-layer-index.json'),snapshots=read('map-snapshots.json'),modern=read('contemporary-world.json');
const collections=new Map(index.layers.map(layer=>[layer.file,read(layer.file)]));
const eager=index.layers.flatMap(layer=>collections.get(layer.file).features);
const ids=features=>features.map(feature=>feature.properties.id);
const indexed=(year,options)=>requiredHistoricalLayers(index,snapshots.snapshots,year,options).flatMap(layer=>collections.get(layer.file).features);
const point=(id,year)=>({type:'Feature',properties:{id,polityId:id,year},geometry:{type:'Point',coordinates:[0,0]}});
const collection=(id,year)=>({type:'FeatureCollection',features:[point(id,year)]});
const descriptor=(file,id,year)=>({file,featureIds:[id],intervals:[[year,year]],snapshotYears:[year]});
const tick=()=>new Promise(resolve=>setImmediate(resolve));

test('transport index is reproducible from current source files and reviewed temporal selectors',()=>{
  assert.deepEqual(buildHistoricalLayerIndex(),index);
  assert.equal(index.layers.filter(l=>!l.supplement).length,snapshots.layers.length);
  assert.equal(index.layers.reduce((sum,layer)=>sum+layer.featureCount,0),eager.length);
  assert.equal(new Set(index.layers.flatMap(layer=>layer.featureIds)).size,eager.length);
  for(const snapshot of index.snapshots)
    assert.equal(snapshot.featureCount,historicalContextFeatures(eager.filter(feature=>feature.properties.year===snapshot.year),snapshot.year).length,'unloaded checkpoint count '+snapshot.year);
});

test('derived eligibility does not invent backward context or expand malformed source windows',()=>{
  const f=(year,contextValidity)=>({properties:{id:'fixture',polityId:'fixture',year,contextValidity}});
  assert.deepEqual(historicalFeatureInterval(f(1200)),[1200,1200]);
  assert.deepEqual(historicalFeatureInterval(f(1300,{start:1250,end:1350})),[1300,1350]);
  assert.deepEqual(historicalFeatureInterval(f(1300,{start:1250,end:1350,backwardReviewed:true})),[1250,1350]);
  assert.deepEqual(historicalFeatureInterval(f(1300,{start:1250,end:1350,backwardReviewed:'true'})),[1300,1350]);
  assert.deepEqual(historicalFeatureInterval(f(1300,{start:1400,end:1200})),[1300,1300]);
  assert.equal(historicalFeatureInterval(f(1400,{start:1250,end:1350})),null);
  assert.equal(historicalFeatureInterval(f(0)),null);
  assert.deepEqual(requiredHistoricalLayers(index,snapshots.snapshots,0),[]);
});

test('lazy and eager historical selections agree at all current eligibility boundaries and source checkpoints',()=>{
  const years=new Set([MIN_YEAR,MAX_YEAR,-1,1,1200]);
  const add=year=>{if(!validYear(year))return;for(const delta of [-1,0,1]){const neighbor=fromOrdinal(toOrdinal(year)+delta);if(validYear(neighbor))years.add(neighbor);}};
  for(const feature of eager){add(feature.properties.year);add(feature.properties.sourceYear);const interval=historicalFeatureInterval(feature);if(interval)interval.forEach(add);}
  snapshots.snapshots.forEach(snapshot=>add(snapshot.year));
  for(const year of [...years].sort((a,b)=>a-b)){
    const selected=indexed(year);
    assert.deepEqual(ids(historicalContextFeatures(selected,year)),ids(historicalContextFeatures(eager,year)),String(year));
    const a=mapCoverage(snapshots.snapshots,year,modern,eager),b=mapCoverage(snapshots.snapshots,year,modern,selected);
    assert.equal(b.mode,a.mode,'coverage '+year);
    assert.deepEqual(b.sourceYears,a.sourceYears,'source dates '+year);
  }
  // Existing Chola island removal and Ghana expiry remain the same geometry
  // and metadata, rather than merely retaining an equal count of outlines.
  for(const year of [1016,1017,1069,1070,1179,1180,1200])
    assert.deepEqual(historicalContextFeatures(indexed(year),year),historicalContextFeatures(eager,year),String(year));
});

test('previous snapshot requests retain every exact dated ghost outline, including BCE checkpoints',()=>{
  for(const snapshot of snapshots.snapshots){
    const previous=previousSnapshot(snapshots.snapshots,exactSnapshot(snapshots.snapshots,snapshot.year));
    if(!previous)continue;
    const ghost=features=>historicalContextFeatures(features.filter(feature=>feature.properties.year===previous.year),previous.year);
    assert.deepEqual(ids(ghost(indexed(snapshot.year,{includeGhost:true}))),ids(ghost(eager)),String(snapshot.year));
  }
});

test('CShapes regional supplements and contemporary fallback references retain eager composition',()=>{
  const cshapes=read('cshapes-periods-v7.geojson');
  for(let year=1886;year<=2019;year++){
    const annual=selectCshapesAt(cshapes,year);
    const expected=ids(composeCountryPeriodContext(annual,eager,year));
    assert.deepEqual(ids(composeCountryPeriodContext(annual,indexed(year),year)),expected,String(year));
    const display=indexed(year,{display:true});
    assert.deepEqual(ids(composeCountryPeriodContext(annual,display,year)),expected,'display '+year);
    if(year>=1902)assert.equal(display.length,0,'unneeded historical request '+year);
  }
  const current=modern.layers.filter(layer=>layer.role==='countries'||layer.file.startsWith('contemporary-world')).flatMap(layer=>read(layer.file).features);
  for(const year of [2020,2021,2022,2023,2026])
    assert.deepEqual(contemporaryFeaturesAt(current,indexed(year),year,modern),contemporaryFeaturesAt(current,eager,year,modern),String(year));
});

test('default 1200 view keeps five original sources and fetches only eligible additions',async()=>{
  const requests=[],loader=createHistoricalLayerLoader(index,snapshots.snapshots,async file=>{requests.push(file);return collections.get(file);});
  const result=await loader.load(1200);
  const wanted=['territories-legacy-01.geojson','territories-context-01.geojson','territories-early-regional-01.geojson','territories-regional-gaps-01.geojson','china-open-song-jin-1141-v18.geojson'];
  const extra=index.layers.filter(l=>l.supplement&&historicalContextFeatures(collections.get(l.file).features,1200).length);
  wanted.push(...extra.map(l=>l.file));
  assert.deepEqual(requests,wanted);
  assert.equal(result.current,true);
  assert.equal(loader.ready(1200),true);
  assert.deepEqual(ids(historicalContextFeatures(result.features,1200)),ids(historicalContextFeatures(eager,1200)));
  const selectedBytes=loader.required(1200).reduce((sum,layer)=>sum+layer.bytes,0),allBytes=index.layers.reduce((sum,layer)=>sum+layer.bytes,0);
  assert.equal(selectedBytes-extra.reduce((n,l)=>n+l.bytes,0),1491194);
  assert.equal(allBytes-index.layers.filter(l=>l.supplement).reduce((n,l)=>n+l.bytes,0),7361243);
  assert.ok(selectedBytes<2500000);
  await loader.load(1200);
  assert.deepEqual(requests,wanted,'revisiting a year reuses successful file loads');
});

test('rapid year changes cannot publish a stale result and network order cannot reorder source priority',async()=>{
  const a=descriptor('a','first',100),b=descriptor('b','second',200),wait=new Map();
  const loader=createHistoricalLayerLoader({schemaVersion:1,layers:[a,b]},[],file=>new Promise((resolve,reject)=>wait.set(file,{resolve,reject})));
  const first=loader.load(100),second=loader.load(200);await tick();
  wait.get('b').resolve(collection('second',200));const newest=await second;
  assert.equal(newest.current,true);assert.deepEqual(ids(newest.features),['second']);
  wait.get('a').resolve(collection('first',100));assert.equal((await first).current,false);
  assert.deepEqual(ids(loader.peek(200)),['second']);
  assert.deepEqual(ids(loader.loadedFeatures()),['first','second']);
  const cancelled=loader.load(100);loader.cancel();assert.equal((await cancelled).current,false);
});

test('duplicate in-flight requests share IO and a failed layer retries without discarding successful files',async()=>{
  const a=descriptor('a','first',100),b=descriptor('b','second',100),calls={a:0,b:0};
  let fail=true;
  const loader=createHistoricalLayerLoader({schemaVersion:1,layers:[a,b]},[],async file=>{
    calls[file]++;if(file==='a'&&fail)throw Error('offline fixture');return collection(file==='a'?'first':'second',100);
  });
  const attempts=await Promise.allSettled([loader.load(100),loader.load(100)]);
  assert.ok(attempts.every(result=>result.status==='rejected'));
  assert.deepEqual(calls,{a:1,b:1});assert.equal(loader.ready(100),false);
  assert.deepEqual(loader.status(100).failed,[{file:'a',message:'offline fixture'}]);
  assert.deepEqual(ids(loader.peek(100)),['second']);
  fail=false;await loader.load(100);
  assert.deepEqual(calls,{a:2,b:1});assert.equal(loader.ready(100),true);assert.deepEqual(loader.status(100).failed,[]);
  assert.deepEqual(ids(loader.peek(100)),['first','second']);
});

test('passive API inspection warms the cache without superseding the active map request',async()=>{
  const a=descriptor('a','first',100),b=descriptor('b','second',200),wait=new Map();
  const loader=createHistoricalLayerLoader({schemaVersion:1,layers:[a,b]},[],file=>new Promise(resolve=>wait.set(file,resolve)));
  const view=loader.load(100),inspection=loader.load(200,{passive:true});await tick();
  wait.get('b')(collection('second',200));const inspected=await inspection;
  assert.equal(inspected.current,false);assert.deepEqual(ids(inspected.features),['second']);
  wait.get('a')(collection('first',100));assert.equal((await view).current,true);
  assert.equal(loader.ready(200),true);assert.deepEqual(ids(loader.peek(100)),['first']);
});

test('a wrong source shard is rejected and remains retryable',async()=>{
  let wrong=true;
  const loader=createHistoricalLayerLoader({schemaVersion:1,layers:[descriptor('a','first',100)]},[],async()=>collection(wrong?'wrong':'first',100));
  await assert.rejects(loader.load(100),/do not match/);
  assert.equal(loader.ready(100),false);assert.deepEqual(loader.loadedFeatures(),[]);
  wrong=false;await loader.load(100);assert.equal(loader.ready(100),true);
  await assert.rejects(loader.load(0),/no year zero/);
});
