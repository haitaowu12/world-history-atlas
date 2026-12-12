import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {objects} from '../dist/connected-objects.mjs';
import {photoPath,photos} from '../dist/connected-photos.mjs';
import {mingPlaces} from '../dist/connected-ming.mjs';
import {buildMing,locate} from '../scripts/build-ming-1580.mjs';
import {historicalContextFeatures,mapCoverage} from '../dist/atlas-model.mjs';
import {requiredHistoricalLayers} from '../dist/historical-layer-loader.mjs';
import {fillGroups} from '../dist/map-color-index.mjs';
import {readAtlasData} from '../scripts/lib/atlas-records.mjs';
const file=name=>new URL('../dist/'+name,import.meta.url);
const hash=data=>createHash('sha256').update(data).digest('hex');
const ctx={};
vm.runInNewContext(readFileSync(file('assets/d3.v7.9.0.min.js'),'utf8'),ctx);

test('all locally reusable object photos match their museum and file identities',()=>{
 const seen=new Set(),missing=[];
 for(const item of Object.values(objects).flat()){
  const id=item.url.split('/').at(-1);
  if(!item.photo){missing.push(id);assert.equal(photoPath(item),'');continue;}
  assert.ok(item.photo.includes('/iiif/'+id+'/'));
  const photo=photos[id];
  const jpg=readFileSync(file(photoPath(item)));
  assert.equal(jpg.readUInt16BE(),0xffd8);
  assert.equal(jpg.length,photo.size);
  assert.equal(hash(jpg),photo.sha256);
  assert.ok(photo.width>0&&photo.height>0);
  assert.equal(photo.code,item.code);
  assert.ok(!seen.has(id));seen.add(id);
 }
 assert.deepEqual(seen,new Set(Object.keys(photos)));
 assert.equal(seen.size,35);
 assert.deepEqual(missing,['784872','784873','15','2159','2158','698407','86142']);
});

test('1580 regional drawing registers cities and keeps the outer Jurchen lands outside',()=>{
 const map=readAtlasData('china-open-ming-1580.geojson');
 assert.deepEqual(buildMing(),map);
 const area=map.features[0];
 const {geoContains,geoArea}=ctx.d3;
 assert.ok(geoArea(area)>0&&geoArea(area)<.15);
 for(const p of mingPlaces)assert.ok(geoContains(area,[p.lon,p.lat]),p.id);
 for(const pos of [[123.43,41.8],[102.7,25],[108.94,34.26],[110.3,19.8],[120.15,30.27]])
  assert.ok(geoContains(area,pos),String(pos));
 for(const pos of [[126.64,45.75],[116.05,43.93],[126.97,37.56],[121,24],[105.83,21.03],[131.87,43.12]])
  assert.ok(!geoContains(area,pos),String(pos));
 for(const [pixel,expected] of [[[616,367],[116.39,39.92]],[[705,653],[118.79,32.06]],[[435,1119],[110,20]]])
  assert.ok(locate(pixel).every((n,i)=>Math.abs(n-expected[i])<.25));
});

test('Ming handoff uses a single stable hue, retains the date and expires after 1617',()=>{
 const index=readAtlasData('historical-layer-index.json');
 const layer=index.layers.find(l=>l.file==='china-open-ming-1580.geojson');
 assert.equal(layer.sourceCommit,undefined);
 assert.ok(existsSync(file('data/'+layer.licenseFile)));
 assert.equal(hash(readFileSync(file('data/'+layer.file))),layer.sha256);
 const id='extra-herrmann-1580-ming';
 const plates=index.layers.filter(l=>l.featureIds.some(x=>x===id||x==='1500-ming')).flatMap(l=>readAtlasData(l.file).features);
 const selected=year=>historicalContextFeatures(plates,year).filter(f=>f.properties.polityId==='ming').map(f=>f.properties.id);
 assert.deepEqual(selected(1579),['1500-ming']);
 for(let y=1580;y<=1617;y++){
  assert.deepEqual(selected(y),[id]);
  assert.ok(requiredHistoricalLayers(index,index.snapshots,y,{display:true}).includes(layer));
 }
 assert.deepEqual(selected(1618),[]);
 const coverage=mapCoverage(index.snapshots,1600,{},plates);
 assert.equal(coverage.mode,'context');
 assert.ok(coverage.sourceYears.includes(1580));
 const [,color,ids]=fillGroups.find(([key])=>key==='ming');
 assert.equal(color,'#6b9dcd');assert.ok([id,'1500-ming','herrmann-1415-ming'].every(k=>ids.includes(k)));
});
