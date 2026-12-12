import {collections} from '../dist/connected-edition.mjs';
import test from 'node:test';
import {fieldCourses} from '../dist/field-edition.mjs';
import assert from 'node:assert/strict';
import {loadReaderRecords,readAtlasData} from '../scripts/lib/atlas-records.mjs';
import {WORLD_PAIRS} from '../dist/world-pairs.mjs';
import {earlySettlements,journeys} from '../dist/journeys.mjs';
import {activeAt,REGIONS,recordSearchText,validYear} from '../dist/core.mjs';
import {rankRecords} from '../dist/atlas-model.mjs';
import {createHistoryMedia} from '../dist/history-media.mjs';
import {placeBadges} from '../dist/paired-reading.mjs';
import {adjacentPair,comparePeriods,pairAt,probePeriods,readingChoices} from '../dist/perspective.mjs';
import {buildReadingCatalog,filterReadings} from '../dist/reading-catalog.mjs';

const {records,courses,manifest}=loadReaderRecords();
const index=new Map(records.map(r=>[r.id,r])),byId=id=>index.get(id);
const media=createHistoryMedia(readAtlasData(manifest.mediaFile));
const pair=year=>pairAt(WORLD_PAIRS,year,byId);

test('all curated pairs resolve to two illustrated, sourced contemporaries in both languages',()=>{
  const ids=new Set(),regions=new Set();
  assert.equal(WORLD_PAIRS.length,14);
  for(const p of WORLD_PAIRS){
    assert.equal(pair(p.year),p);
    assert.equal(p.sides.length,2);
    for(const part of [p.question,p.insight,...p.sides.flatMap(s=>[s.name,s.text])]){
      assert.ok(part.en.trim());assert.match(part.zh,/\p{Script=Han}/u);
    }
    for(const s of p.sides){
      const r=byId(s.id);
      assert.ok(activeAt(r,p.year)&&media.primary(s.id)&&r.sources.length,s.id);
      assert.ok(!ids.has(r.id));ids.add(r.id);regions.add(r.region);
    }
  }
  assert.equal(ids.size,28);assert.deepEqual(regions,new Set(REGIONS));
  assert.equal(pair(1200).sides[0].id,'china-song-urban-markets');
  assert.equal(pair(0),undefined);
  assert.equal(pair(-13000),undefined);
  assert.equal(pair(2026),undefined);
});

test('previous and next follow the actual paired reading, and wrap across both ends',()=>{
  const ps=WORLD_PAIRS;
  ps.forEach((p,i)=>{
    assert.equal(adjacentPair(ps,p,p.year,1),ps[(i+1)%ps.length]);
    assert.equal(adjacentPair(ps,p,p.year,-1),ps.at(i-1));
    if(i)assert.ok(p.year>ps[i-1].year);
  });
  assert.equal(adjacentPair(ps,null,-13000,1),ps[0]);
  assert.equal(adjacentPair(ps,null,2026,-1),ps.at(-1));
  for(let y=-13000;y<=2026;y++){
    const p=pair(y);
    if(p)for(const {id} of p.sides)assert.ok(activeAt(byId(id),y));
  }
});

test('recommendations respect membership, fill a single-region list and break a wall of state entries',()=>{
  const ranked=rankRecords(records.filter(r=>activeAt(r,1200)),1200);
  const omit=pair(1200).sides.map(s=>s.id);
  const choices=readingChoices(ranked,omit);
  assert.equal(choices.length,5);
  assert.ok(new Set(choices.map(r=>r.theme)).size>=4);
  assert.ok(choices.every(r=>!omit.includes(r.id)));
  const one=ranked.filter(r=>r.region==='east-asia');
  assert.equal(new Set(readingChoices(one)).size,5);
  assert.deepEqual(readingChoices([]),[]);
  assert.deepEqual(readingChoices(ranked,[],0),[]);
});

test('the additional early path is searchable, monotonic and in bounds with no changes to released journeys',()=>{
  const all=buildReadingCatalog([...journeys,earlySettlements],courses,index);
  assert.equal(all.length,manifest.runtimeCounts.guidedReadings+1+fieldCourses.length+collections.length);
  const p=earlySettlements;
  let previous=-Infinity;
  for(const id of p.stops){
    const y=p.mapYears[id];assert.ok(validYear(y)&&activeAt(byId(id),y)&&y>previous);previous=y;
  }
  assert.equal(p.stops.length,7);
  for(const q of ['settle in one place','哥贝克力石阵','Catalhoyuk'])assert.ok(filterReadings(all,{query:q}).some(r=>r.id===p.id));
  assert.match(recordSearchText(byId('person-mary-ann-shadd')),/查塔姆/);
});

const span=(start,end=start)=>({start,end});
test('linear chart and year probe have no phantom zero, even at BCE/CE joins',()=>{
  const chart=comparePeriods(span(-2,1),span(-1,2));
  assert.deepEqual(chart.overlap,{start:-1,end:1,left:25,right:25});
  assert.deepEqual([-2,-1,0,1].map(o=>probePeriods(chart,o).year),[-2,-1,1,2]);
  assert.deepEqual(probePeriods(chart,0).active,[true,true]);
  assert.deepEqual(probePeriods(chart,1).active,[false,true]);
  assert.equal(comparePeriods(span(-1),span(1)).gap,0);
  assert.equal(comparePeriods(span(-1),span(1)).overlap,null);
  assert.equal(comparePeriods(span(3),span(-2)).gap,3);
  assert.equal(comparePeriods(span(0),span(1)),null);
  assert.equal(comparePeriods(span(2,1),span(1)),null);
});

test('single-year overlap is a real cell and cannot disappear at the scale endpoints',()=>{
  const same=comparePeriods(span(1945),span(1945));
  assert.deepEqual(same.overlap,{...span(1945),left:0,right:0});
  assert.equal(probePeriods(same,0).percent,50);
  const scopes=comparePeriods(span(-13000,2026),span(2026));
  assert.ok(scopes.overlap.left<100&&scopes.overlap.right===0);
  assert.deepEqual(probePeriods(scopes,9999).active,[true,true]);
  const real=comparePeriods(...pair(1200).sides.map(s=>byId(s.id)));
  assert.equal(real.overlap.start,960);assert.equal(real.overlap.end,1279);
});

test('badges stay apart for neighbouring and coincident places near the viewport edges',()=>{
  for(const y of [4,100,198]){
    for(const compact of [true,false]){
      const [a,b]=placeBadges([{x:5,y,name:'Harriet Tubman'},{x:8,y,name:'Mary Ann Shadd'}],320,202,compact);
      assert.ok(a.x>=0&&b.x>=0&&a.y>=0&&b.y>=0&&b.y+b.h<=202&&a.y+a.h<=202);
      assert.ok(a.y+a.h<=b.y||b.y+b.h<=a.y);
    }
  }
});
