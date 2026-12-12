import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {historicalContextFeatures} from '../dist/atlas-model.mjs';
import {historicalCollection,historicalMetadata} from './map-fixtures.mjs';

const bytes=readFileSync(new URL('../dist/data/early-fills.geojson',import.meta.url));
const {features}=JSON.parse(bytes);
const ctx={};
vm.runInNewContext(readFileSync(new URL('../dist/assets/d3.v7.9.0.min.js',import.meta.url),'utf8'),ctx);
const {d3}=ctx;
const cases=[
 ['adena-region',-500,-1,[-82.99,39.36]],   // Chillicothe
 ['hopewell-region',1,400,[-83,39.36]],     // Scioto Valley
 ['monte-alban-region',-300,599,[-96.77,17.04]],
 ['teotihuacan-region',100,549,[-98.84,19.69]],
 ['moche-region',200,599,[-79.01,-8.1]],     // Trujillo
 ['nasca-region',201,599,[-75.12,-14.81]],   // Cahuachi vicinity
 ['etruria-region',-500,-397,[11.758,42.24]], // Tarquinia
 ['nabataea',-100,105,[35.444,30.328]],      // Petra
 ['yamato-region',500,644,[135.84,34.47]],  // Asuka
 ['visigoth-iberia',589,623,[-4.025,39.856]],// Toledo
 ['aghlabids',800,908,[10.096,35.675]],      // Kairouan
 ['cordoba-emirate',756,928,[-4.777,37.888]]
];

test('early regional references retain traceable basemaps, independent evidence and bilingual limits',()=>{
 assert.equal(features.length,25);
 assert.ok(bytes.length<430000);
 const ids=new Set(historicalCollection.features.map(f=>f.properties.id));
 for(const f of features){
  const p=f.properties,v=p.contextValidity;
  assert.ok(!ids.has(p.id));ids.add(p.id);
  assert.equal(p.license,'GPL-3.0-only');
  assert.equal(p.sourceCommit,historicalMetadata.sourceCommit);
  assert.equal(p.sourceDataset,'historical-basemaps-early-context');
  assert.equal(p.sourceYear,p.year);
  assert.equal(v.backwardReviewed,v.start<p.year);
  assert.ok(p.year>=v.start&&p.year<=v.end);
  const file='world_'+(p.year<0?'bc'+(-p.year):p.year)+'.geojson';
  assert.equal(p.geometrySource,historicalMetadata.sourceRepository+'/blob/'+p.sourceCommit+'/geojson/'+file);
  assert.equal(p.sources[0].url,p.geometrySource);
  assert.deepEqual(v.evidence,p.sources.slice(1).map(s=>s.url));
  assert.ok(v.evidence.length>0&&v.evidence.every(url=>new URL(url).hostname!=='github.com'));
  for(const part of [p.name,p.note,v.note]){
   assert.ok(part.en.length);assert.match(part.zh,/\p{Script=Han}/u);
  }
  assert.ok(d3.geoArea(f)>0&&d3.geoArea(f)<2*Math.PI);
  const path=d3.geoPath(d3.geoEqualEarth())(f);
  assert.ok(path&&!/NaN|Infinity/.test(path));
 }
 assert.deepEqual(new Set(features.filter(f=>f.properties.kind==='polity').map(f=>f.properties.polityId)),
   new Set(['nabataea','visigoth-iberia','aghlabids','cordoba-emirate']));
});

test('all 3,819 eligible identity-years are continuous across checkpoints and stop at the intended dates',()=>{
 let count=0;
 for(let y=-501;y<=929;y++){
  const selected=historicalContextFeatures(features,y);
  const wanted=cases.filter(([,a,b])=>y!==0&&a<=y&&y<=b).map(([id])=>id);
  assert.deepEqual(selected.map(f=>f.properties.polityId).sort(),wanted.sort(),'year '+y);
  count+=selected.length;
 }
 assert.equal(count,3819);
});

test('the early supplement adds coverage at its representative sites without hiding another selected unit there',()=>{
 const combined=[...historicalCollection.features,...features];
 // Test every distinct geometry for any layer sharing a date with a new series.
 const nearby=new Map(cases.map(([id])=>[id,new Set()]));
 for(let y=-500;y<=928;y++)if(y){
  const active=historicalContextFeatures(combined,y);
  for(const [id,a,b] of cases)if(a<=y&&y<=b)for(const item of active)nearby.get(id).add(item);
 }
 for(const [id,,,point] of cases){
  const hits=[...nearby.get(id)].filter(f=>d3.geoContains(f,point));
  assert.deepEqual(hits.map(f=>f.properties.id).sort(),
    features.filter(f=>f.properties.polityId===id).map(f=>f.properties.id).sort(),id);
 }
 assert.equal(historicalContextFeatures(historicalCollection.features,300).length,5);
 assert.equal(historicalContextFeatures(combined,300).length,10);
});
