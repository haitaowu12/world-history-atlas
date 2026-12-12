import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {historicalContextFeatures} from '../dist/atlas-model.mjs';
import {normalizePolygonGeometry} from '../dist/map-geometry.mjs';

const ctx={};vm.runInNewContext(fs.readFileSync(new URL('../dist/assets/d3.v7.9.0.min.js',import.meta.url),'utf8'),ctx);
const d3=ctx.d3;
const bytes=fs.readFileSync(new URL('../dist/data/medieval-fills.geojson',import.meta.url));
const layer=JSON.parse(bytes),features=layer.features;
const at=year=>historicalContextFeatures(features,year);
const selected=(year,id)=>at(year).find(f=>f.properties.polityId===id);
// Geographic witnesses are test inputs only. No witness contributes a boundary vertex.
const windows={
  'hungary-medieval':[[19,47.5],[1100,1500]],
  scotland:[[-3.44,56.4],[1000,1295],[1400,1500]],
  'denmark-medieval':[[10.21,56.16],[1100,1379]],
  'norway-medieval':[[10.39,63.43],[1100,1379]],
  'poland-medieval':[[17.58,52.5],[1200,1319]],
  'iceland-commonwealth':[[-21.13,64.25],[1000,1261]],
  'taino-culture':[[-70.5,19],[1000,1491]],
  'maya-postclassic':[[-88.57,20.68],[1000,1500]],
  'dai-viet':[[105.84,21.03],[1100,1305]],
  'portugal-medieval':[[-8.61,41.15],[1200,1500]],
  castile:[[-3.7,42.35],[1279,1478]],
  aragon:[[-.89,41.65],[1279,1478]],
  makuria:[[30.743889,18.223056],[1000,1275]],
  'golden-horde':[[46.89,47.23],[1279,1358]]
};

test('medieval references retain source identity, bilingual limits and projectable spherical geometry',()=>{
  assert.ok(bytes.length<430000);
  assert.equal(features.length,54);
  assert.equal(new Set(features.map(f=>f.properties.id)).size,54);
  assert.equal(layer.license,'GPL-3.0-only');
  assert.equal(layer.sourceCommit,'da7a4b735ecef70aebdc9c73e409d8a2500d50f3');
  for(const f of features){
    const p=f.properties;
    assert.equal(p.id,'extra-'+p.year+'-'+p.polityId);
    assert.equal(p.sourceDataset,'historical-basemaps-medieval-context');
    assert.equal(p.year,p.sourceYear);
    assert.equal(p.year,p.contextValidity.start);
    assert.equal(p.contextValidity.backwardReviewed,false);
    assert.match(layer.sourceHashes[p.year],/^[a-f0-9]{64}$/);
    assert.equal(p.license,layer.license);
    assert.equal(p.sourceCommit,layer.sourceCommit);
    assert.equal(p.geometrySource,'https://github.com/aourednik/historical-basemaps/blob/'+layer.sourceCommit+'/geojson/world_'+p.year+'.geojson');
    assert.equal(p.sources[0].url,p.geometrySource);
    assert.deepEqual(p.contextValidity.evidence,p.sources.slice(1).map(s=>s.url));
    assert.ok(p.sources.length>=2&&p.sources.every(s=>new URL(s.url).protocol==='https:'&&s.evidenceNote));
    for(const text of [p.name,p.note,p.contextValidity.note])assert.ok(text.en&&/\p{Script=Han}/u.test(text.zh));
    assert.equal(normalizePolygonGeometry(f.geometry,d3.geoArea),f.geometry);
    assert.ok(d3.geoArea(f)>0&&d3.geoArea(f)<0.15,p.id);
    for(const projection of [d3.geoEqualEarth,d3.geoNaturalEarth1,d3.geoEquirectangular]){
      const path=d3.geoPath(projection())(f);assert.ok(path&&!/NaN|Infinity/.test(path),p.id);
    }
    assert.ok(d3.geoContains(f,windows[p.polityId][0]),p.id);
    assert.equal(selected(p.year,p.polityId)?.properties.id,p.id);
  }
});

test('every medieval year selects one outline per expected identity, including seams and deliberate omissions',()=>{
  let count=0;
  for(let year=999;year<=1501;year++){
    const rows=at(year),expected=Object.entries(windows)
      .filter(([, [, ...periods]])=>periods.some(([start,end])=>start<=year&&year<=end)).map(([id])=>id);
    assert.deepEqual(rows.map(f=>f.properties.polityId).sort(),expected.sort(),'year '+year);
    count+=rows.length;
  }
  assert.equal(count,3996);
  assert.equal(at(1200).length,11);
  assert.equal(at(1300).length,11);
});

test('Iceland is never silently transferred to Norway in 1200 or filled through the transition',()=>{
  const iceland=windows['iceland-commonwealth'][0];
  for(const year of [1200,1261,1262,1278,1279,1300]){
    assert.equal(d3.geoContains(selected(year,'norway-medieval'),iceland),year>=1279);
    assert.equal(at(year).filter(f=>d3.geoContains(f,iceland)).length,year>=1262&&year<1279?0:1);
    assert.equal(d3.geoContains(selected(year,'norway-medieval'),[15.6,78.2]),false);
    assert.equal(d3.geoContains(selected(year,'denmark-medieval'),[24.75,59.44]),false);
  }
});

test('broad groups do not become unified states, and the Đại Việt reference stops before the change at Huế',()=>{
  for(const year of [1200,1279,1300]){
    for(const id of ['maya-postclassic','taino-culture','poland-medieval'])assert.equal(selected(year,id).properties.kind,'culture');
    const islands=selected(year,'taino-culture');
    assert.equal(islands.geometry.coordinates.length,4);
    assert.equal(d3.geoContains(islands,[-61.8,17.1]),false);
    const viet=selected(year,'dai-viet');
    assert.equal(d3.geoContains(viet,[107.5833,16.4667]),false);
    assert.equal(d3.geoContains(viet,[103.86,13.41]),false);
  }
  assert.ok(selected(1305,'dai-viet'));assert.equal(selected(1306,'dai-viet'),undefined);
});
