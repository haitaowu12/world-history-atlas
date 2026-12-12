import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {historicalContextFeatures} from '../dist/atlas-model.mjs';
import {historicalCollection,historicalMetadata} from './map-fixtures.mjs';
import {normalizeMapFeature} from '../dist/map-geometry.mjs';
const read=file=>fs.readFileSync(new URL('../dist/'+file,import.meta.url));
const bytes=read('data/later-fills-01.geojson');
const {features}=JSON.parse(bytes);
const ctx={};
vm.runInNewContext(read('assets/d3.v7.9.0.min.js').toString(),ctx);
const {d3}=ctx;
const before=historicalCollection.features.map(f=>normalizeMapFeature(f,d3.geoArea)),all=[...before,...features];
const at=(year,key,rows=features)=>historicalContextFeatures(rows,year).find(f=>f.properties.polityId===key);
const includes=(f,point)=>d3.geoContains(f,point);
const witnesses={
  scotland:[-3.94,56.12],england:[-.12,51.50],ireland:[-6.26,53.34],'great-britain':[-.12,51.50],
  portugal:[-8.43,40.21],venice:[11.88,45.41],switzerland:[7.45,46.95],
  'poland-lithuania':[21.01,52.22],muscovy:[37.62,55.75],tokugawa:[139.7,35.68],
  'maori-region':[176.25,-38.15],'hawaii-kingdom':[-155.1,19.7],haiti:[-72.33,18.54],
  belgium:[4.35,50.85],italy:[12.49,41.9],'sweden-norway':[10.75,59.91]
};

test('later references preserve dated sources, permissions, complete polygon components and bilingual scope',()=>{
  assert.equal(features.length,38);
  assert.ok(bytes.length<430000);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),'e18c4dae49eb78ba189895d3cdb5a84d4b9dc1603606a31231645fbaef9562dc');
  assert.equal(new Set(all.map(f=>f.properties.id)).size,all.length);
  assert.deepEqual(new Set(features.map(f=>f.properties.polityId)),new Set(Object.keys(witnesses)));
  const draw=d3.geoPath(d3.geoEqualEarth());
  for(const f of features){
    const p=f.properties,{start,end,backwardReviewed,evidence}=p.contextValidity;
    assert.equal(p.sourceYear,p.year);
    assert.equal(p.sourceCommit,historicalMetadata.sourceCommit);
    assert.equal(p.geometrySource,historicalMetadata.sourceRepository+'/blob/'+p.sourceCommit+'/geojson/world_'+p.year+'.geojson');
    assert.equal(p.license,'GPL-3.0-only');
    assert.ok(p.name.en&&p.note.en&&/\p{Script=Han}/u.test(p.name.zh)&&/\p{Script=Han}/u.test(p.note.zh));
    assert.equal(backwardReviewed,start<p.year);
    assert.ok(start<=end&&start>1500&&end<=1885);
    assert.ok(evidence.length&&p.sources.every(s=>s.evidenceNote&&new URL(s.url).protocol==='https:'));
    assert.deepEqual(p.sources.slice(1).map(s=>s.url),evidence);
    assert.ok(d3.geoArea(f)>0&&d3.geoArea(f)<2*Math.PI);
    assert.equal(normalizeMapFeature(f,d3.geoArea),f);
    assert.doesNotMatch(draw(f),/NaN|Infinity/);
    assert.ok(includes(f,witnesses[p.polityId]),p.id);
  }
});

test('all 385 later years retain exactly the expected identities, including deliberate breaks',()=>{
 const ranges={
  scotland:[[1501,1706]],england:[[1603,1706]],ireland:[[1603,1800]],'great-britain':[[1707,1800]],
  portugal:[[1501,1639]],venice:[[1501,1796]],switzerland:[[1513,1797]],
  'poland-lithuania':[[1569,1647],[1668,1792]],muscovy:[[1600,1714]],tokugawa:[[1603,1699]],
  'maori-region':[[1501,1839]],'hawaii-kingdom':[[1810,1885]],haiti:[[1804,1821],[1844,1885]],
  belgium:[[1839,1885]],italy:[[1871,1885]],'sweden-norway':[[1815,1885]]
 };
 let selected=0;
 for(let y=1500;y<=1886;y++){
  const expected=Object.keys(ranges).filter(key=>ranges[key].some(([a,b])=>a<=y&&y<=b));
  const active=historicalContextFeatures(features,y);
  assert.deepEqual(active.map(f=>f.properties.polityId).sort(),expected.sort(),String(y));
  selected+=active.length;
 }
 assert.equal(selected,2346);
});

test('London, Stirling and Dublin change grouping at the two distinct unions',()=>{
 const london=witnesses.england,stirling=witnesses.scotland,dublin=witnesses.ireland;
 for(const y of [1603,1650,1706]){
  assert.ok(includes(at(y,'england'),london));
  assert.ok(!includes(at(y,'england'),stirling)&&!includes(at(y,'england'),dublin));
 }
 for(const y of [1707,1800]){
  const gb=at(y,'great-britain');
  assert.ok(includes(gb,london)&&includes(gb,stirling)&&!includes(gb,dublin));
  assert.ok(includes(at(y,'ireland'),dublin));
 }
 for(const p of [london,stirling,dublin])assert.ok(includes(at(1801,'uk',all),p));
});

test('regional fills avoid unsupported islands, fragments and date extensions',()=>{
 assert.equal(at(1750,'maori-region').properties.kind,'culture');
 assert.ok(includes(at(1750,'maori-region'),[169.3,-45.2]));
 assert.ok(!includes(at(1603,'tokugawa'),[141,43]),'whole Hokkaido withheld');
 assert.ok(!includes(at(1815,'sweden-norway'),[15.6,78.2]),'Arctic archipelago withheld');
 assert.ok(!includes(at(1815,'haiti'),[-69.9,18.47]),'Santo Domingo');
 assert.ok(includes(at(1815,'hawaii-kingdom'),[-157.86,21.31]));
 for(const [y,oldKey,newKey] of [[1640,'portugal','portugal'],[1700,'tokugawa','tokugawa'],[1715,'muscovy','russian']]){
  const p=witnesses[oldKey];
  assert.ok(includes(at(y-1,oldKey,all),p)&&includes(at(y,newKey,all),p),String(y));
  assert.equal(at(y,oldKey),undefined);
 }
});
