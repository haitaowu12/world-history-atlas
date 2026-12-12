import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {contemporaryCollection,disputedAreas,disputedLines} from './map-fixtures.mjs';
import {selectCshapesAt} from '../dist/cshapes-history.mjs';
import {normalizeMapCollection} from '../dist/map-geometry.mjs';
import {withIslandContext} from '../dist/island-context.mjs';

const read=file=>readFileSync(new URL('../dist/'+file,import.meta.url),'utf8');
const context={};
vm.runInNewContext(read('assets/d3.v7.9.0.min.js'),context);
const {geoBounds,geoContains,geoArea}=context.d3;
const modern=normalizeMapCollection(contemporaryCollection,geoArea).features;
const data=normalizeMapCollection(JSON.parse(read('data/cshapes-periods-v7.geojson')),geoArea);
const at=year=>selectCshapesAt(data,year);
const islands=withIslandContext(at(2019),modern,2019).filter(f=>f.properties.islandContext);

test('only the 2011–19 overlap receives reviewed island references, with original geometry and dates',()=>{
  const codes=new Set(islands.map(f=>f.properties.code));
  assert.equal(codes.size,44);
  for(const code of ['GRL','FRO','STP','KIR','VUT','ATG','GGY','JEY','MAF','SXM'])assert.ok(codes.has(code));
  // A label outside the Maldives outline is not evidence of missing geography.
  // VCT has conflicting category/sourceType metadata. Keep it pending review.
  for(const code of ['MDV','VCT','ATA','FLK','IOT','SGS','ATF','HMD','AND','LIE','SMR'])assert.ok(!codes.has(code));
  for(const year of [2010,2020,2011.5,'2019',0])assert.equal(withIslandContext(at(2019),modern,year),at(2019));
  for(let year=2011;year<=2019;year++){
    const annual=at(year),merged=withIslandContext(annual,modern,year);
    assert.equal(annual.length,181);
    assert.equal(merged.length,225);
    assert.equal(new Set(merged.map(f=>f.properties.id)).size,merged.length);
    assert.equal(withIslandContext(merged,modern,year),merged);
    annual.forEach((f,i)=>assert.equal(merged[44+i],f));
    for(const f of merged.slice(0,44)){
      const p=f.properties,source=modern.find(item=>item.properties.code===p.code);
      assert.ok(codes.has(p.code)&&p.islandContext&&p.contemporary&&p.countryPeriodSupplement);
      assert.equal(p.sourceYear,2022);
      assert.equal(p.selectedDate,undefined);
      assert.equal(f.geometry,source.geometry);
      assert.equal(p.sources,source.properties.sources);
      assert.equal(p.contextValidity,source.properties.contextValidity);
      assert.equal(source.properties.islandContext,undefined);
    }
  }
});

test('no supplementation after an evidence change, missing annual layer or duplicate identity',()=>{
  const f=modern.find(row=>row.properties.code==='GRL'),annual=at(2019);
  for(const overrides of [{category:'disputed'},{claim:true},{sourceCommit:'changed'},{sourceYear:2023},
    {contextValidity:{}},{contextValidity:{...f.properties.contextValidity,backwardReviewed:false}},
    {contextValidity:{...f.properties.contextValidity,end:2018}}]){
    const changed={...f,properties:{...f.properties,...overrides}};
    assert.equal(withIslandContext(annual,[changed],2019),annual);
  }
  for(const rows of [[],at(2018),[...annual,{properties:{code:'GRL'}}],
    [...annual,{properties:{isoCode:'GRL'}}],[...annual,{properties:{name:f.properties.name}}]]){
    assert.equal(withIslandContext(rows,[f],2019),rows);
  }
});

// Check the actual spherical paths drawn by D3. Examine every component,
// including outlying islands and both sides of the date line. A ring's
// bounding box alone would give false alarms for e.g. Canada and Greenland.
function bounds(geometry){
  const [[west,south],[east,north]]=geoBounds(geometry);
  assert.ok(west<=east,'review any new unsplit antimeridian component');
  return {west,south,east,north};
}
const near=(a,b)=>a.west<=b.east&&a.east>=b.west&&a.south<=b.north&&a.north>=b.south;
function components(rows){
  return rows.flatMap(({properties:p,geometry:g})=>{
    const parts=g.type==='Polygon'?[g.coordinates]:g.coordinates;
    return parts.map(coordinates=>{
      const polygon={type:'Polygon',coordinates};
      return {code:p.code,polygon,box:bounds(polygon)};
    });
  });
}
function edges(component){
  return component.edges??=component.polygon.coordinates.flatMap(ring=>ring.slice(1).map((end,i)=>
    bounds({type:'LineString',coordinates:[ring[i],end]})));
}
function disjoint(a,b){
  const names=a.code+' / '+b.code;
  // Conservative certificate: if even edge bounds intersect, stop for review.
  // If boundaries are separate, either outline could still contain the other.
  const other=edges(b);
  assert.ok(!edges(a).some(edge=>other.some(second=>near(edge,second))),names);
  assert.ok(!geoContains(a.polygon,b.polygon.coordinates[0][0]),names);
  assert.ok(!geoContains(b.polygon,a.polygon.coordinates[0][0]),names);
}

test('no island overlaps annual units, disputed overlays or neighbouring island interiors',()=>{
  const all=new Map();
  for(let year=2011;year<=2019;year++)for(const row of at(year))all.set(row.properties.id,row);
  assert.equal(all.size,183);
  const annual=components([...all.values()]),parts=components(islands);
  const disputed=[...disputedAreas.features,...disputedLines.features].map(f=>bounds(f.geometry));
  assert.equal(annual.length,1842);
  assert.equal(parts.length,128);
  let shared=0;
  for(const [i,a] of parts.entries()){
    for(const box of disputed)assert.ok(!near(a.box,box),a.code);
    for(const b of annual)if(near(a.box,b.box))disjoint(a,b);
    for(const b of parts.slice(0,i)){
      if(a.code===b.code||!near(a.box,b.box))continue;
      if([a.code,b.code].sort().join('/')!=='MAF/SXM'){disjoint(a,b);continue;}
      // Saint Martin's two units share a reversed edge. All remaining
      // vertices lie on opposite sides of that edge's great-circle plane.
      const [north,south]=a.code==='MAF'?[a,b]:[b,a];
      const [[u,v,...n]]=north.polygon.coordinates,[[w,z,...s]]=south.polygon.coordinates;
      assert.deepEqual(u,z);assert.deepEqual(v,w);
      const side=([lon,lat])=>{
        const radians=Math.PI/180;
        return Math.tan(lat*radians)*Math.cos((u[0]-v[0])*radians/2)-
          Math.tan(u[1]*radians)*Math.cos((lon-(u[0]+v[0])/2)*radians);
      };
      assert.equal(u[1],v[1]);
      assert.ok(n.slice(0,-1).every(point=>side(point)>0));
      assert.ok(s.slice(0,-1).every(point=>side(point)<0));
      shared++;
    }
  }
  assert.equal(shared,1);
});
