import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {historicalContextFeatures,contemporaryFeaturesAt} from '../dist/atlas-model.mjs';
import {mapDisplayPalette,neighboringDisplayGroups} from '../dist/map-palette.mjs';
import {composeAmericasFeatures,createAmericasLoader} from '../dist/americas-history.mjs';
import {selectCshapesAt,CSHAPES_RANGE} from '../dist/cshapes-history.mjs';
import {withIslandContext} from '../dist/island-context.mjs';
import {contemporaryCollection,contemporaryMetadata} from './map-fixtures.mjs';

const read=name=>JSON.parse(readFileSync(new URL('../dist/data/'+name,import.meta.url),'utf8'));
const historical=read('historical-layer-index.json').layers.flatMap(l=>read(l.file).features);
const modern=contemporaryCollection.features;
const annual=read('cshapes-periods-v7.geojson');
const colors=features=>mapDisplayPalette(features,{scheme:'mineral'});
const at=year=>year<CSHAPES_RANGE.start?historicalContextFeatures(historical,year):
  year>CSHAPES_RANGE.end?contemporaryFeaturesAt(modern,historical,year,contemporaryMetadata):
  withIslandContext(selectCshapesAt(annual,year),modern,year);
const row=(features,key)=>features.find(({properties:p})=>p.polityId===key||p.code===key);
const fill=(features,key)=>colors(features).get(row(features,key).properties.id);

test('country colours follow an identity through all year-end plates, even across changes of geometry',()=>{
  const byKey=new Map();
  for(let year=CSHAPES_RANGE.start;year<=CSHAPES_RANGE.end;year++){
    const rows=at(year),palette=colors(rows);
    assert.equal(palette.size,rows.length);
    for(const {properties:p} of rows){
      const key=p.polityId||p.code,color=palette.get(p.id);
      assert.match(color,/^#[0-9a-f]{6}$/i);
      if(byKey.has(key))assert.equal(color,byKey.get(key),year+' '+key);
      byKey.set(key,color);
    }
  }
  assert.ok(byKey.size>200);
});

test('partial loads, a reversed plate and an isolated selection retain their full-map fills',()=>{
  for(const year of [-500,500,1200,1279,1500,1501,1800,1885,1886,1945,2019,2020,2026]){
    const rows=at(year),palette=colors(rows);
    for(const subset of [[...rows].reverse(),rows.slice(0,3),rows.filter((_,i)=>i%2===1)]){
      const partial=colors(subset);
      for(const [id,value] of partial)assert.equal(value,palette.get(id),year+' '+id);
    }
    for(const f of rows)assert.equal(colors([f]).get(f.properties.id),palette.get(f.properties.id));
  }
});

test('historical, annual and contemporary handoffs retain the matched shade without merging source identities',()=>{
  const old=at(1885),annualStart=at(1886),annualEnd=at(2019),current=at(2020),reference=colors(modern);
  for(const [key,gw] of [['russian',365],['japan',740],['france-modern',220],['ottoman',640],['qing',710],['mexico',70],['usa',2],['germany',255]]){
    assert.equal(fill(old,key),fill(annualStart,'cshapes-'+gw),key);
  }
  const p=colors(annualEnd),q=colors(current);
  let count=0;
  for(const {properties:f} of annualEnd){
    const match=current.find(({properties:g})=>g.name.en===f.name.en||g.name.zh===f.name.zh||
      (f.gwcode===930&&g.code==='NCL'));
    if(!match)continue;
    const g=match.properties;
    assert.equal(p.get(f.id),q.get(g.id),f.name.en);
    assert.equal(q.get(g.id),reference.get(row(modern,g.code).properties.id),g.name.en);
    count++;
  }
  // 177 CShapes/modern matches and 44 island references.
  assert.equal(count,221);
  assert.notEqual(row(annualEnd,'cshapes-365').properties.id,row(current,'RUS').properties.id);
});

test('dated divisions keep national colours during loading and across source boundaries',async()=>{
  const america=createAmericasLoader(read('americas-history.json'),async file=>read(file));
  for(const year of [1886,1948,1949,2000,2001,2003,2004]){
    const base=at(year);
    await america.load(year);
    const divisions=america.peek(year);
    for(const requested of [['USA'],['CAN'],['USA','CAN']]){
      const covered=new Set(requested.filter(code=>america.covered(year).has(code)));
      const rows=composeAmericasFeatures(base,year,covered,divisions.filter(f=>covered.has(f.properties.country)));
      const palette=colors(rows);
      for(const [key,gw] of [['USA',2],['CAN',20]]){
        const expected=fill(base,'cshapes-'+gw);
        assert.equal(expected,fill(modern,key));
        for(const f of rows.filter(f=>f.properties.parent===key))assert.equal(palette.get(f.properties.id),expected);
      }
    }
  }
});

test('new neighbours cannot silently inherit the same fill as a known source unit',()=>{
  const approved=row(modern,'CAN');
  const extra={...approved,properties:{id:'new-reference',polityId:'new-reference'}};
  const rows=[approved,extra],palette=colors(rows);
  assert.equal(neighboringDisplayGroups(rows).length,1);
  assert.equal(palette.get(approved.properties.id),fill(modern,'CAN'));
  assert.notEqual(palette.get(approved.properties.id),palette.get('new-reference'));
});

test('adjacent supplemental plates and renamed reference layers keep their display anchors',()=>{
  for(const [year,a,b] of [
    [1500,'scotland','scotland'],[1500,'portugal-medieval','portugal'],
    [1714,'muscovy','russian'],[1800,'great-britain','uk']
  ]){
    assert.equal(fill(at(year),a),fill(at(year+1),b),year+' '+a+' to '+b);
  }
});
